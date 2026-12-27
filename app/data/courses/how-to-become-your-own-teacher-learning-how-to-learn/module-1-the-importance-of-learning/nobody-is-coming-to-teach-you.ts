import type { Lesson } from '~/types/course'

const lesson: Lesson = {
  id: 'lesson-own-teacher-3',
  slug: 'nobody-is-coming-to-teach-you',
  title: 'Nobody Is Coming to Teach You (And That Is Fine)',
  type: 'lesson',
  status: 'published',
  durationMinutes: 22,
  order: 4,
  hideCompletion: false,
  createdAt: '2026-09-22',
  updatedAt: '2026-12-27',
  interactive: 'ask-well',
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
<!-- SCENE: A small figure stands at the boundary where a neatly charted, gridded area ends and blank uncharted space begins. Behind them the charted ground is busy with paths and markers; ahead it is empty. They are stepping forward into the blank. -->
<!-- When generated: save as public/images/lessons/own-teacher/nobody-coming-hero.png and change the src below to /images/lessons/own-teacher/nobody-coming-hero.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/nobody-coming-hero.png" alt="A figure at the edge of an unmarked map, setting out with no guide" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">Past a certain point, there is nobody left to ask.</figcaption>
</figure>
<p><strong>The fastest way to learn something is usually to have an expert sitting next to you.</strong> A tutor who answers your exact question. A mentor who tells you which mistake you are one step away from making. That works, and it is not a myth. Any course that pretends otherwise is being dishonest to make itself sound more necessary.</p>
<p>So this lesson starts by taking the expert seriously, then explains why you cannot rely on having one, and then, most importantly, what you can build instead.</p>

<h2>1. A Quick Recall of the Line</h2>
<p>The opening lesson of this module drew the line, and this lesson sits directly on top of it, so it is worth restating in a paragraph.</p>
<p><strong>Hiring an expert means paying for someone's time so that they take part of the teacher's job back off you.</strong> A tutor by the hour, a paid coach, a mentor on a retainer, a schoolteacher, a university professor. You buy their hours, through fees or tuition or taxes, and a share of the responsibility for your progress goes with them. Everywhere else you are still your own teacher, including on the courses you pay for and including when generous people help you for free, because in those cases the job never left your hands.</p>
<p>One consequence of that is worth pausing on, because it ties this lesson to the two before it. <strong>Formal education is the hired-expert model,</strong> delivered to millions of people at once. That is precisely why it carries the limits described in the lesson on formal education: the teacher is accountable for the class, not for you, and no single person can hold thirty individual accountabilities at the same time. The expert is real. Their attention is simply divided by the number of students in the room.</p>

<!-- AI IMAGE PLACEHOLDER -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: Three equal panels side by side. First: a tall stack of twenty books funnelling down into three. Second: a line veering off course being nudged back by a small hand while the deviation is still tiny. Third: an overgrown branching shrub with most branches cleanly cut away, leaving one clear path upward. -->
<!-- When generated: save as public/images/lessons/own-teacher/nobody-coming-what-expert-sells.png and change the src below to /images/lessons/own-teacher/nobody-coming-what-expert-sells.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/nobody-coming-what-expert-sells.png" alt="Three panels showing compression, correction, and pruning as visual operations" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">What you actually buy from an expert: compression, correction, pruning.</figcaption>
</figure>
<h2>2. What an Expert Actually Gives You</h2>
<p>It is worth being precise about this, because once you know what an expert provides, you can start sourcing those things another way. There are three:</p>
<ul>
<li><strong>Compression.</strong> An expert has already read the twenty things you would have to read, and can tell you which three actually matter. They save you time you would not even know you were wasting.</li>
<li><strong>Correction.</strong> They see your mistake while it is small. Left alone, you would build on top of that mistake for six months before discovering it, at which point fixing it is expensive.</li>
<li><strong>Pruning.</strong> They tell you what to ignore. Beginners drown in options, and most of the cost of learning alone is spent on paths that a knowledgeable person would have waved you away from in one sentence.</li>
</ul>
<p>Notice that none of these is "knowing the material". The material is in books, documentation, and videos, most of it free. What you are actually buying from an expert is judgement about the material.</p>
<p>Which leads to a piece of advice this course is not going to dress up: <strong>if you have the money, hire the expert.</strong> Pay for the tutor. Book the session. Buy an hour of a real person's attention when you are stuck, and bring your actual work to it. It will save you time, and time is the one resource in this entire subject that you cannot manufacture more of.</p>
<p>There is nothing more admirable about working something out alone over a year when a mentor could have told you in an afternoon. That is not virtue, it is just a more expensive way to pay, in the currency that actually matters. If you can shorten the path, shorten it.</p>

<h2>3. Why You Cannot Count on Having One</h2>
<p>Paid expert time is expensive and there is not very much of it. A good tutor costs real money per hour, and learning a field takes hundreds of hours. Multiply those two numbers and you get a figure most people cannot justify, even when they can technically afford it. For most people, most of the time, the paid expert is simply not on the table.</p>
<p>It is worth being blunt about what decides this, because the previous section's advice quietly assumed something. Access to experts tracks money.</p>
<p>Notice how unevenly that falls. Material is cheap now and getting cheaper: courses, documentation, books, and video are within reach of almost anyone with a connection, and much of it is free. Paid professional attention has not become cheaper at all, because it is somebody's hour and there are only so many of those.</p>
<p>So if you can pay for hours of a professional's attention, or you grew up around people who already do the thing you want to do, your path is shorter, and you did not earn that head start. For a great many people, and especially for anyone who is not wealthy, self-learning is not one option among several. It is the only door that is actually open.</p>
<p>That is the real reason this matters: not because teaching yourself is philosophically superior, but because for most of the world it is the only route available, and it therefore needs to be good enough to work.</p>
<p>And there is a second limit, one that catches even the people who can afford it. Every serious learner eventually reaches the edge: the question nobody has answered yet, the problem where you are the most qualified person in the room, the situation specific enough that no general advice applies. At that edge there is nobody left to ask, at any price.</p>
<p>Teachers and professors run out on a schedule, which is the most predictable version of this. You have them for a fixed number of years, and then you graduate and the arrangement simply ends, typically four decades before your need to learn new things does.</p>
<p>So the paid expert is not a permanent solution for anyone. It is an accelerator at the start, and it runs out.</p>
<p>All of which sounds bleak, and it would be, except that the most valuable thing an expert offers turns out not to be for sale in the first place. Plenty of people give it away.</p>

<!-- AI IMAGE PLACEHOLDER -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: Two speech bubbles rising toward a distant figure. The left bubble is large, empty and vague, drifting away unanswered. The right bubble is smaller and densely structured with neat diagram marks inside, and it connects to the figure with a clear returning reply arrow. -->
<!-- When generated: save as public/images/lessons/own-teacher/nobody-coming-asking-well.png and change the src below to /images/lessons/own-teacher/nobody-coming-asking-well.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/nobody-coming-asking-well.png" alt="Two message shapes, one vague and ignored, one detailed and answered" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">Asking well is a skill, and it is the difference between silence and an answer.</figcaption>
</figure>
<h2>4. You Can Often Get It for Free, If You Know How to Ask</h2>
<p>Here is what the title of this lesson can make you miss, and it is one of the best things about learning in the open.</p>
<p>There are a lot of generous people out there. Experienced practitioners answer questions in communities and forums for nothing. People reply to a well-written message from a stranger. Someone senior will look at your work and tell you what is wrong with it, not because they are being paid, but because somebody once did the same for them, or simply because they like the subject and enjoy talking about it with anyone who is genuinely interested.</p>
<p>This is not rare. Free help from experienced people is one of the most underused resources available to a self-learner, and the reason it stays underused is simple: most people never ask, or they ask badly.</p>
<p>Asking well is a skill, and like any skill it can be learned:</p>
<ul>
<li><strong>Do the work first.</strong> Show what you already tried and where it broke. The difference in response rate between "how do I do this?" and "I tried this, expected that, got something else, and here is what I have already ruled out" is enormous.</li>
<li><strong>Ask something specific.</strong> A narrow question can be answered in two minutes. "Will you be my mentor?" asks for an open-ended commitment of unknown size, and most people decline out of caution, even when they would happily have answered your next five questions.</li>
<li><strong>Respect their time.</strong> Be brief. Say why you are asking them in particular. Make it obvious that no is a perfectly fine answer, and mean it.</li>
<li><strong>Be worth helping.</strong> Act on what you are given and come back with the result. People help those who use their advice, and nothing turns a single answer into an ongoing relationship more reliably than showing someone their two minutes were not wasted.</li>
<li><strong>Be findable.</strong> Write about what you are learning, publish your work, take part in the places where practitioners gather. Luck can only find people who can be found.</li>
</ul>
<p>There is real luck in this. Sometimes you meet exactly the right person at exactly the right moment, and no technique manufactures that. But you can put yourself in the path of that luck far more often than most people ever do, and asking well is most of how.</p>
<p>Note what this does not change. Free help is still self-learning. Nobody owes you their hours, nobody is tracking whether you improved, and nobody will chase you if you stop. You are still the one steering. You are simply steering with much better information, and you got it for the price of a good question.</p>

<h2>5. How This Went for Me</h2>
<p>I have been teaching myself tech since 2017. I do not hold a bachelor's degree in the field. I eventually reached a senior position, and the reason was not talent and it was not luck. It was that I could learn things faster than my situation could break them.</p>
<p>One detail matters more than the rest, because it is this entire lesson compressed into a single fact: <strong>in all that time, I have never paid for a coach or a mentor.</strong> Not once.</p>
<p>That does not mean I did it alone. I have had a great deal of help from mentors over the years, all of it freely given, and I am genuinely grateful for it. People spent time they did not owe me answering questions, looking at my work, and telling me when I was heading in the wrong direction. That help mattered, and I am not going to pretend otherwise to make the story sound more heroic.</p>
<p>But none of it was purchased. So when I say this is possible, I am not describing a theory. You <strong>can</strong> learn entirely on your own, without ever paying anyone for their expertise, and still get where you wanted to go.</p>
<p>None of that contradicts the advice a few sections ago. If you can pay to shorten the path, pay. I simply never could, and it turned out not to be the barrier I had feared it was.</p>
<p>I do want to be honest about the price I paid instead, because a story that shows only the finish line does not teach anybody anything.</p>
<p>It took years, and a lot of those years were spent inefficiently. I started on the wrong topic more than once, picking something advanced because it looked impressive, then discovering I was missing three things underneath it. I tried to run before I could crawl, and every time I did I paid for it twice: once going forward without the foundation, and once going back to learn what I had skipped.</p>
<p>I also did not just read. I tried almost everything I could think of: courses, documentation, asking a mentor whenever I could find one, experimenting, and deliberately breaking things to see what would happen. Some of what I learned from turned out to be wrong, and I could not tell it was wrong until much later, because I did not yet know enough to judge what I was being told. I built things badly and then rebuilt them, and the rebuilding is where most of the actual learning happened.</p>
<p>It cost evenings and weekends. And there were long stretches where I had no idea whether any of it was working, which is the part nobody warns you about.</p>
<p>What I want you to take from that is not "you can do it too" as a slogan. It is the shape of the trade.</p>

<h2>6. The Three Real Costs of Teaching Yourself</h2>
<p>Self-teaching is usually far cheaper in money, even when you buy courses and books, and more expensive in three other currencies. Know them in advance so they do not surprise you:</p>
<ul>
<li><strong>Wrong turns.</strong> Without someone pruning your options, you will spend time on things that lead nowhere. This is unavoidable and you should budget for it rather than treat each one as a failure.</li>
<li><strong>No feedback signal.</strong> In school, a grade tells you where you stand. Alone, nothing does. You can feel like you are progressing while standing still, and you can feel lost at the exact moment you are learning fastest. Both are common.</li>
<li><strong>The confidence problem.</strong> You do not know what you do not know. That is not a clever phrase, it is the central practical difficulty of learning without a teacher, and most of the method in this course exists to work around it.</li>
</ul>

<h2>7. Building Your Own Substitutes</h2>
<p>Here is the useful part. Each thing an expert provides can be sourced another way, at lower cost and more effort.</p>
<ul>
<li><strong>Instead of compression:</strong> a well-made course or book is exactly this, bought secondhand. Someone already did the filtering and left you the result. Prefer material written by people who actually do the work, and treat agreement between several independent sources as the filtering an expert would have done for you.</li>
<li><strong>Instead of correction:</strong> build something real and let reality correct you. Reality is a slower teacher than a mentor, but it is free, it is always available, and it never flatters you. A thing that does not work is unambiguous feedback.</li>
<li><strong>Instead of pruning:</strong> find the communities where practitioners argue with each other. You are not there for answers. You are there to learn which questions are considered worth arguing about, which is exactly the judgement you lack.</li>
<li><strong>For the confidence problem:</strong> explain what you have learned to someone else, or write it down as if you were teaching it. The gaps show up immediately and they are impossible to talk your way past.</li>
</ul>
<p>None of these is as good as an expert at your elbow. Together they are good enough, and they are available to you today, at no cost beyond your attention.</p>

<h2>8. What You Gain That a Taught Student Does Not</h2>
<p>So far this has read like a list of disadvantages you have to work around. There are two things you get in exchange, and they are worth more than they sound.</p>
<p><strong>You develop judgement.</strong> When someone hands you a curriculum, you are told what matters and in what order, and you never have to decide. Teaching yourself, you make that call constantly: what to learn next, which source to trust, when something is good enough to move on from, when to abandon a path. You will get many of those calls wrong at first. But choosing badly and living with the result is the only way judgement is ever built, and it is the exact thing you were buying from the expert in the first place. Nobody can hand it to you. You can only accumulate it.</p>
<p><strong>You learn humility, because you cannot avoid it.</strong> A student who passes a course finishes with a clean feeling of completion: the syllabus is done, the box is ticked. Teach yourself for a while and that feeling becomes unavailable to you. You see how much there is that you have not touched. You watch things you were confident about turn out to be wrong. You find out that the amount you will have to re-learn is larger than the amount you learned the first time.</p>
<p>That is uncomfortable for a few years, and then it turns into an advantage. People who know how much they do not know ask better questions, check before they assert, and change their minds without it costing them anything. They are also much harder to mislead, because they are not defending a picture of themselves as someone who already knows.</p>

<h2>9. The Shape of the Trade</h2>
<p>Almost everything a formal path offers is available to you for a far more reasonable fee, if you know how to learn and you stay honest with yourself about what you actually understand.</p>
<p>You are not getting it for free. You are paying with effort and with method instead of with money. That is a genuinely better deal for most people, but it is a deal, not a shortcut, and anyone describing it as a shortcut has not done it.</p>

<h2>10. Why This Is the Sustainable Option</h2>
<p>There is a last argument, and it is the one that matters most over a lifetime.</p>
<p>You will need to learn new things for the next thirty or forty years. Not once, not for one qualification, but continuously, as the previous lesson described. No budget covers thirty years of experts. No employer funds it indefinitely. No institution stays relevant that long.</p>
<p>The expert is a resource you might have. Your own ability to teach yourself is a resource you always have, and it is the only one that scales across an entire working life.</p>

<blockquote>
<p><strong>Takeaway:</strong> Nobody is obliged to teach you, and that is survivable. Everything a paid expert provides can be rebuilt from cheaper parts, and a surprising amount of it people will hand you for nothing if you ask well. What makes self-teaching valuable is not that it is free. It is that it never runs out.</p>
</blockquote>
</div>

<div class="format-content" data-content="video" style="display:none;">
<h2>&#127916; Video Version</h2>
<div class="video-embed">
  <iframe title="Nobody Is Coming to Teach You (And That Is Fine) lesson video" src="https://www.youtube-nocookie.com/embed/1zTX4Cbp9R8" width="100%" height="500" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
</div>
</div>

<div class="format-content" data-content="audio" style="display:none;">
<h2>&#127911; Audio Version</h2>
<div class="audio-embed">
  <iframe title="Nobody Is Coming to Teach You (And That Is Fine) audio episode" style="border-radius:12px" src="https://open.spotify.com/embed/episode/6vyu27AtF4gjwqYjmGcmvg?utm_source=generator&amp;si=f0adca0c84074897" width="100%" height="352" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>
</div>
<p><em>Prefer the Spotify app? <a href="https://open.spotify.com/episode/6vyu27AtF4gjwqYjmGcmvg" target="_blank" rel="noopener noreferrer">Open this episode on Spotify</a>.</em></p>
</div>

<div class="format-content" data-content="slides" style="display:none;">
<h2>&#128202; Slides Version</h2>
<div class="slides-embed" style="width:100%;border-radius:8px;overflow:hidden;">
  <iframe src="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/nobody-is-coming-to-teach-you/The_Self-Taught_Engine.pdf" width="100%" height="600" style="border:none;" title="The Self-Taught Engine slides"></iframe>
</div>
<p style="margin-top:0.75rem;font-size:0.875rem;color:#6b7280;">Cannot see the slides? <a href="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/nobody-is-coming-to-teach-you/The_Self-Taught_Engine.pdf" target="_blank" rel="noopener noreferrer">Open PDF</a></p>
</div>

<div class="format-content" data-content="infographic" style="display:none;">
<h2>&#128444;&#65039; Infographic</h2>
<figure style="margin:0;text-align:center;">
  <img src="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/nobody-is-coming-to-teach-you/Mastering_Self-Directed_Learning.png" alt="Infographic titled Become Your Own Teacher: Mastering Self-Directed Learning. It shows the three things an expert provides (compression, correction and pruning) with a do-it-yourself substitute for each, a reminder to budget for wrong turns, missing feedback and blind spots, and two rules for asking for free mentorship: do the work first and be specific, then respect their time and follow up." style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">The whole lesson on one page. <a href="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/nobody-is-coming-to-teach-you/Mastering_Self-Directed_Learning.png" target="_blank" rel="noopener noreferrer">Open full size</a></figcaption>
</figure>
</div>
`,
  quiz: {
    title: 'Lesson Check: Experts, Free Help, and Doing It Yourself',
    passPercentage: 70,
    questions: [
      {
        question: 'What does the lesson say you are actually buying when you hire an expert?',
        options: {
          A: 'Judgement about the material: compression, correction, and pruning',
          B: 'A credential that proves you studied',
          C: 'Access to resources that are not publicly available',
          D: 'Knowledge of the material, which is otherwise hard to find',
        },
        answer: 'A',
        correctExplanation: 'Correct. The material itself is in books, documentation, and videos, most of it free. What is scarce is judgement about it.',
        incorrectExplanation: 'None of the three things an expert provides is "knowing the material". It is knowing which parts matter, where you went wrong, and what to ignore.',
      },
      {
        question: 'What is the lesson’s advice if you can afford to hire an expert?',
        options: {
          A: 'Avoid it, because working things out alone builds more character',
          B: 'Hire them, because it saves time and time cannot be manufactured',
          C: 'Hire one only after you have exhausted every free option',
          D: 'It makes no real difference either way',
        },
        answer: 'B',
        correctExplanation: 'Correct. The lesson says there is nothing admirable about spending a year on what a mentor could have told you in an afternoon.',
        incorrectExplanation: 'The course does not dress this up. If you can shorten the path, shorten it. Struggling alone is not virtue, it is a more expensive way to pay.',
      },
      {
        question: 'Has the author of this course ever paid for a coach or mentor?',
        options: {
          A: 'Yes, regularly, which is how the senior role was reached',
          B: 'Yes, early on, then stopped',
          C: 'No, never, though a great deal of free help was received from mentors along the way',
          D: 'No, and no help of any kind was ever accepted',
        },
        answer: 'C',
        correctExplanation: 'Correct. The point of the story is that learning this way without paying anyone for expertise is possible, not that it was done in isolation.',
        incorrectExplanation: 'Never paid, but far from alone. People gave time they did not owe, and the lesson is explicit about being grateful for it.',
      },
      {
        question: 'Why is free help from a mentor still counted as teaching yourself?',
        options: {
          A: 'Because it does not happen often enough to matter',
          B: 'Because mentors are not technically experts',
          C: 'Because free advice is usually lower quality',
          D: 'Because you found them, framed the question, and decided what to do with the answer, so the job never left your hands',
        },
        answer: 'D',
        correctExplanation: 'Correct. What transfers the job is paying someone to direct you, not receiving help.',
        incorrectExplanation: 'Free help is frequently excellent. It stays self-teaching because the accountability for your progress never moved.',
      },
      {
        question: 'According to the lesson, which request is most likely to get you free help?',
        options: {
          A: '"I tried this, expected that, got something else, and here is what I have ruled out."',
          B: '"Can you review everything I have built so far?"',
          C: '"Will you be my mentor?"',
          D: '"How do I do this?"',
        },
        answer: 'A',
        correctExplanation: 'Correct. Doing the work first and asking something specific turns a vague request into a question answerable in two minutes.',
        incorrectExplanation: 'Open-ended requests ask for a commitment of unknown size, and most people decline out of caution even when they would have answered five specific questions.',
      },
      {
        question: 'Why does the lesson say the paid expert "runs out" even for people who can afford one?',
        options: {
          A: 'Experts eventually raise their prices beyond reach',
          B: 'Every serious learner reaches an edge where no general advice applies and nobody has the answer yet',
          C: 'Experts lose patience with long-term students',
          D: 'Regulations limit how long you can work with one mentor',
        },
        answer: 'B',
        correctExplanation: 'Correct. And teachers and professors run out on a schedule: you graduate, and the arrangement ends decades before your need to learn does.',
        incorrectExplanation: 'It is not a question of price or patience. At the frontier of your own problem, there is nobody left to ask at any price.',
      },
      {
        question: 'Which two things does the lesson say you gain that a taught student rarely does?',
        options: {
          A: 'Speed and certainty',
          B: 'Credentials and professional contacts',
          C: 'Judgement, from making the calls yourself, and humility, from seeing how much is left',
          D: 'Confidence and a sense of completion',
        },
        answer: 'C',
        correctExplanation: 'Correct. A student who passes a course gets a clean feeling of completion. Teaching yourself, that feeling becomes unavailable, which turns into an advantage.',
        incorrectExplanation: 'The lesson argues almost the opposite of confidence and completion. You see how much you have not touched, and that makes you harder to mislead.',
      },
      {
        question: 'What is the suggested substitute for the correction an expert would give you?',
        options: {
          A: 'Comparing your notes against a summary',
          B: 'Waiting until you can afford a tutor',
          C: 'Re-reading the material until you are sure',
          D: 'Building something real and letting reality correct you',
        },
        answer: 'D',
        correctExplanation: 'Correct. Reality is slower than a mentor, but it is free, always available, and it never flatters you.',
        incorrectExplanation: 'Re-reading cannot tell you that you misunderstood something. A thing that does not work is unambiguous feedback.',
      },
    ],
  },
}

export default lesson
