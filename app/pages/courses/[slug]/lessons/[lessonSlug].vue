<script setup lang="ts">
import type { Lesson } from '~/types/course'
import { getAllLessons, isPublishedLesson } from '~/types/course'

definePageMeta({
  middleware: ['submission-auth'],
  key: (r) => r.fullPath
})

const route = useRoute()
const courseSlug = route.params.slug as string
const lessonSlug = route.params.lessonSlug as string

const { getCourseBySlug } = useCourses()
const course = getCourseBySlug(courseSlug)

if (!course) {
  throw createError({ statusCode: 404, statusMessage: 'Course not found' })
}

const allLessons = getAllLessons(course)
const refreshOnNavigation = import.meta.client && !useNuxtApp().isHydrating
const { data: lessonData, error: lessonError, refresh: refreshLesson } = await useFetch<Lesson>(
  `/api/courses/${encodeURIComponent(courseSlug)}/lessons/${encodeURIComponent(lessonSlug)}`,
  {
    immediate: !refreshOnNavigation,
    getCachedData: (key, nuxtApp) => nuxtApp.isHydrating ? nuxtApp.payload.data[key] : undefined,
  },
)
if (refreshOnNavigation) await refreshLesson()
const lesson = lessonData.value

if (lessonError.value) {
  throw createError({
    statusCode: lessonError.value.statusCode || 500,
    statusMessage: lessonError.value.statusCode === 404 ? 'Lesson not published yet' : 'Unable to load lesson',
  })
}

// The content API enforces the release using the server clock.
if (!lesson) {
  throw createError({ statusCode: 404, statusMessage: 'Lesson not published yet' })
}

// Extract first YouTube video URL from lesson content for VideoObject schema
const videoUrlMatch = lesson.content?.match(/youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{11})/)
const firstVideoUrl = videoUrlMatch ? `https://www.youtube-nocookie.com/embed/${videoUrlMatch[1]}` : undefined

useLessonSeo({
  title: lesson.title,
  courseTitle: course.title,
  courseSlug: courseSlug,
  lessonSlug: lessonSlug,
  datePublished: lesson.publishAt || lesson.createdAt || course.createdAt,
  dateModified: lesson.updatedAt || course.updatedAt,
  videoUrl: firstVideoUrl,
  author: course.author ? { name: course.author.name, url: course.author.websiteUrl } : undefined,
})

const sidebarOpen = ref(import.meta.client ? window.innerWidth > 768 : true)

const publishedLessons = allLessons.filter(isPublishedLesson)
const currentPublishedIndex = publishedLessons.findIndex(l => l.slug === lessonSlug)
const prevLesson = currentPublishedIndex > 0 ? publishedLessons[currentPublishedIndex - 1] : null
const nextLesson = currentPublishedIndex < publishedLessons.length - 1 ? publishedLessons[currentPublishedIndex + 1] : null

const { isAuthEnabled, isAuthenticated, accessToken } = useKeycloak()
const config = useRuntimeConfig()
const apiBaseUrl = (config.public.apiBaseUrl as string).replace(/\/+$/, '')
const submissionPath = computed(() => `courses/${courseSlug}/lessons/${lessonSlug}/submissions`)

// Process YouTube iframes: use privacy-enhanced nocookie domain and add lazy loading
const processedContent = computed(() => {
  if (!lesson.content) return ''
  return addFormatTabs(lesson.content, lesson)
    .replace(/https:\/\/www\.youtube\.com\/embed\//g, 'https://www.youtube-nocookie.com/embed/')
    .replace(
      /<iframe([^>]*src="https:\/\/www\.youtube-nocookie\.com\/embed\/[^"]*"[^>]*)>/g,
      '<iframe$1 sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation" loading="lazy">'
    )
    .replace(
      /<iframe([^>]*src="https:\/\/open\.spotify\.com\/[^"]*"[^>]*)>/g,
      '<iframe$1 sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation" loading="lazy">'
    )
})

const router = useRouter()
const activeTab = computed<'content' | 'quiz'>({
  get: () => route.query.tab === 'quiz' ? 'quiz' : 'content',
  set: (val) => {
    router.replace({ query: { ...route.query, tab: val === 'quiz' ? 'quiz' : undefined } })
  },
})

const isCompleted = ref(false)
const completedLessons = ref<string[]>([])
const isLoading = ref(false)
const showLoginModal = ref(false)
const errorToast = ref('')
let errorTimer: ReturnType<typeof setTimeout> | null = null

function showError(msg: string) {
  errorToast.value = msg
  if (errorTimer) clearTimeout(errorTimer)
  errorTimer = setTimeout(() => { errorToast.value = '' }, 5000)
}

function buildCompletionUrl() {
  return `${apiBaseUrl}/api/courses/${courseSlug}/lessons/${lessonSlug}/complete`
}

function buildAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {}
  if (accessToken.value) {
    headers.Authorization = `Bearer ${accessToken.value}`
  }
  return headers
}

