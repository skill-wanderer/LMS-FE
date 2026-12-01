import type { Lesson } from '~/types/course'

const lesson: Lesson = {
  id: 'lesson-own-teacher-8',
  slug: 'video-puts-you-in-the-front-row-but-it-cannot-hear-you',
  title: 'Video Puts You in the Front Row, but It Cannot Hear You',
  type: 'lesson',
  status: 'published',
  durationMinutes: 22,
  order: 9,
  hideCompletion: false,
  createdAt: '2026-12-01',
  updatedAt: '2026-12-01',
  content: `<div class="format-selector">
<div class="format-notice">
  <span class="format-notice-icon">&#128161;</span>
  <div>
    <strong>Choose Your Learning Material</strong>
    <p>This lesson is being produced in <strong>multiple formats</strong>. The lesson itself is the same in each one, so pick whichever suits your context right now. Formats still in production are marked below.</p>
  </div>
</div>

<div class="format-tabs">
  <button class="format-tab active" data-format="reading" onclick="document.querySelectorAll('.format-tab').forEach(t=&gt;t.classList.remove('active'));this.classList.add('active');document.querySelectorAll('.format-content').forEach(c=&gt;c.style.display='none');document.querySelector('[data-content=reading]').style.display='block';">&#128214; Reading</button>
  <button class="format-tab" data-format="video" onclick="document.querySelectorAll('.format-tab').forEach(t=&gt;t.classList.remove('active'));this.classList.add('active');document.querySelectorAll('.format-content').forEach(c=&gt;c.style.display='none');document.querySelector('[data-content=video]').style.display='block';">&#127916; Video</button>
  <button class="format-tab" data-format="audio" onclick="document.querySelectorAll('.format-tab').forEach(t=&gt;t.classList.remove('active'));this.classList.add('active');document.querySelectorAll('.format-content').forEach(c=&gt;c.style.display='none');document.querySelector('[data-content=audio]').style.display='block';">&#127911; Audio</button>
  <button class="format-tab" data-format="slides" onclick="document.querySelectorAll('.format-tab').forEach(t=&gt;t.classList.remove('active'));this.classList.add('active');document.querySelectorAll('.format-content').forEach(c=&gt;c.style.display='none');document.querySelector('[data-content=slides]').style.display='block';">&#128202; Slides</button>
  <button class="format-tab" data-format="infographic" onclick="document.querySelectorAll('.format-tab').forEach(t=&gt;t.classList.remove('active'));this.classList.add('active');document.querySelectorAll('.format-content').forEach(c=&gt;c.style.display='none');document.querySelector('[data-content=infographic]').style.display='block';">&#128444;&#65039; Infographic</button>
</div>
</div>

<div class="format-content" data-content="reading" style="display:block;">
<!-- AI-GENERATED ILLUSTRATION -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: A tiered lecture hall seen from slightly above and behind the back rows. Every seat is empty except one in the front row, where a single learner sits with one hand raised. The whole front wall of the hall is one large screen with a thin progress bar along its bottom edge. Inside the screen, a lecturer stands beside a blank board, mid-gesture, looking straight out. The flat glass of the screen sits between the two like a window that only works one way. Calm, quiet, slightly wistful. -->
<!-- Generated image: /images/lessons/own-teacher/front-row-hero.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/front-row-hero.png" alt="A learner alone in the front row of an empty lecture hall, raising a hand towards a lecturer who appears on a large screen" width="1600" height="900" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">The best seat in the house, in a lecture that cannot hear you.</figcaption>
</figure>
<p><strong>For almost all of human history, there was only one way to see and hear a great teacher: you had to be in the room.</strong></p>
<p>Today you can watch a lecture from the other side of the world at whatever hour suits you, and most of us do it so casually that we forget how new that is.</p>
<p>The previous lesson promised each way of learning a lesson of its own, and the first is watching: learning from videos and video courses. It is the method closest to the classroom that Module 1 spent so long in, and for many people it is now the first place they go to learn how to do something.</p>
<p>It is also personal. In the previous lesson I said that in tech, the better way for me has been courses and videos, followed by making something. This lesson is about the first half of that sentence, and about why the second half is not optional.</p>
<p>By video, this lesson means recorded teaching that you watch whenever you like: courses, lectures, tutorials, and demonstrations. A live class where you can ask questions as it happens behaves much more like a classroom.</p>

<h2>1. A Method That Did Not Exist Until Recently</h2>
<p>Before broadcasting, learning from a great teacher meant travelling to wherever they taught, being accepted, and sitting in the room while they spoke. Otherwise, you got their words on a page at best, if they ever wrote any down, and you never saw them at work.</p>
<p><strong>Broadcasting was the first crack in that wall.</strong> Radio and then television could carry a lecture into millions of homes at once. But a broadcast is the TV channel from the lesson on formal education in its most literal form: it goes out at a fixed hour, once, at one speed, for everyone. Miss it, and it is gone. Fall behind, and it carries on without you.</p>
<p><strong>The internet finished the job.</strong> Recorded video, available on demand and often free, turned the broadcast into a library. That same lesson described teaching yourself as streaming instead of broadcast: you pause, you rewatch, you skip, and you change speed. With video, that stops being a metaphor. Those are buttons on your screen.</p>
<p>And it added something no broadcast ever offered: <strong>choice.</strong> In a classroom, you get the teacher you were assigned. On video, most popular topics have been explained by dozens of people, and if one explanation does not land, another is a few clicks away. You can keep looking until you find the person who makes it click.</p>
<p>Seeing and hearing a teacher as though you were in the room, whenever you want, from whoever you choose: almost nobody who has ever lived could do that.</p>

<h2>2. A Seat in the Front Row</h2>
<p>The first strength of video is the obvious one: <strong>it is the closest thing to sitting in a real lecture.</strong></p>
<p>A page gives you the words. Video also gives you everything a teacher does around the words: the tone that tells you which point really matters, the pause before the tricky part, the hand that sketches a shape in the air, and the diagram drawn one line at a time, so that you see how it was built instead of only seeing it finished. A great deal of teaching lives in those things, and a page struggles to carry them.</p>
<p>Video is also a demonstration, not only an explanation. You can watch someone tie the knot, knead the dough, hold the brush, or swing the club, at full speed and then slowed down. For anything physical or visual, being shown is often worth pages of description, because words are slow at describing movement and video is not.</p>
<p>And everyone gets the same seat: the front row. Nobody is stuck at the back of the hall, squinting at the board.</p>

<!-- AI-GENERATED ILLUSTRATION -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: Two side-by-side panels of equal size, showing the same learner. Left: the back of a large lecture hall, where the learner sits in the last row, small and far away from a tiny projected screen at the front. Right: the same learner at a desk at home, leaning toward a laptop whose screen is filled by an expert's own desktop: plain geometric windows, a cursor mid-click, and a small circle in one corner showing the expert's face. The left panel feels distant, the right one close and detailed. No text on any screen. -->
<!-- Generated image: /images/lessons/own-teacher/front-row-over-the-shoulder.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/front-row-over-the-shoulder.png" alt="Two panels: a learner in the back row of a lecture hall, far from a small projected screen, and the same learner at home with an expert's own screen filling their laptop" width="1600" height="900" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">From twenty rows back to the expert's own screen.</figcaption>
</figure>
<h2>3. Better Than the Front Row: Over the Expert's Shoulder</h2>
<p>Then came a real jump. Video did not just move the lecture hall online. It took you closer than any lecture hall ever could.</p>
<p><strong>You can see the lecturer's own screen.</strong> When a teacher demonstrates software in a lecture hall, you watch a projection from twenty rows back and hope you caught which menu they opened. On video, their screen fills yours. You see every click, every keystroke, and exactly what appears when it works. This is a large part of why video suits tech so well. So much of that work happens on a screen, and a video shows precisely the small steps that a written explanation tends to skip.</p>
<p><strong>And you can watch how other people actually work.</strong> Not only teachers, but practitioners: a developer building a real project from start to finish, a designer working through a layout, a mechanic taking an engine apart, a cook in a busy kitchen. You get to see their process, not just their finished result, including habits they no longer notice they have and, in the better videos, the mistakes they make and how they recover from them.</p>
<p>For most of history, there was one way to get that view: become an apprentice, and stand beside a master for years, watching how the work was really done. Video gives a version of that view to anyone with a connection, from thousands of different masters.</p>
<p>But notice which half of the apprenticeship it gives you. An apprentice did not only watch. They did the work themselves while the master watched them back, and the master corrected them before a small mistake could harden into a habit. <strong>Video gives you the watching half. The other half, doing the work and being corrected, it cannot give you at all.</strong> Almost every cost of this method comes from that missing half.</p>

<h2>4. The Price of the Seat</h2>
<p>Module 1 said that every way of learning buys you something at a price. Here is what video charges, in five parts.</p>

<h3>It Cannot Hear You</h3>
<p>In a real classroom, you can raise your hand. Even if you never do, a good teacher watches the room. They see the confused faces, slow down, and try a different example. A video cannot answer a raised hand or read the room. It was recorded once, for everyone, possibly years ago, and it plays at exactly the same pace whether you are following every word or completely lost.</p>
<p>Think back to the seven jobs of a teacher from the very first lesson of this course. The two it called the hardest were <strong>noticing when you are stuck</strong> and <strong>judging whether you actually understood.</strong> A video cannot do either, because it cannot see your face. Both jobs stay entirely with you. That is simply what being your own teacher means, but it is easy to forget while someone on screen is doing all the talking.</p>

<!-- AI-GENERATED ILLUSTRATION -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: Two side-by-side panels of equal size, showing the same learner. Left: the learner leans back on a sofa, watching a screen on which a dart has just landed in the exact centre of a dartboard, with a small circular replay arrow beside the screen. Right: the same learner stands in front of a real dartboard holding a last dart, with the other darts stuck far from the centre and one lying on the floor. Warm and good-humoured, not mocking. -->
<!-- Generated image: /images/lessons/own-teacher/front-row-darts.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/front-row-darts.png" alt="Two panels: a learner on a sofa watching a dart hit the centre of a dartboard on screen, then the same learner at a real dartboard with darts scattered far from the centre" width="1600" height="900" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">Watching it twenty times builds confidence. Only trying builds the skill.</figcaption>
</figure>
<h3>It Feels Like More Than It Is</h3>
<p>This is the most dangerous cost, because you cannot feel it happening. In fact, it feels like the opposite.</p>
<p>Experts make hard things look easy, because for them they are easy. The explanation flows, the code runs the first time, and the brush stroke lands exactly where it should. Most polished videos are also edited, and the edit tends to remove exactly what a learner most needs to see: the wrong turns, the confusion, and the twenty minutes spent hunting for one small mistake. What is left is a clean path through the material, cleaner than the real path ever is.</p>
<p>So you finish an hour of video feeling as if you took in an hour of material. Usually you took in far less. Module 1 named this already: motion and a confident voice feel like understanding. Researchers have tested it directly, and the results are humbling.</p>
<ul>
<li>In one experiment, people watched one of two recordings of the same short lecture. In one, the lecturer stood upright, kept eye contact, and spoke fluently without notes. In the other, the lecturer slumped, looked away, and spoke haltingly. People who watched the smooth version believed they had learned more. When they were tested, they had not.</li>
<li>In another set of studies, people watched a video of a skill, such as throwing darts or doing the moonwalk, either once or many times. The more often they watched, the more confident they became that they could do it themselves. When they actually tried, all that extra watching had made them no better.</li>
</ul>
<p>That is the trap in one sentence: <strong>watching more raises your confidence far faster than it raises your ability.</strong> And because watching more feels like progress, the natural response to not understanding something is to watch another video, and then another, taking in far more than you can actually absorb.</p>
<p>This also changes how you should choose between teachers. Section 1 said you can keep looking until you find the person who makes it click. You still can, but a click is a feeling, and smooth delivery can produce that feeling on its own. Judge a teacher by what you can explain or do afterwards, not by how clear they seemed.</p>

<h3>It Lets You Sit Back</h3>
<p>Video asks almost nothing of your body. You sit, you watch, and the content arrives by itself. That is part of its charm, and it is also why it gets boring. Twenty minutes in, your attention drifts. Your phone starts to look interesting. The video keeps playing, and since it cannot see you, nothing notices that your attention left some time ago, even though you are still in the chair.</p>
<p>It does not help that the same screen, and often the same app, is where you watch things to relax. The habits that come with that kind of watching, leaning back and letting it wash over you, follow you into the lecture. And on the big video platforms, what plays next is chosen by a system built to keep you watching, not to teach you, which is how one video so easily turns into five.</p>
<p>That boredom is not a character flaw. It is what happens when your hands and your head have nothing to do, and the fix, in section 6, is to give them something.</p>

<h3>You Can Only Watch What Someone Chose to Make</h3>
<p>Every video exists because somebody decided to make it, and that decision followed their interests, their time, and their audience. It did not follow your needs.</p>
<p>The result is lopsided. Popular beginner topics are covered by hundreds of videos, because that is where the biggest audience is. The further you go, into intermediate and advanced material, niche subjects, or anything very new, the thinner the supply gets, until eventually there is nothing at all. Plenty of self-taught learners know the feeling of having watched every beginner course on a subject and finding almost nothing for the step after.</p>
<p>Videos also age, at the speed of their subject. Recall the three tiers from the lesson on a changing world: principles last decades, practices last years, and tools last months. A video about a principle can stay useful for a very long time. A video about a tool may show a version that no longer exists, and you find out when your screen stops matching the one in the video.</p>
<p>So you are tied to what is available, and sooner or later, what is available runs out. When it does, that is not a dead end. It is a sign that this part of the journey needs a different method.</p>

<h3>On Its Own, Theory Stays Theory</h3>
<p>The last cost is the sum of the others. Watching gives you knowledge about something, and it shows you what doing it looks like. It does not give you the doing.</p>
<p>The previous lesson separated three kinds of knowledge: knowing about something, knowing how to do it, and knowing when to do it. Video is excellent at the first. It can show you the second being performed by someone else. But knowing how only becomes yours when your own hands do it, and knowing when only comes with experience.</p>
<p>Tech even has a name for getting stuck here: <strong>tutorial hell.</strong> You finish one course, then another, then another. You can follow along with every one of them, but the moment the video stops, you have no idea how to build anything on your own. You have watched a hundred things being built and built none of them yourself. Nobody falls into it on purpose, because every single video along the way felt useful.</p>
<p>The way out is the half of the apprenticeship that video cannot give you: do the work, and let reality correct you. That is why, for me, the better way in tech was never videos alone. It was courses and videos, followed by making something.</p>

<h2>5. When Video Is the Better Way</h2>
<p>None of that makes video a bad method. The question from the previous lesson still applies: better for what? Video tends to be the better way when:</p>
<ul>
<li><strong>The knowledge lives in motion or on a screen.</strong> Physical skills, software, drawing, cooking, repairs: anything where the steps are easier to show than to describe. This is not about being a "visual learner". That idea has not held up when tested. It is about where the knowledge lives, and some knowledge lives in movement.</li>
<li><strong>You are just starting.</strong> At the beginning of a subject, video is a gentle way in. It shows you what the work actually looks like, gives you the vocabulary, and lets you find out whether you even enjoy the subject before you invest much more in it.</li>
<li><strong>You want to see how an expert works.</strong> Their process, their order of steps, and the shortcuts they take without thinking. Finished work rarely shows you any of that. Watching it being made does.</li>
<li><strong>Another explanation did not land.</strong> A different teacher, a different example, or a different drawing of the same idea is often all it takes, and video gives you plenty of teachers to choose from.</li>
</ul>
<p>It is the weaker choice when you need what video cannot give you: an answer to your specific question, feedback on your own work, depth on a niche or very new topic, or a skill that only comes from doing it yourself.</p>

<h2>6. How to Watch So It Sticks</h2>
<p>You do not have to give up video to avoid its costs. You have to stop watching it the way you watch television. A handful of habits make most of the difference:</p>
<ol>
<li><strong>Know why you pressed play.</strong> Before you start, decide what you want from this video: one question answered, or one technique learned. A video watched with a purpose is a lesson. Without one, it is entertainment with good intentions. And for anything about a specific tool, check when the video was made before you give it an hour.</li>
<li><strong>Keep your hands busy.</strong> Follow along on your own screen or with your own tools, or take notes in your own words. Busy hands keep your head in the room.</li>
<li><strong>Pause before the answer.</strong> When the video is about to show the next step, pause and decide what you would do. Then press play and compare. Being wrong here costs nothing and teaches a great deal.</li>
<li><strong>Give your questions somewhere to go.</strong> The video cannot hear you, so the moment something does not make sense, pause and write the exact question down. Then take it somewhere that can answer: the documentation, a community of practitioners, or a person you ask the way Module 1 described, specific and brief, and showing what you already tried. AI assistants can now take many of these questions too, and the bonus module at the end of this course is about using them well.</li>
<li><strong>Close the video and do it again.</strong> This is the habit that matters most. After a tutorial, rebuild what you saw without the video, or better still, build something slightly different. Wherever you get stuck is a part you did not actually learn. It was in the video. It was never in you.</li>
<li><strong>Stop when you stop absorbing.</strong> Switch off autoplay, so that each new video is a decision. Three videos in a row on the same topic, with nothing done in between, is usually the trap from section 4, not progress. Go and use what you watched, then come back. Watching after you have tried is a different experience: you notice the details you missed the first time, because now you know where it is hard.</li>
</ol>

<h2>7. Before the Next Lesson</h2>
<p>One small exercise. It takes about ten minutes, and it works best on something you are actually learning.</p>
<p>Pick a video you watched recently to learn something, or the next one you were planning to watch anyway. If you are watching this lesson as a video right now, that one counts too. When it ends, close it, and before you do anything else:</p>
<ol>
<li><strong>Explain it.</strong> In three or four sentences of your own, write down what it taught.</li>
<li><strong>Do it.</strong> If it showed a skill or a technique, try it without the video. If it explained an idea, apply it to an example the video did not use.</li>
<li><strong>Catch the question.</strong> Write down the one thing you could not explain or could not do, and decide where you will take that question.</li>
</ol>
<p>Then compare how much you felt you had learned while watching with how much you could actually explain and do afterwards. The gap between those two is the most important thing this lesson can show you, and you only need to see it once to start watching differently.</p>

<blockquote>
<p><strong>Takeaway:</strong> Video gives you what almost nobody in history had: a front-row seat with any teacher you choose, and a view over the expert's own shoulder. But it cannot hear you, it makes you feel you learned more than you did, it lets you sit back, it only covers what someone chose to make, and on its own it leaves theory as theory. Watch to see how it is done. Then close the video and do it.</p>
</blockquote>
</div>

<div class="format-content" data-content="video" style="display:none;">
<h2>&#127916; Video Version</h2>
<p><em>The video version of this lesson is still in production. The Reading tab has the full lesson.</em></p>
<!-- TODO: replace the paragraph above with the embeds below once both videos exist.
<h3>Full Lesson Video</h3>
<div class="video-embed">
  <iframe title="Video Puts You in the Front Row, but It Cannot Hear You full lesson video" src="https://www.youtube-nocookie.com/embed/FULL_VIDEO_ID" width="100%" height="500" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
</div>
<p><em><a href="https://www.youtube.com/watch?v=FULL_VIDEO_ID" target="_blank" rel="noopener noreferrer">Watch the full video on YouTube</a>.</em></p>
<h3>Short Overview</h3>
<div class="video-embed">
  <iframe title="Video Puts You in the Front Row, but It Cannot Hear You short video" src="https://www.youtube-nocookie.com/embed/SHORT_VIDEO_ID" width="100%" height="500" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
</div>
<p><em><a href="https://www.youtube.com/shorts/SHORT_VIDEO_ID" target="_blank" rel="noopener noreferrer">Watch the short video on YouTube</a>.</em></p>
-->
</div>

<div class="format-content" data-content="audio" style="display:none;">
<h2>&#127911; Audio Version</h2>
<p><em>The audio version of this lesson is still in production. The Reading tab has the full lesson.</em></p>
<!-- TODO: replace the paragraph above with the embed below once the episode exists.
<div class="audio-embed">
  <iframe title="Video Puts You in the Front Row, but It Cannot Hear You audio episode" style="border-radius:12px" src="https://open.spotify.com/embed/episode/EPISODE_ID?utm_source=generator" width="100%" height="352" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>
</div>
<p><em>Prefer the Spotify app? <a href="https://open.spotify.com/episode/EPISODE_ID" target="_blank" rel="noopener noreferrer">Open this episode on Spotify</a>.</em></p>
-->
</div>

<div class="format-content" data-content="slides" style="display:none;">
<h2>&#128202; Slides Version</h2>
<p><em>The slide deck for this lesson is still in production. The Reading tab has the full lesson.</em></p>
<!-- TODO: replace the paragraph above with the embed below once the deck is in the course asset repository.
<div class="slides-embed" style="width:100%;border-radius:8px;overflow:hidden;">
  <iframe src="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/video-puts-you-in-the-front-row-but-it-cannot-hear-you/SLIDES_FILE.pdf" width="100%" height="600" style="border:none;" title="DECK TITLE slide deck" loading="lazy"></iframe>
</div>
<p style="margin-top:0.75rem;font-size:0.875rem;color:#6b7280;">Cannot see the slides? <a href="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/video-puts-you-in-the-front-row-but-it-cannot-hear-you/SLIDES_FILE.pdf" target="_blank" rel="noopener noreferrer">Open PDF</a></p>
-->
</div>

<div class="format-content" data-content="infographic" style="display:none;">
<h2>&#128444;&#65039; Infographic</h2>
<p><em>The one-page infographic for this lesson is still in production. The Reading tab has the full lesson, including its diagrams.</em></p>
<!-- TODO: replace the paragraph above with the figure below once the infographic is in the course asset repository, and write the alt text from the image itself.
<figure style="margin:0;text-align:center;">
  <img src="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/video-puts-you-in-the-front-row-but-it-cannot-hear-you/INFOGRAPHIC_FILE.png" alt="INFOGRAPHIC ALT TEXT" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">The whole lesson on one page. <a href="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/video-puts-you-in-the-front-row-but-it-cannot-hear-you/INFOGRAPHIC_FILE.png" target="_blank" rel="noopener noreferrer">Open full size</a></figcaption>
</figure>
-->
</div>
`,
  quiz: {
    title: 'Lesson Check: Watching to Learn',
    passPercentage: 70,
    questions: [
      {
        question: 'Why does the lesson call video a method that only our era could offer?',
        options: {
          A: 'Earlier generations did not think teachers were worth seeing and hearing in person',
          B: 'Seeing and hearing a teacher used to mean being in the same room, until broadcasting and then the internet changed that',
          C: 'Books were too rare and too expensive for most people, so almost nobody could teach themselves anything before the internet existed',
          D: 'Video is the first method in history that lets people learn without any effort at all',
        },
        answer: 'B',
        correctExplanation: 'Correct. Broadcasting carried lectures into homes on a fixed schedule, and the internet turned them into a library you can pause, replay, and choose from.',
        incorrectExplanation: 'The point is about access. Before broadcasting and the internet, the only way to see and hear a teacher was to be in the room with them.',
      },
      {
        question: 'What was the jump that video made beyond the real classroom?',
        options: {
          A: 'Videos are always more accurate than live lectures, because every mistake can be edited out before anyone sees it',
          B: 'Video removed the need to combine it with any other way of learning',
          C: 'Videos are shorter than lectures, which makes them easier to finish',
          D: 'You can see the expert’s own screen up close, and watch how practitioners actually work',
        },
        answer: 'D',
        correctExplanation: 'Correct. Instead of a projection seen from twenty rows back, you see every click on the expert’s screen, and you can watch real practitioners at work.',
        incorrectExplanation: 'The jump is about the view. Video puts you closer than any lecture hall could: on the expert’s own screen, and beside practitioners as they work.',
      },
      {
        question: 'According to the lesson, which two of a teacher’s jobs does a video leave entirely to you?',
        options: {
          A: 'Noticing when you are stuck, and judging whether you actually understood',
          B: 'Choosing the material, and setting the pace',
          C: 'Deciding what you learn, and deciding when you are done',
          D: 'Keeping you motivated, and setting your deadlines',
        },
        answer: 'A',
        correctExplanation: 'Correct. A video plays at the same pace whether you follow it or not. It cannot see your face, so those two jobs, the hardest of the seven, stay with you.',
        incorrectExplanation: 'The lesson points back to the two jobs the course called the hardest: noticing when you are stuck, and judging whether you understood. A recording can do neither.',
      },
      {
        question: 'In the studies described in the lesson, what happened when people watched a skill being performed many times?',
        options: {
          A: 'They performed much better than people who had watched it only once',
          B: 'They became less confident, because watching it again and again showed them how hard it really was',
          C: 'Their confidence rose, but their actual performance did not improve',
          D: 'They lost interest after a few views and stopped paying attention',
        },
        answer: 'C',
        correctExplanation: 'Correct. Watching more raised their confidence far faster than it raised their ability, which is why video can feel like more learning than it is.',
        incorrectExplanation: 'The finding was the opposite of reassuring. The extra watching made people more confident that they could do it, without making them any better when they tried.',
      },
      {
        question: 'Why does the lesson say video makes it so easy to drift off?',
        options: {
          A: 'Teachers on video are usually less skilled than teachers in classrooms',
          B: 'Most learning videos are too short to hold anyone’s attention for long',
          C: 'Video cannot be paused or slowed down, so you have to keep watching even when you are too tired to follow it',
          D: 'It asks almost nothing of your hands or your head, and it plays on the same screen you use to relax',
        },
        answer: 'D',
        correctExplanation: 'Correct. Boredom is not a character flaw. It is what happens when your hands and your head have nothing to do, so the fix is to give them something.',
        incorrectExplanation: 'The problem is passivity, not the teacher or the length. You sit back the way you would for entertainment, and the video cannot notice that your attention has left.',
      },
      {
        question: 'What does the lesson mean when it says you are tied to what is available?',
        options: {
          A: 'Only paid courses are complete enough to learn from, so free videos are a waste of time',
          B: 'Someone has to choose to make each video, so coverage thins out further in, and tool videos go out of date',
          C: 'You should stick with one teacher’s videos so that their explanations do not contradict each other',
          D: 'There are so many videos on every topic that choosing between them becomes the hardest part of learning anything',
        },
        answer: 'B',
        correctExplanation: 'Correct. Popular beginner topics have hundreds of videos. Further in, the supply thins out, and when it runs out, that is a sign to switch methods.',
        incorrectExplanation: 'The point is about supply. What gets made follows the creator’s interests and the biggest audience rather than your needs, and a video about a tool ages as fast as the tool.',
      },
      {
        question: 'What is tutorial hell?',
        options: {
          A: 'Getting stuck on tutorials that are far too advanced for your current level',
          B: 'Searching for hours without finding any tutorial on a niche topic',
          C: 'Finishing course after course and following every one of them, but being unable to build anything once the video stops',
          D: 'Arguing with other learners about which tutorial series is the best one',
        },
        answer: 'C',
        correctExplanation: 'Correct. Every video felt useful, and none of them gave you the doing. The way out is to close the video and build something yourself.',
        incorrectExplanation: 'Tutorial hell is about watching without doing. You can follow along perfectly and still have no idea how to build anything on your own when the video ends.',
      },
      {
        question: 'According to the lesson, when is video usually the better way to learn?',
        options: {
          A: 'When the knowledge lives in motion or on a screen, when you are just starting, or when you want to see how an expert actually works',
          B: 'Whenever you are a visual learner, because your learning style should decide the method',
          C: 'When the topic is so new or so niche that nobody has written about it yet',
          D: 'When you need detailed feedback on your own work from someone more experienced',
        },
        answer: 'A',
        correctExplanation: 'Correct. The subject decides first. Video is strongest where the steps are easier to show than to describe, and as a gentle way into a new subject.',
        incorrectExplanation: 'Learning styles have not held up when tested, and video is weakest on new or niche topics and on feedback. It is strongest where the knowledge lives in movement or on a screen.',
      },
    ],
  },
}

export default lesson
