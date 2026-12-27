import type { Lesson } from '~/types/course'

const lesson: Lesson = {
  id: 'lesson-own-teacher-1',
  slug: 'formal-education-can-only-take-you-so-far',
  title: 'Formal Education Can Only Take You So Far',
  type: 'lesson',
  status: 'published',
  durationMinutes: 14,
  order: 2,
  hideCompletion: false,
  createdAt: '2026-09-22',
  updatedAt: '2026-12-27',
  interactive: 'missed-episode',
  content: `<div class="format-selector">
<div class="format-notice">
  <span class="format-notice-icon">&#128161;</span>
  <div>
    <strong>Choose Your Learning Material</strong>
    <p>This lesson is available in <strong>multiple formats</strong>. The lesson itself is the same in each one, so pick whichever suits your context right now. The <strong>Interactive</strong> tab lets you play with the idea once you have finished.</p>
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
<!-- AI IMAGE PLACEHOLDER -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: A tall broadcast tower emitting concentric arcs over many identical small seated figures arranged in perfectly even rows. One figure near the edge is turned away, slightly out of step with the rest. Wide, calm composition. -->
<!-- When generated: save as public/images/lessons/own-teacher/formal-education-hero.png and change the src below to /images/lessons/own-teacher/formal-education-hero.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/formal-education-hero.png" alt="A broadcast tower transmitting to many identical seated figures in neat rows" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">Formal education broadcasts. Everyone receives the same signal at the same time.</figcaption>
</figure>
<p><strong>Formal education is the cornerstone of the modern world, and it is not going anywhere.</strong> This lesson is not an argument against it. It is an argument about its limits, and about what those limits leave for you to do yourself.</p>
<p>That distinction matters, so let me be clear about it before anything else. A course that opens by telling you school is broken is usually trying to sell you something. This one is not. Formal education does several things that nothing else does as well, and you should understand those before you hear about where it stops.</p>

<h2>1. What Formal Education Actually Does Well</h2>
<p>Start with the credit it has earned:</p>
<ul>
<li><strong>It gives you foundations you would never choose for yourself.</strong> Nobody wakes up wanting to learn algebra, grammar, or the basics of chemistry. But those foundations are what let you understand everything built on top of them later. Left to our own preferences, most of us would skip exactly the parts we most need.</li>
<li><strong>It creates trust at scale.</strong> A degree is a signal that strangers can read. When a hospital hires a doctor, nobody has time to personally verify years of knowledge. The credential does that work. Self-directed learning has no equivalent, and pretending otherwise would be dishonest.</li>
<li><strong>It gives you structure when you have none.</strong> At sixteen, most people do not have the self-knowledge to design their own curriculum. A school provides a path, a schedule, and consequences for ignoring both. That scaffolding is genuinely valuable while you are learning how to stand up.</li>
<li><strong>It surrounds you with other learners.</strong> Classmates, study groups, and people who are stuck on the same thing you are stuck on. Isolation is one of the biggest risks of self-teaching, and school solves it by default.</li>
</ul>
<p>Hold on to that list. Everything that follows is about limits, not about failure.</p>

<h2>2. Learning on a Broadcast Schedule</h2>
<p>Think of formal education as a TV channel. There is a schedule. At eight o'clock the channel plays episode four, and everyone watching gets episode four, at the same speed, whether they are ready for it or not.</p>
<p>If you are ahead, you sit through something you already know, and you learn to be bored in a room where learning happens. If you are behind, the next episode starts anyway.</p>
<p>That second case is worth sitting with, because it is where the real damage happens. Most serious subjects are cumulative. If you did not understand fractions in week three, then percentages in week seven will not make sense, and neither will ratios, and neither will most of what comes after. The channel does not wait. It keeps broadcasting, and you keep falling further behind something that never stopped moving.</p>
<p>A lot of people conclude from this experience that they are "not a maths person", or "bad at languages". Very often what actually happened is narrower and far less permanent: they missed one episode, and the schedule was not built to let them go back.</p>

<!-- AI IMAGE PLACEHOLDER -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: A vertical split panel. Left: a single linear timeline of four numbered blocks with a clock locked above it, one arrow moving strictly left to right. Right: a loose grid of the same four blocks with arrows moving freely between them in any order, including backwards. Balanced, diagrammatic. -->
<!-- When generated: save as public/images/lessons/own-teacher/formal-education-broadcast-vs-stream.png and change the src below to /images/lessons/own-teacher/formal-education-broadcast-vs-stream.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/formal-education-broadcast-vs-stream.png" alt="Split illustration comparing a fixed broadcast schedule with an on-demand grid of choices" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">Broadcast versus on demand: the same content, a different relationship to it.</figcaption>
</figure>
<h2>3. The Streaming Alternative</h2>
<p>Self-directed learning is streaming. The difference is not just comfort. It changes what is possible:</p>
<ul>
<li><strong>You pause.</strong> When something does not land, you stop and stay there until it does. Nobody is waiting on you.</li>
<li><strong>You rewatch.</strong> The part you did not understand can be read a second time, from a different author, in a different order.</li>
<li><strong>You skip.</strong> If you already know it, you move on, and you lose nothing.</li>
<li><strong>You change speed.</strong> Some weeks you go fast. Some weeks life is busy and you go slow. Neither one puts you behind.</li>
<li><strong>You choose the assignment.</strong> You do the exercise because it will teach you something, not because it is being collected on Friday. Sometimes you decide it is not worth your time today, and that is a legitimate decision rather than a failure.</li>
</ul>
<p>The path serves you, instead of you serving the path. That single reversal is most of what this course is about.</p>

<!-- AI IMAGE PLACEHOLDER -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: A large circular clock face sliced into thirty very thin equal wedges like a pie chart. A single wedge is picked out in the orange accent and separated slightly from the rest. Thirty tiny figures form a ring around the outside. Stark and quantitative. -->
<!-- When generated: save as public/images/lessons/own-teacher/formal-education-ninety-seconds.png and change the src below to /images/lessons/own-teacher/formal-education-ninety-seconds.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/formal-education-ninety-seconds.png" alt="A clock face divided into thirty thin slivers, one sliver highlighted" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">Forty-five minutes divided thirty ways: ninety seconds each.</figcaption>
</figure>
<h2>4. Why It Has to Work That Way</h2>
<p>So why does formal education not simply do this? Because of arithmetic.</p>
<p>Take one teacher with thirty students and a forty-five minute lesson. If that teacher gave every student individual attention, evenly divided, each one would get ninety seconds. Ninety seconds is not enough to diagnose why someone is stuck, let alone unstick them. So the teacher does the only sensible thing available: teaches to the middle of the room and hopes the edges keep up.</p>
<p>Now scale that from one classroom to a national curriculum serving millions of students across thousands of schools. Giving each of those learners their own pace, their own material, and their own feedback would cost more than any education system on earth can afford. There is no realistic way to deliver that much customization to the mass.</p>
<p>That is a constraint, not a flaw. Keep it in mind for the rest of this module, because almost every limitation you are about to read traces back to this same root: <strong>a system built to serve everyone cannot be built to serve you specifically.</strong></p>

<h2>5. The Same Constraint Makes It Slow</h2>
<p>A curriculum has to be researched, written, reviewed, approved by people who are accountable for it, printed or published, and then taught to the teachers who will deliver it. Only after all of that does a single student see it.</p>
<p>That pipeline takes years, and it is careful for good reason. You genuinely do not want a national education system that chases every trend, rewrites itself annually, and experiments on a generation of children. Slowness protects students from fads.</p>
<p>But the cost is real. While the process runs, the field it describes keeps moving. By the time the update arrives, it is already describing a world that has shifted. In fast-moving fields this gap is not a detail; it is the difference between what you were taught and what the work actually requires on your first day.</p>

<h2>6. Built for the Average Learner</h2>
<p>Because the system is designed for the average, it cannot match every learning style or every learning need.</p>
<p>Some people learn by reading. Some by building something and watching it break. Some by arguing the idea out loud with another person until it makes sense. A system serving millions has to choose one dominant approach, and the one it usually chooses is the cheapest to deliver: someone talks, everyone listens, everyone is tested on what was said.</p>
<p>Here is the deeper problem with designing for the average learner: the average learner does not exist. Any individual person is above average at some things, behind on others, motivated by a specific set of reasons, and carrying a particular history of what they already know. The average is a statistical convenience. It describes nobody.</p>

<h2>7. What This Actually Means for You</h2>
<p>None of this is an argument to walk away from formal education. If you are in it, finish it. If it opens doors for you, use it. The conclusion is narrower, and more useful than that:</p>
<ul>
<li><strong>Take the floor it gives you.</strong> Foundations, credentials, structure, and peers are real value, and they are hard to replicate alone.</li>
<li><strong>Do not wait for it to give you a ceiling.</strong> It was never designed to. The depth, the currency, and the specificity have to come from somewhere else.</li>
<li><strong>Stop reading its limits as your limits.</strong> If you fell behind, the schedule did not wait. That is a fact about the schedule, not a verdict on you.</li>
</ul>

<blockquote>
<p><strong>Takeaway:</strong> Formal education gives you a floor. It was never designed to give you a ceiling. The ceiling is yours to build, and the rest of this course is about how.</p>
</blockquote>
</div>

<div class="format-content" data-content="video" style="display:none;">
<h2>&#127916; Video Version</h2>
<div class="video-embed">
  <iframe title="Formal Education Can Only Take You So Far lesson video" src="https://www.youtube-nocookie.com/embed/doMiTw50Trs" width="100%" height="500" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
</div>
</div>

<div class="format-content" data-content="audio" style="display:none;">
<h2>&#127911; Audio Version</h2>
<div class="audio-embed">
  <iframe title="Formal Education Can Only Take You So Far audio episode" style="border-radius:12px" src="https://open.spotify.com/embed/episode/3PdD0VDFcbGQnqWZGFJtVf?utm_source=generator&amp;si=dbb4c22255684c97" width="100%" height="352" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>
</div>
<p><em>Prefer the Spotify app? <a href="https://open.spotify.com/episode/3PdD0VDFcbGQnqWZGFJtVf" target="_blank" rel="noopener noreferrer">Open this episode on Spotify</a>.</em></p>
</div>

<div class="format-content" data-content="slides" style="display:none;">
<h2>&#128202; Slides Version</h2>
<div class="slides-embed" style="width:100%;border-radius:8px;overflow:hidden;">
  <iframe src="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/formal-education-can-only-take-you-so-far/Beyond_the_System.pdf" width="100%" height="600" style="border:none;" title="Beyond the System slides"></iframe>
</div>
<p style="margin-top:0.75rem;font-size:0.875rem;color:#6b7280;">Cannot see the slides? <a href="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/formal-education-can-only-take-you-so-far/Beyond_the_System.pdf" target="_blank" rel="noopener noreferrer">Open PDF</a></p>
</div>

<div class="format-content" data-content="infographic" style="display:none;">
<h2>&#128444;&#65039; Infographic</h2>
<figure style="margin:0;text-align:center;">
  <img src="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/formal-education-can-only-take-you-so-far/Broadcast_vs._Streaming_Learning_Models.png" alt="Infographic comparing broadcast and streaming learning models, including their pace, paths, and trade-offs" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">The whole lesson on one page. <a href="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/formal-education-can-only-take-you-so-far/Broadcast_vs._Streaming_Learning_Models.png" target="_blank" rel="noopener noreferrer">Open full size</a></figcaption>
</figure>
</div>
`,
  quiz: {
    title: 'Lesson Check: The Limits of Formal Education',
    passPercentage: 70,
    questions: [
      {
        question: 'What is the root cause of almost every limitation this lesson describes?',
        options: {
          A: 'A system built to serve everyone cannot be built to serve you specifically',
          B: 'Schools are deliberately resistant to change',
          C: 'Most subjects are taught in the wrong order',
          D: 'Teachers are not well enough trained',
        },
        answer: 'A',
        correctExplanation: 'Correct. The broadcast schedule, the slow updates, and the average learner all trace back to the cost of serving the mass.',
        incorrectExplanation: 'The lesson is explicit that these are constraints of scale, not failures of effort or intent by the people inside the system.',
      },
      {
        question: 'In the TV channel analogy, which situation does the lesson say causes the real damage?',
        options: {
          A: 'Being ahead, and sitting through something you already know',
          B: 'Being behind, because most subjects are cumulative and the schedule does not wait',
          C: 'Watching the episodes out of order',
          D: 'Missing the final episode of the series',
        },
        answer: 'B',
        correctExplanation: 'Correct. Miss fractions in week three and percentages in week seven will not land either, and the channel keeps broadcasting.',
        incorrectExplanation: 'Being ahead costs you boredom. Being behind compounds, because the next topic is built on the one you missed.',
      },
      {
        question: 'What does the ninety seconds figure in the lesson illustrate?',
        options: {
          A: 'How long a student can concentrate before losing focus',
          B: 'How quickly a good teacher can explain a difficult idea',
          C: 'The individual attention each student would get if one teacher divided a lesson evenly between thirty of them',
          D: 'The average time spent marking one piece of homework',
        },
        answer: 'C',
        correctExplanation: 'Correct. Ninety seconds is not enough to diagnose why someone is stuck, so the teacher has to teach to the middle of the room.',
        incorrectExplanation: 'It is the arithmetic of attention: one forty-five minute lesson divided between thirty students leaves ninety seconds each.',
      },
      {
        question: 'How does the lesson treat the fact that curricula are slow to change?',
        options: {
          A: 'As irrelevant, since the fundamentals never change',
          B: 'As proof that formal education should be abandoned',
          C: 'As pure incompetence that should be fixed immediately',
          D: 'As careful for good reason, but costly, because the field keeps moving while the process runs',
        },
        answer: 'D',
        correctExplanation: 'Correct. Slowness protects students from fads. It also guarantees a gap between what is taught and what the work now requires.',
        incorrectExplanation: 'The lesson is deliberately balanced here. You do not want a system that rewrites itself annually and experiments on a generation of children.',
      },
      {
        question: 'What is the deeper problem with designing a curriculum for the average learner?',
        options: {
          A: 'The average learner does not exist',
          B: 'Average learners are rare in most classrooms',
          C: 'The average shifts every few years',
          D: 'Averages are difficult to measure accurately',
        },
        answer: 'A',
        correctExplanation: 'Correct. Any real person is ahead on some things and behind on others. The average is a statistical convenience that describes nobody.',
        incorrectExplanation: 'It is not that average learners are rare or hard to measure. It is that the average is an abstraction no individual actually matches.',
      },
      {
        question: 'Which of these does the lesson credit formal education with doing genuinely well?',
        options: {
          A: 'Staying current with fast-moving fields',
          B: 'Creating trust at scale through credentials that strangers can read',
          C: 'Serving every learning style equally',
          D: 'Matching the pace of each individual learner',
        },
        answer: 'B',
        correctExplanation: 'Correct. The lesson notes that self-directed learning has no equivalent to the credential, and says pretending otherwise would be dishonest.',
        incorrectExplanation: 'The other three are precisely the things the lesson says formal education cannot do. Its real strengths are foundations, credentials, structure, and peers.',
      },
      {
        question: 'What conclusion does the lesson actually draw for a learner currently in formal education?',
        options: {
          A: 'Treat the credential as worthless and focus only on self-study',
          B: 'Leave, because the system cannot serve you',
          C: 'Finish it and use it, but do not wait for it to give you a ceiling',
          D: 'Stay, and trust that the curriculum covers what you need',
        },
        answer: 'C',
        correctExplanation: 'Correct. Take the floor it gives you: foundations, credentials, structure, and peers. The depth and currency have to come from somewhere else.',
        incorrectExplanation: 'The argument is about limits, not worth. The lesson explicitly says that if you are in formal education, finish it.',
      },
    ],
  },
}

export default lesson