function isUnlocked(l: Lesson) {
  return isPublishedLesson(l)
}

// Fetch completion status on mount if user is authenticated
onMounted(async () => {
  // Always sync local storage for sequential unlocking logic
  try {
    const stored = JSON.parse(localStorage.getItem(`completedLessons-${course.slug}`) || '[]')
    completedLessons.value = stored
    
    if (stored.includes(lesson.slug)) {
      isCompleted.value = true
    }

    if (!isUnlocked(lesson)) {
      router.replace(`/courses/${course.slug}`)
      return
    }
  } catch (e) {
    console.error('Failed to parse progress', e)
  }

  if (!apiBaseUrl || !isAuthenticated.value) return
  try {
    const data = await $fetch<{ completed: boolean }>(buildCompletionUrl(), {
      headers: buildAuthHeaders(),
    })
    
    // Server data takes precedence for current lesson
    isCompleted.value = data.completed
    
    // Sync back to local storage
    if (data.completed && !completedLessons.value.includes(lesson.slug)) {
      completedLessons.value.push(lesson.slug)
      localStorage.setItem(`completedLessons-${course.slug}`, JSON.stringify(completedLessons.value))
    }
  }
  catch {
    showError('Failed to load completion status. Please try again later.')
  }
})

async function toggleComplete() {
  if (!course || !lesson) return
  if (isCompleted.value) return // Prevent multiple clicks

  // If auth is enabled but user is not logged in, show login modal
  if (isAuthEnabled.value && !isAuthenticated.value) {
    showLoginModal.value = true
    return
  }

  isLoading.value = true

  try {
    try {
      await $fetch(buildCompletionUrl(), { method: 'POST', headers: buildAuthHeaders() })
    } catch (apiError) {
      console.warn('Backend sync failed, falling back to local storage.')
    }
    
    isCompleted.value = true

    // Persist to localStorage array
    if (!completedLessons.value.includes(lesson.slug)) {
      completedLessons.value.push(lesson.slug)
      localStorage.setItem(`completedLessons-${course.slug}`, JSON.stringify(completedLessons.value))
    }

    if (nextLesson) {
      router.push(`/courses/${course.slug}/lessons/${nextLesson.slug}`)
    }
  }
  catch {
    showError('Something went wrong. Please try again later.')
  }
  finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div v-if="course && lesson">
    <!-- Error Toast -->
    <Transition name="toast">
      <div v-if="errorToast" class="fixed top-5 right-5 z-[9999] flex items-center gap-2 py-3 px-4 bg-red-600/95 text-white rounded-[10px] text-sm font-medium shadow-[0_4px_20px_rgba(220,38,38,0.4)] max-w-[380px]" role="alert">
        <Icon name="mdi:alert-circle-outline" />
        <span>{{ errorToast }}</span>
        <button class="ml-2 bg-transparent border-none text-white text-xl cursor-pointer opacity-80 leading-none hover:opacity-100" aria-label="Dismiss" @click="errorToast = ''">&times;</button>
      </div>
    </Transition>

    <!-- Breadcrumb -->
    <div class="section" style="padding-bottom: 0;">
      <BreadcrumbNav :items="[
        { label: 'Home', to: '/' },
        { label: 'Courses', to: '/courses' },
        { label: course.title, to: `/courses/${course.slug}` },
        { label: lesson.title },
      ]" />
    </div>

    <!-- Lesson Content -->
    <section class="grid grid-cols-[auto_1fr] max-w-content mx-auto p-5 gap-8 max-md:grid-cols-1 max-md:p-4 max-sm:p-3 max-sm:gap-4">
      <!-- Sidebar: Lesson list -->
      <aside :class="['self-start sticky top-[70px] max-h-[calc(100vh-70px)] overflow-y-auto transition-all duration-300 max-md:static max-md:top-auto max-md:max-h-none max-md:overflow-y-visible max-md:border-b max-md:border-white/5 max-md:pb-5 max-md:mb-5', sidebarOpen ? 'w-[280px]' : 'w-[42px]']">
        <!-- Desktop toggle button -->
        <button
          class="max-md:hidden flex items-center justify-center w-[42px] h-[42px] mb-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-[#e0e0e0] cursor-pointer transition-colors duration-200 hover:bg-white/[0.06]"
          :aria-expanded="sidebarOpen"
          aria-controls="lesson-nav"
          :title="sidebarOpen ? 'Collapse lesson list' : 'Expand lesson list'"
          @click="sidebarOpen = !sidebarOpen"
        >
          <Icon :name="sidebarOpen ? 'mdi:menu-open' : 'mdi:menu'" class="text-lg text-brand-orange" />
        </button>

        <!-- Mobile toggle button -->
        <button
          class="hidden max-md:flex w-full items-center justify-between gap-2 py-3 px-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-[#e0e0e0] text-base font-bold cursor-pointer transition-colors duration-200 hover:bg-white/[0.06]"
          :aria-expanded="sidebarOpen"
          aria-controls="lesson-nav"
          @click="sidebarOpen = !sidebarOpen"
        >
          <span class="flex items-center gap-2">
            <Icon name="mdi:format-list-bulleted" class="text-brand-orange" />
            {{ course.title }}
          </span>
          <Icon :name="sidebarOpen ? 'mdi:chevron-up' : 'mdi:chevron-down'" class="text-lg text-[rgba(224,224,224,0.5)] transition-transform duration-200" />
        </button>

        <div
          id="lesson-nav"
          :class="['overflow-hidden transition-all duration-300', sidebarOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0']"
        >
          <h3 class="text-base font-bold mb-3 text-[#e0e0e0] max-md:hidden">{{ course.title }}</h3>
          <div class="mb-4">
            <div class="progress-bar">
              <div class="progress-bar-fill" :style="{ width: '0%' }" />
            </div>
          </div>
          <nav class="flex flex-col gap-0.5">
            <template v-for="(mod, mi) in course.modules" :key="mod.id">
              <div class="text-xs font-bold uppercase tracking-wide text-[rgba(224,224,224,0.4)] py-3 px-3 pb-1 mt-2 first:mt-0">{{ mod.title }}</div>
              <template v-for="(l, li) in mod.lessons" :key="l.id">
                <NuxtLink
                  v-if="isPublishedLesson(l) && isUnlocked(l)"
                  :to="`/courses/${course.slug}/lessons/${l.slug}`"
                  :class="[
                    'flex items-center gap-2.5 py-2.5 px-3 rounded-lg no-underline text-[0.85rem] transition-all duration-200',
                    l.slug === lessonSlug
                      ? 'bg-brand-orange/10 text-brand-orange font-semibold'
                      : 'text-[rgba(224,224,224,0.6)] hover:bg-white/5 hover:text-[#e0e0e0]'
                  ]"
                >
                  <span :class="['shrink-0 text-xs w-6', l.slug === lessonSlug ? 'text-brand-orange' : 'text-[rgba(224,224,224,0.3)]']">{{ String(course.modules.slice(0, mi).reduce((sum, m) => sum + m.lessons.length, 0) + li + 1).padStart(2, '0') }}</span>
                  <span>{{ l.title }}</span>
                </NuxtLink>
                <div
                  v-else
                  class="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-[0.85rem] text-[rgba(224,224,224,0.45)]"
                >
                  <span class="shrink-0 text-xs w-6 text-[rgba(224,224,224,0.3)]">{{ String(course.modules.slice(0, mi).reduce((sum, m) => sum + m.lessons.length, 0) + li + 1).padStart(2, '0') }}</span>
                  <span>{{ l.title }}</span>
                  <span class="ml-auto text-[0.68rem] uppercase tracking-wider text-brand-orange/75">
                    {{ isPublishedLesson(l) ? 'Locked' : 'Planned' }}
                  </span>
                </div>
              </template>
            </template>
          </nav>
        </div>
      </aside>

      <!-- Main content -->
      <main>
        <div class="mb-8">
          <span class="text-[0.85rem] text-brand-orange font-semibold uppercase tracking-wide">
            Lesson {{ currentPublishedIndex + 1 }} of {{ publishedLessons.length }}
          </span>
          <h1 class="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold mt-2 mb-3">{{ lesson.title }}</h1>
          <div class="flex gap-4 text-sm text-[rgba(224,224,224,0.5)] flex-wrap">
            <span class="flex items-center gap-1">
              <Icon :name="lesson.type === 'video' ? 'mdi:play-circle-outline' : lesson.type === 'assignment' ? 'mdi:clipboard-text-outline' : 'mdi:file-document-outline'" />
              {{ lesson.type === 'video' ? 'Video' : lesson.type === 'assignment' ? 'Assignment' : 'Lesson' }}
            </span>
            <span v-if="lesson.updatedAt || course.updatedAt" class="flex items-center gap-1 text-[0.82rem] text-[rgba(224,224,224,0.35)]">
              <Icon name="mdi:update" />
              Updated: {{ new Date(lesson.updatedAt || course.updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) }}
            </span>
          </div>
        </div>

        <!-- Video Placeholder -->
        <div v-if="lesson.type === 'video'" class="aspect-video bg-white/[0.03] border border-brand-orange/15 rounded-2xl flex flex-col items-center justify-center mb-8">
          <Icon name="mdi:play-circle" class="text-6xl text-brand-orange opacity-50" />
          <p class="text-gray-500 mt-4">Video player will be integrated here</p>
        </div>

        <!-- Tabbed layout when lesson has both content and quiz -->
        <div v-if="lesson.content && lesson.quiz" class="flex flex-col mb-8">
          <div class="lesson-tabs">
            <button
              :class="[
                'inline-flex items-center gap-2 py-3 px-6 text-[0.95rem] font-semibold bg-transparent border-none border-b-[3px] border-transparent cursor-pointer transition-all duration-200 -mb-[2px]',
                activeTab === 'content' ? 'text-brand-orange !border-brand-orange' : 'text-[rgba(224,224,224,0.5)] hover:text-[rgba(224,224,224,0.8)] hover:bg-brand-orange/[0.04]'
              ]"
              @click="activeTab = 'content'"
            >
              <Icon name="mdi:book-open-variant" />
              Lesson Content
            </button>
            <button
              :class="[
                'inline-flex items-center gap-2 py-3 px-6 text-[0.95rem] font-semibold bg-transparent border-none border-b-[3px] border-transparent cursor-pointer transition-all duration-200 -mb-[2px]',
                activeTab === 'quiz' ? 'text-brand-orange !border-brand-orange' : 'text-[rgba(224,224,224,0.5)] hover:text-[rgba(224,224,224,0.8)] hover:bg-brand-orange/[0.04]'
              ]"
              @click="activeTab = 'quiz'"
            >
              <Icon name="mdi:pencil-outline" />
              Quiz
            </button>
          </div>
          <div v-show="activeTab === 'content'" class="rounded-b-2xl glass-card">
            <div class="lesson-content p-4 sm:p-6 md:p-8 prose-content" v-html="processedContent" />
            <LessonFormatPanels :lesson="lesson" />
          </div>
          <div v-show="activeTab === 'quiz'" class="rounded-b-2xl">
            <QuizSection
              :questions="lesson.quiz.questions"
              :title="lesson.quiz.title"
              :pass-percentage="lesson.quiz.passPercentage"
              :return-to="route.path"
              :course-slug="courseSlug"
              :lesson-slug="lessonSlug"
            />
          </div>
        </div>

        <!-- Article Content (normal when no quiz) -->
        <div v-else-if="lesson.content" class="glass-card mb-8">
          <div class="lesson-content p-4 sm:p-6 md:p-8 prose-content" v-html="processedContent" />
          <LessonFormatPanels :lesson="lesson" />
        </div>

        <!-- Quiz only (no content) -->
        <QuizSection
          v-else-if="lesson.quiz"
          :questions="lesson.quiz.questions"
          :title="lesson.quiz.title"
          :pass-percentage="lesson.quiz.passPercentage"
          :return-to="route.path"
          :course-slug="courseSlug"
          :lesson-slug="lessonSlug"
          class="mb-8"
        />

        <!-- Article Content Placeholder (no content yet) -->
        <div v-else class="lesson-content glass-card p-4 sm:p-6 md:p-8 mb-8">
          <p class="text-gray-400 leading-relaxed">
            This is where the lesson content for <strong>"{{ lesson.title }}"</strong> will be rendered.
            Content will be loaded from the API and can include formatted text, code snippets,
            images, and interactive elements.
          </p>
        </div>

        <!-- Assignment Submission -->
        <LessonSubmissionPanel
          v-if="lesson.type === 'assignment'"
          :submission-path="submissionPath"
          :api-base-url="apiBaseUrl"
          @open-login="showLoginModal = true"
        />

        <!-- Prev / Next Navigation -->
        <nav class="grid grid-cols-[1fr_auto] gap-4 max-md:grid-cols-1">
          <NuxtLink
            v-if="prevLesson"
            :to="`/courses/${course.slug}/lessons/${prevLesson.slug}`"
            class="flex items-center gap-3 py-4 px-5 no-underline text-[#e0e0e0] glass-card max-sm:py-3 max-sm:px-3.5 max-sm:gap-2"
          >
            <Icon name="mdi:arrow-left" />
            <div>
              <span class="block text-xs text-[rgba(224,224,224,0.4)] uppercase tracking-wide">Previous</span>
              <span class="block font-semibold text-[0.95rem] max-sm:text-[0.85rem]">{{ prevLesson.title }}</span>
            </div>
          </NuxtLink>
          <div v-else />

          <div class="flex items-center justify-end gap-3 text-right">
            <!-- Mark as Completed Button -->
            <button
              v-if="!lesson.hideCompletion"
              :class="[
                'flex items-center gap-2 py-4 px-5 font-semibold transition-all duration-300 glass-card max-sm:py-3 max-sm:px-3.5 text-[0.95rem] max-sm:text-[0.85rem]',
                isCompleted ? 'text-semantic-success pointer-events-none cursor-default border border-semantic-success/30 bg-semantic-success/5' : 'text-[#e0e0e0] hover:text-brand-orange hover:border-brand-orange/40 cursor-pointer',
                isLoading ? 'opacity-50 pointer-events-none' : ''
              ]"
              :disabled="isCompleted || isLoading"
              @click="toggleComplete"
            >
              <Icon :name="isLoading ? 'mdi:loading' : isCompleted ? 'mdi:check-circle' : 'mdi:check-circle-outline'" :class="{ 'animate-spin': isLoading }" />
              {{ isCompleted ? 'Completed' : 'Mark as Completed' }}
            </button>

            <!-- Next Button -->
            <NuxtLink
              v-if="nextLesson"
              :to="`/courses/${course.slug}/lessons/${nextLesson.slug}`"
              class="flex items-center gap-3 py-4 px-5 no-underline text-[#e0e0e0] text-right justify-end glass-card max-sm:py-3 max-sm:px-3.5 max-sm:gap-2 transition-all duration-300"
            >
              <div>
                <span class="block text-xs text-[rgba(224,224,224,0.4)] uppercase tracking-wide">Next</span>
                <span class="block font-semibold text-[0.95rem] max-sm:text-[0.85rem]">{{ nextLesson.title }}</span>
              </div>
              <Icon name="mdi:arrow-right" />
            </NuxtLink>
          </div>
        </nav>
      </main>
    </section>

    <!-- Login Required Modal -->
    <LoginRequiredModal :visible="showLoginModal" :return-to="route.fullPath" @close="showLoginModal = false" />
  </div>
</template>

<style scoped>
.btn-completed {
  @apply bg-[rgba(76,175,80,0.15)] text-[#4caf50] border border-[rgba(76,175,80,0.4)];
}
.btn-completed:hover {
  @apply bg-[rgba(76,175,80,0.25)] border-[rgba(76,175,80,0.6)];
}

.lesson-tabs {
  @apply flex gap-1 border-b-2 border-white/[0.06];
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(40px);
}
</style>
