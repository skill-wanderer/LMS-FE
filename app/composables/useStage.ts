import type { InjectionKey } from 'vue'

/** A position on the stage, in stage units from its top left corner. */
export interface StagePoint {
  x: number
  y: number
}

/** A place where things can be dropped. */
export interface StageZone extends StagePoint {
  id: string
  /** Read out by screen readers. */
  label: string
  w: number
  h: number
}

/** The moving part of a token. */
export interface StageBody extends StagePoint {
  vx: number
  vy: number
  tilt: number
  /** Where it belongs. It keeps moving there. */
  home: () => StagePoint
  /** Falls and bounces into place instead of gliding. */
  falls: () => boolean
  /** Where the hand holds it, while it is dragged. */
  hand: StagePoint | null
  /** Called before every step, to keep the hand up to date when the page moves under it. */
  follow: (dt: number) => void
  /** How closely it follows the hand. */
  grip: number
  draw: () => void
}

export interface StageSpark extends StagePoint {
  id: number
  vx: number
  vy: number
  turn: number
  spin: number
  size: number
  color: string
  gravity: number
  age: number
  life: number
}

export const ease = {
  linear: (p: number) => p,
  in: (p: number) => p * p,
  out: (p: number) => 1 - (1 - p) ** 3,
  inOut: (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2),
  back: (p: number) => 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2,
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/** Below this width the stage uses its tall layout. */
const NARROW = 620
const GRAVITY = 2400
/** How close to the edge of the window, in pixels, a dragged token makes the page scroll. */
const EDGE = 60

function createStage(wide: readonly [number, number], tall: readonly [number, number]) {
  // ---- Size: everything is placed in stage units and scaled as one picture.
  /** An empty line across the space there is. Measuring the frame itself would answer to its own changes. */
  const ruler = ref<HTMLElement>()
  const frame = ref<HTMLElement>()
  const world = ref<HTMLElement>()
  const { width } = useElementSize(ruler)
  const ready = computed(() => width.value > 0)
  const narrow = computed(() => width.value < NARROW)
  const W = computed(() => (narrow.value ? tall : wide)[0])
  const H = computed(() => (narrow.value ? tall : wide)[1])
  const scale = computed(() => Math.min(width.value / W.value, 1.25))
  /** The picture is narrower than the space it has. */
  const framed = computed(() => W.value * scale.value < width.value - 1)

  const motion = usePreferredReducedMotion()
  const calm = computed(() => motion.value === 'reduce')

  function toStage(event: { clientX: number, clientY: number }): StagePoint {
    const box = world.value!.getBoundingClientRect()
    return { x: (event.clientX - box.left) / scale.value, y: (event.clientY - box.top) / scale.value }
  }

  /** Scrolls the page when something is dragged to the edge of the window and the stage goes on there. */
  function scrollAt(y: number, dt: number) {
    const box = world.value!.getBoundingClientRect()
    const [above, below] = [EDGE + 60 - y, y - window.innerHeight + EDGE]
    const by = above > 0 && box.top < 70 ? -above : below > 0 && box.bottom > window.innerHeight ? below : 0
    if (by) window.scrollBy({ top: by * 9 * dt, behavior: 'instant' })
    return by !== 0
  }

  // ---- Holding and dropping
  const held = ref<string | null>(null)
  /** Held by the pointer, as opposed to picked up with a tap or a key. */
  const dragging = ref(false)
  const over = ref<string | null>(null)
  const touched = ref(false)
  const zones = shallowRef<StageZone[]>([])
  const tokens = new Map<string, { el: HTMLElement, label: string }>()
  let onDrop: (token: string, zone: string, at: StagePoint) => void = () => {}

  function zoneAt(at: StagePoint, slack = 14) {
    const off = (zone: StageZone) => Math.hypot(at.x - zone.x - zone.w / 2, at.y - zone.y - zone.h / 2)
    return zones.value
      .filter(zone => at.x > zone.x - slack && at.x < zone.x + zone.w + slack && at.y > zone.y - slack && at.y < zone.y + zone.h + slack)
      .sort((a, b) => off(a) - off(b))[0]?.id ?? null
  }

  function pickUp(id: string, byPointer: boolean) {
    held.value = id
    dragging.value = byPointer
    over.value = null
    touched.value = true
  }

  function putDown() {
    held.value = null
    dragging.value = false
    over.value = null
  }

  function drop(zone: string | null, at: StagePoint = { x: 0, y: 0 }) {
    const id = held.value
    putDown()
    if (id && zone) onDrop(id, zone, at)
  }

  function listen(handler: typeof onDrop) {
    onDrop = handler
  }

  // ---- Timeline: one script at a time. Starting a new one drops the old one where it is.
  interface Task { left: number, total: number, step: (p: number) => void, done: () => void }
  let tasks: Task[] = []
  let script = 0
  const busy = ref(false)

  /** Run `step` from 0 to 1 over a time in milliseconds. */
  function tween(ms: number, step: (p: number) => void, curve = ease.inOut) {
    return new Promise<void>((done) => {
      if (calm.value) {
        step(1)
        done()
      }
      else tasks.push({ left: ms, total: ms, step: p => step(curve(p)), done })
    })
  }

  function wait(ms: number) {
    return new Promise<void>((done) => {
      tasks.push({ left: ms, total: ms, step: () => {}, done })
    })
  }

  async function play(run: () => Promise<void>) {
    tasks = []
    const mine = ++script
    busy.value = true
    await run()
    if (mine === script) busy.value = false
  }

  function stop() {
    tasks = []
    script++
    busy.value = false
    putDown()
  }

  // ---- Sparks: confetti, splashes, rubble
  const sparks = shallowRef<StageSpark[]>([])
  let sparkId = 0

  function burst(x: number, y: number, options: {
    n?: number, colors?: string[], speed?: number, up?: number, gravity?: number, size?: number, life?: number, wide?: number
  } = {}) {
    if (calm.value) return
    const { n = 18, colors = ['var(--orange)', 'var(--sun)', 'var(--cream)'], speed = 190, up = 140, gravity = 620, size = 7, life = 1.1, wide: spread = 0 } = options
    const added = Array.from({ length: n }, (_, i): StageSpark => {
      const angle = Math.random() * Math.PI * 2
      const force = speed * (0.35 + Math.random() * 0.65)
      return {
        id: ++sparkId,
        x: x + (Math.random() - 0.5) * spread,
        y,
        vx: Math.cos(angle) * force,
        vy: Math.sin(angle) * force - up,
        turn: Math.random() * 360,
        spin: (Math.random() - 0.5) * 720,
        size: size * (0.5 + Math.random() * 0.7),
        color: colors[i % colors.length]!,
        gravity,
        age: 0,
        life: life * (0.6 + Math.random() * 0.4),
      }
    })
    sparks.value = [...sparks.value, ...added].slice(-90)
  }

  // ---- The clock behind all of it. It only runs while the stage is on screen.
  const bodies = new Set<StageBody>()
  const ticks = new Set<(dt: number) => void>()

  function onTick(tick: (dt: number) => void) {
    ticks.add(tick)
    onScopeDispose(() => ticks.delete(tick))
  }

  function move(body: StageBody, dt: number) {
    const to = body.hand ?? body.home()
    if (calm.value) {
      Object.assign(body, { x: to.x, y: to.y, vx: 0, vy: 0, tilt: 0 })
      return
    }
    if (body.hand) {
      const pull = 1 - Math.exp(-body.grip * dt)
      const dx = (to.x - body.x) * pull
      const dy = (to.y - body.y) * pull
      body.x += dx
      body.y += dy
      body.vx = clamp(dx / dt, -1200, 1200)
      body.vy = clamp(dy / dt, -1200, 1200)
    }
    else {
      const falling = body.falls() && body.y <= to.y + 0.5
      const steps = Math.ceil(dt / 0.006)
      const h = dt / steps
      for (let i = 0; i < steps; i++) {
        body.vx += ((to.x - body.x) * 170 - body.vx * 20) * h
        body.x += body.vx * h
        if (falling) {
          body.vy += GRAVITY * h
          body.y += body.vy * h
          if (body.y > to.y) {
            body.y = to.y
            body.vy = body.vy > 160 ? body.vy * -0.36 : 0
          }
        }
        else {
          body.vy += ((to.y - body.y) * 170 - body.vy * 20) * h
          body.y += body.vy * h
        }
      }
    }
    body.tilt += (clamp(body.vx * 0.012, -12, 12) - body.tilt) * (1 - Math.exp(-12 * dt))
  }

  function advance(dt: number) {
    for (const task of [...tasks]) {
      if (!tasks.includes(task)) continue
      task.left -= dt * 1000
      task.step(1 - Math.max(task.left, 0) / task.total)
      if (task.left <= 0) {
        tasks = tasks.filter(other => other !== task)
        task.done()
      }
    }
    for (const tick of ticks) tick(dt)
    for (const body of bodies) {
      body.follow(dt)
      move(body, dt)
      body.draw()
    }
    if (sparks.value.length) {
      sparks.value = sparks.value
        .filter(spark => spark.age < spark.life)
        .map(spark => ({
          ...spark,
          x: spark.x + spark.vx * dt,
          y: spark.y + spark.vy * dt,
          vy: spark.vy + spark.gravity * dt,
          turn: spark.turn + spark.spin * dt,
          age: spark.age + dt,
        }))
    }
  }

  const onScreen = useElementVisibility(frame)
  const { pause, resume } = useRafFn(({ delta }) => {
    if (delta > 0) advance(Math.min(delta, 50) / 1000)
  }, { immediate: false })
  watch(() => onScreen.value && ready.value, running => (running ? resume() : pause()), { immediate: true })

  return {
    ruler, frame, world, ready, framed, narrow, W, H, scale, calm, toStage, scrollAt,
    held, dragging, over, touched, zones, tokens, zoneAt, pickUp, putDown, drop, listen,
    busy, tween, wait, play, stop,
    sparks, burst, bodies, onTick,
  }
}

type StageContext = ReturnType<typeof createStage>
const STAGE: InjectionKey<StageContext> = Symbol('stage')

/**
 * The moving picture behind a lesson's Interactive tab.
 * Call it in the scene, with the size of its wide and its tall layout, and put a <InteractiveStage> in the template.
 */
export function useStage(wide: readonly [number, number], tall: readonly [number, number]) {
  const stage = createStage(wide, tall)
  provide(STAGE, stage)
  return stage
}

export function useStageContext() {
  return inject(STAGE)!
}
