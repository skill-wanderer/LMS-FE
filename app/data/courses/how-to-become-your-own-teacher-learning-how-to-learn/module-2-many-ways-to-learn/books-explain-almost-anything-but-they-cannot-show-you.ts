import type { Lesson } from '~/types/course'

const lesson: Lesson = {
  id: 'lesson-own-teacher-9',
  slug: 'books-explain-almost-anything-but-they-cannot-show-you',
  title: 'Books Explain Almost Anything, but They Cannot Show You',
  type: 'lesson',
  status: 'published',
  durationMinutes: 24,
  order: 10,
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
<!-- SCENE: A long, quiet library hall seen from one end. Tall shelves line both sides and recede into the distance, changing as they go, like a walk back through time: modern shelves of bound books nearest the viewer, then older wooden shelves with heavy books held by small chains, then racks of rolled scrolls, and at the far end, under a stone arch, rows of clay tablets. In the foreground, a single learner sits at a long reading table under a warm lamp, reading an open book. Calm, warm, and timeless. -->
<!-- Generated image: /images/lessons/own-teacher/books-hero.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/books-hero.png" alt="A learner reads by lamplight in a library whose shelves recede from bound books and chained volumes to scrolls and clay tablets." width="1600" height="900" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">Thousands of years of teachers, still waiting on the shelf.</figcaption>
</figure>
<p><strong>The previous lesson was about the newest way to learn. This one travels back in time to one of the oldest.</strong></p>
<p>Long before anyone could record a lecture, people were learning from teachers they would never meet, through the words those teachers wrote down. Reading has been one of the cornerstones of learning for thousands of years, and the place built around it, the library, sat at the centre of intellectual life for centuries. It is still here.</p>
<p>Reading covers a lot of ground today: books, articles, newsletters, documentation, search results, even the transcript of a video. To keep this lesson simple, it narrows all of that down to the form our ancestors would recognise: the book. Ebooks count. Audiobooks belong with listening, which has a lesson of its own in this module. Most of what follows applies to the rest of your reading as well.</p>
<p>And it starts with a question I once asked myself, and that you may have asked too. We have video now. Why do we still need books?</p>

<h2>1. Learning From People You Will Never Meet</h2>
<p>For most of human history, knowledge lived only in people. To learn something, you had to find someone who knew it, and whatever they never passed on was lost with them.</p>
<p><strong>Writing was the way around that.</strong> Once knowledge could be written down, it could outlive the person who had it and travel further than any voice could carry. For the first time, you could learn from someone you would never meet: a stranger in a distant city, or someone who had died long before you were born.</p>
<p>For a long time, that was a privilege of the few. Every copy of a book had to be written out by hand, which could take months, and books were so valuable that some libraries chained them to their shelves. Most people never learned to read at all.</p>
<p><strong>The library sat at the centre of it all.</strong> From Alexandria in the ancient world to the House of Wisdom in Baghdad, and on to the libraries of monasteries and the first universities, libraries were where knowledge was collected, copied, studied, and argued over. Scholars travelled great distances just to read what they held.</p>
<p><strong>Printing opened the doors.</strong> Movable type was invented in China, and later developed in Korea, long before Gutenberg built his printing press in fifteenth-century Europe. As printing spread, a book that had taken months to copy could be produced by the hundred, and books went from treasures to tools. Centuries later, free public libraries opened their shelves to anyone, including working people who wanted to teach themselves after a long day's work.</p>
<p>Since then, radio, television, the internet, and video have all arrived, and libraries are still open. Many now lend ebooks and audiobooks through an app on your phone. <strong>The library is not going anywhere.</strong> A library card still gives you what only the luckiest scholars of the past ever had: thousands of teachers, from every century, for little or nothing.</p>

<h2>2. We Have Video Now. Why Do We Still Need Books?</h2>
<p>There was a time when I asked myself exactly that, and it seemed to make sense. With video, you can see and you can hear. A book gives you words on a page and the occasional picture. Surely the richer format wins?</p>
<p>I was not the first to think so. In 1913, Thomas Edison told an interviewer that "books will soon be obsolete in the public schools", because pupils would be taught through the eye, with motion pictures. More than a century later, schools still use books, and libraries are still open.</p>
<p>Over the years, I found that video is not the better choice every time. Three things changed my mind.</p>

<!-- AI-GENERATED ILLUSTRATION -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: Two side-by-side panels of equal size, showing the same author. Left: a small film set, where the author stands a little stiffly under two bright lights, facing a camera on a tripod, with a boom microphone overhead and three crew figures busy around them. Right: the same author alone at a quiet desk at night under a warm lamp, writing, with a neat stack of finished pages beside them and a few crumpled drafts in a basket. The left panel feels crowded and tense, the right one calm and spacious. No text on any page or screen. -->
<!-- Generated image: /images/lessons/own-teacher/books-crew-and-desk.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/books-crew-and-desk.png" alt="Two panels: an author under studio lights facing a camera, a boom microphone and a small crew, and the same author writing alone at a quiet desk beside a stack of finished pages" width="1600" height="900" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">A video needs a crew and a good take. A book needs a desk and time.</figcaption>
</figure>
<h3>There Is a Book for Almost Everything</h3>
<p>The first is cost. A book needs an author, time, and perhaps an editor. A video course needs all of that, plus a script, a camera, lights, sound, editing, retakes, and often a whole crew. Today, almost anyone can publish a book, and a great many people have.</p>
<p>Because books are so much cheaper to make, far more of them get made, on far more subjects. The previous lesson said that video thins out the further into a subject you go, until eventually there is nothing at all. Books thin out too, but much later. When the last video course on a subject has run out, there is very often still a shelf of books, and on narrow, advanced, or unusual subjects, sometimes there are only books.</p>
<p>AI may change this. It can already turn a script into a narrated video, and it gets better every year. But at the time this lesson was produced, generating video with AI still costs far more than generating text, and the result cannot yet replace a full production crew. If that changes, treat this paragraph as one of the snapshots from the lesson on a changing world.</p>

<h3>The Page Lets the Author Say More</h3>
<p>The second is the author. Writing is far easier to get right than speaking to a camera. Trust me, I have been there.</p>
<p>In front of a camera, you get one take at a time. You have to remember the point, say it clearly, and keep your voice, your face, and your hands in order while you do it. Stumble, and you start again. And whatever does not fit the length of the video gets cut.</p>
<p>On a page, you can stop in the middle of a sentence and think for as long as you need. You can rewrite a paragraph ten times, check a fact, and come back tomorrow with fresh eyes. So the words in a book can be far more elaborate: the extra example, the exception to the rule, the reasoning behind the advice, and the story of how the author learned it the hard way.</p>
<p>That is why a good book is often years of someone's experience compressed into a few hundred pages. Module 1 named compression as one of the three things an expert gives you, and said that a well-made book is exactly that, bought secondhand.</p>
<p>The page is generous to the reader as well. A book waits for you. Most adults can read faster than anyone can comfortably speak, and you can skim what you already know, slow right down for the hard part, read one sentence five times, or flip back to an earlier chapter in a second. The lesson on formal education described teaching yourself as streaming instead of broadcast. Books were doing that for centuries before anyone pressed play.</p>

<h3>Not Everything Belongs on Video</h3>
<p>The third surprised me most: some subjects simply do not need to be seen.</p>
<p>Many subjects, especially in business, are perfectly fine in a book. Marketing and sales are good examples. Their knowledge is made of ideas: what people want, what they fear, how they decide, how to frame an offer, and how to answer an objection. There is very little to look at. A video on those topics is mostly a person talking. The picture adds little that the page does not already have, and the page lets you go faster and deeper. That is a large part of why, as I said in the opening lesson of this module, books have been one of the better ways for me to learn marketing.</p>
<p>Coding is the opposite, and books are not a great fit for it. The knowledge lives on a screen and in your fingers: what to type, where to click, what appears when it works, and what to do when it does not. A book can print the code, but it cannot show you the moment it runs, or the moment it fails. And programming tools often change faster than a book can be written and printed. That is why, in tech, the better way for me has been courses and videos, followed by making something.</p>
<p>So the real question is not whether books or videos are better. It is the question from the opening lesson of this module: better for what? Ideas travel well on a page. Movement and screens travel better on video.</p>

<h2>3. The Price of the Page</h2>
<p>Module 1 said that every way of learning buys you something at a price. Here is what a book charges, in five parts.</p>

<!-- AI-GENERATED ILLUSTRATION -->
<!-- STYLE: flat vector editorial illustration, 16:9. Palette: deep navy #1a1a2e background, warm orange #ff6b35 accent, off-white linework. Clean geometric shapes, generous negative space, NO text or lettering anywhere in the image. -->
<!-- SCENE: Two side-by-side panels of equal size, showing the same learner. Left: the learner sits holding an open book whose page shows a simple three-step drawing of a knot with small arrows between the steps, while the rope in their other hand is a hopeless tangle. Right: the same learner watches a small screen on a stand that shows two hands halfway through tying the same knot, and the rope in the learner's hands is now neatly tied. Warm and good-humoured, not mocking. No text or numbers anywhere. -->
<!-- Generated image: /images/lessons/own-teacher/books-knot.png -->
<figure style="margin:0 0 2rem;text-align:center;">
  <img src="/images/lessons/own-teacher/books-knot.png" alt="A puzzled learner works with tangled rope beside a knot diagram. In the next panel, a video shows hands tying a knot as the learner holds a neatly tied one." width="1600" height="900" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">Even with pictures, a book cannot show the moves in between.</figcaption>
</figure>
<h3>It Cannot Show You</h3>
<p>A book can describe almost anything, but it cannot show you any of it. Pictures help, and good books use them well. But a picture is a frozen moment. It can show you the knot before and the knot after, with arrows in between. It cannot show the hands moving, and the moving is the part you are trying to learn.</p>
<p>Words are slow at describing movement, sound, and touch. Try learning how a new language sounds, how to swing a golf club, or how dough should feel once it has been kneaded enough, from a page alone. You can do it, slowly, but you will spend a great deal of effort turning words back into a movement that someone could simply have shown you.</p>
<p>This is exactly where the front-row seat from the previous lesson wins, and why, for some things, video is the better way. A good reader knows when to put the book down and go and watch.</p>

<h3>It Is Hard Work</h3>
<p>Reading is not the easiest way to learn. The previous lesson warned that video lets you sit back. A book will not let you. It does not move unless you do: you supply the voice, the pace, the pictures in your head, and every bit of the attention.</p>
<p>That is part of why reading works, and it is also why it is tiring. Dense non-fiction asks for an effort that watching never does, and if you read for too long, you will end up with a headache. Trust me on that one too.</p>
<p>And even a book cannot stop your mind from wandering off. Researchers who study attention have found that during reading, the mind regularly drifts while the eyes carry on along the lines, and that readers often do not notice for a while. You reach the bottom of a page and realise you cannot remember a word of it.</p>
<p>The good news is that reading is a skill, and it gets cheaper with practice. The first book on a new subject is the hardest, because every term is new. By the fourth or fifth, you are reading faster, because you already know the vocabulary and most of the main ideas.</p>

<h3>It Feels Like You Know It</h3>
<p>This is the most dangerous cost, because it feels like the opposite of a cost.</p>
<p>Module 1 already named the way reading lies to you. You finish a chapter, every sentence made sense as you read it, and you walk away feeling that you know the material, when you have only recognised it. Recognising a page and being able to use what is on it are two very different things.</p>
<p>The most common study habits make it worse. Read a chapter a second time, and everything looks familiar, and familiar feels like known. Highlight it, and the page fills with colour, which looks like work and feels like work. But a highlight is only a decision that something matters. It is not learning it.</p>
<p>Researchers have tested this directly. In one well-known experiment, students studied a short passage. Some read it four times. Others read it once and then tried, three times, to write down everything they could remember. The rereaders were the most confident that they would remember it, and on a test a few minutes later, they did better. On a test a week later, the students who had practised recalling it remembered far more. Reviews of the most common study techniques have found much the same: rereading and highlighting come out near the bottom, and testing yourself comes out near the top.</p>
<p>That is the trap in one sentence: <strong>rereading makes a book feel familiar, and familiar is not the same as known.</strong> And a book will never check. Like a video, it cannot hear you, so judging whether you actually understood, one of the two hardest jobs from the very first lesson of this course, stays with you.</p>

<h3>It Is Frozen in Time</h3>
<p>A book takes a long time to make. Writing one can take a year or more, editing and printing take months more, and once it is printed, it never changes. Every book is a snapshot of what its author knew on the day they finished it.</p>
<p>Recall the three tiers from the lesson on a changing world: principles last decades, practices last years, and tools last months. For principles, being frozen hardly matters. A good book about how people make decisions, or how to build an argument, can stay useful for decades, and some of the most useful books ever written are centuries old. For tools, it is a real problem. A book about a specific product or version can be out of date before it even reaches the shelf.</p>
<p>It is the same split I described for marketing in the opening lesson of this module: books for the slow, human core of the subject, and newsletters and podcasts for the fast-moving surface, straight from practitioners describing what they are seeing right now.</p>

<h3>Not Every Book Is Worth Its Pages</h3>
<p>The low cost that puts a book on almost every subject has a flip side: almost anyone can publish one, and not everyone who does has something worth saying.</p>
<p>Some books are excellent. Many are one good idea stretched to fill two hundred pages, because a book has to be long enough to sell as a book. Some are written by people who have never done the work they describe. Plenty of business books tell the story of one success, written by the person who survived it, about a market and a moment that have already passed. And now that AI can produce a convincing-looking book in an afternoon, a professional cover tells you even less than it used to.</p>
<p>A bestseller sticker is no guarantee either. Choosing the materials was one of the seven jobs of a teacher from the first lesson of this course, and with books, it is a big part of the job. Section 5 shows how to do it quickly.</p>

<h2>4. When a Book Is the Better Way</h2>
<p>None of that makes reading a weak method. The question from the opening lesson of this module still applies: better for what? A book tends to be the better way when:</p>
<ul>
<li><strong>The knowledge lives in ideas, not in motion.</strong> Reasoning, arguments, frameworks, and stories about how people think and decide. Marketing, sales, and many other business subjects are like this. When there is little to see, the page loses almost nothing and gains depth.</li>
<li><strong>You want the whole map.</strong> Search results, articles, and short videos give you pieces. A good book gives you one mind's complete, ordered account of a subject: the vocabulary, the main ideas, and how they connect. Module 1 called this reading to get the map.</li>
<li><strong>The videos have run out.</strong> On narrow, advanced, or unusual subjects, there is very often still a book when there is no longer a course.</li>
<li><strong>You want what lasts.</strong> Principles change slowly, and a book that explains them well can keep teaching you for decades, sometimes in the words of someone who died centuries before you were born.</li>
</ul>
<p>It is the weaker choice when you need what a book cannot give you: a demonstration of something that moves or happens on a screen, current knowledge of a fast-changing tool, an answer to your specific question, feedback on your own work, or a skill that only comes from doing it yourself.</p>

<h2>5. How to Read So It Sticks</h2>
<p>You do not have to read more to get more out of books. You have to read differently. A handful of habits make most of the difference:</p>
<ol>
<li><strong>Choose before you commit.</strong> Before you give a book your evenings, check who wrote it and whether they actually do the work. Read the table of contents, the introduction, and one chapter from the middle. Prefer books that several practitioners recommend independently. And if a book stops teaching you, put it down. Nobody audits your reading list.</li>
<li><strong>Read with a question.</strong> Decide what you want from the book before you open it. Non-fiction is not a novel: you do not have to read every word, or read the chapters in order. Start with the chapter you need, the way Module 1 suggested starting with episode four, and go back for the earlier chapters when you find you need them.</li>
<li><strong>Close the book and recall.</strong> This is the habit that matters most. At the end of a chapter, close the book and write down what you remember, in your own words, before you look back. Then check. Whatever you could not recall is what you have not learned yet, so reread that part, and only that part.</li>
<li><strong>Talk back to the book.</strong> Write in the margins or in a notebook: your questions, your disagreements, and examples from your own life. A note in your own words is worth more than any highlight. A classic book on the subject, <em>How to Read a Book</em> by Mortimer Adler and Charles Van Doren, boils this down to four questions to ask of anything you read: What is it about as a whole? What is being said in detail, and how? Is it true, in whole or in part? And what of it?</li>
<li><strong>Read in short sessions.</strong> Stop before the headache, not after it. A few short sessions spread over a week will usually teach you more than one long one. And when you notice your eyes moving while your mind is somewhere else, that is your signal to stop, or to close the book and recall what you just read.</li>
<li><strong>Use it before the next chapter.</strong> Try one idea from what you read on something real: a message you are writing, a conversation with a customer, a problem at work. A book about sales is still theory until you sell something. And when the book cannot show you something, go and find someone, or something, that can.</li>
</ol>

<h2>6. Before the Next Lesson</h2>
<p>One small exercise. It takes about fifteen minutes, and it works best with a book you actually want to learn from.</p>
<p>Pick a non-fiction book: one you are reading now, one you started and put down, or one you have been meaning to start, and read one chapter, or about ten pages. If you have just read this lesson rather than watched it, the lesson itself counts too. Then close it, and before you look back:</p>
<ol>
<li><strong>Recall it.</strong> Write down everything you remember, in your own words, without looking.</li>
<li><strong>Check it.</strong> Open it again and compare. Mark what you missed and what you got wrong.</li>
<li><strong>Use it.</strong> Pick one idea from those pages and decide where you will try it this week.</li>
</ol>
<p>Then compare how well you felt you knew those pages as you finished them with how much you could actually write down. If there is a gap, you have just seen the familiarity trap from the inside. You have also just practised the way out of it.</p>

<blockquote>
<p><strong>Takeaway:</strong> Books are one of the oldest ways to learn, and the library is not going anywhere. A book is cheap to make, so there is one on almost every subject, and the page lets its author say far more than a camera allows. Not everything belongs on video: subjects made of ideas, like marketing and sales, read perfectly well. But a book cannot show you, it is hard work, it makes recognising feel like knowing, it is frozen the day it is printed, and not every one is worth its pages. Read to get the whole argument. Then close the book, recall what it said, and use it.</p>
</blockquote>
</div>

<div class="format-content" data-content="video" style="display:none;">
<h2>&#127916; Video Version</h2>
<p><em>The video version of this lesson is still in production. The Reading tab has the full lesson.</em></p>
<!-- TODO: replace the paragraph above with the embeds below once both videos exist.
<h3>Full Lesson Video</h3>
<div class="video-embed">
  <iframe title="Books Explain Almost Anything, but They Cannot Show You full lesson video" src="https://www.youtube-nocookie.com/embed/FULL_VIDEO_ID" width="100%" height="500" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
</div>
<p><em><a href="https://www.youtube.com/watch?v=FULL_VIDEO_ID" target="_blank" rel="noopener noreferrer">Watch the full video on YouTube</a>.</em></p>
<h3>Short Overview</h3>
<div class="video-embed">
  <iframe title="Books Explain Almost Anything, but They Cannot Show You short video" src="https://www.youtube-nocookie.com/embed/SHORT_VIDEO_ID" width="100%" height="500" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
</div>
<p><em><a href="https://www.youtube.com/shorts/SHORT_VIDEO_ID" target="_blank" rel="noopener noreferrer">Watch the short video on YouTube</a>.</em></p>
-->
</div>

<div class="format-content" data-content="audio" style="display:none;">
<h2>&#127911; Audio Version</h2>
<p><em>The audio version of this lesson is still in production. The Reading tab has the full lesson.</em></p>
<!-- TODO: replace the paragraph above with the embed below once the episode exists.
<div class="audio-embed">
  <iframe title="Books Explain Almost Anything, but They Cannot Show You audio episode" style="border-radius:12px" src="https://open.spotify.com/embed/episode/EPISODE_ID?utm_source=generator" width="100%" height="352" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>
</div>
<p><em>Prefer the Spotify app? <a href="https://open.spotify.com/episode/EPISODE_ID" target="_blank" rel="noopener noreferrer">Open this episode on Spotify</a>.</em></p>
-->
</div>

<div class="format-content" data-content="slides" style="display:none;">
<h2>&#128202; Slides Version</h2>
<p><em>The slide deck for this lesson is still in production. The Reading tab has the full lesson.</em></p>
<!-- TODO: replace the paragraph above with the embed below once the deck is in the course asset repository.
<div class="slides-embed" style="width:100%;border-radius:8px;overflow:hidden;">
  <iframe src="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/books-explain-almost-anything-but-they-cannot-show-you/SLIDES_FILE.pdf" width="100%" height="600" style="border:none;" title="DECK TITLE slide deck" loading="lazy"></iframe>
</div>
<p style="margin-top:0.75rem;font-size:0.875rem;color:#6b7280;">Cannot see the slides? <a href="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/books-explain-almost-anything-but-they-cannot-show-you/SLIDES_FILE.pdf" target="_blank" rel="noopener noreferrer">Open PDF</a></p>
-->
</div>

<div class="format-content" data-content="infographic" style="display:none;">
<h2>&#128444;&#65039; Infographic</h2>
<p><em>The one-page infographic for this lesson is still in production. The Reading tab has the full lesson, including its diagrams.</em></p>
<!-- TODO: replace the paragraph above with the figure below once the infographic is in the course asset repository, and write the alt text from the image itself.
<figure style="margin:0;text-align:center;">
  <img src="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/books-explain-almost-anything-but-they-cannot-show-you/INFOGRAPHIC_FILE.png" alt="INFOGRAPHIC ALT TEXT" style="max-width:100%;height:auto;border-radius:8px;" loading="lazy" />
  <figcaption style="margin-top:0.5rem;font-size:0.85rem;color:#6b7280;">The whole lesson on one page. <a href="https://cdn.jsdelivr.net/gh/skill-wanderer/How-to-Become-Your-Own-Teacher-Learning-How-to-Learn@main/books-explain-almost-anything-but-they-cannot-show-you/INFOGRAPHIC_FILE.png" target="_blank" rel="noopener noreferrer">Open full size</a></figcaption>
</figure>
-->
</div>
`,
  quiz: {
    title: 'Lesson Check: Reading to Learn',
    passPercentage: 70,
    questions: [
      {
        question: 'Why does the lesson say you are usually more likely to find a book on a subject than a video course?',
        options: {
          A: 'People prefer reading to watching, so authors earn far more from a book than from a video course on the same subject',
          B: 'Libraries refuse to stock video courses, so books are the only learning material most people can reach',
          C: 'Books cost far less to make than video courses, so far more of them get made',
          D: 'Books are older than video, so every subject had already been written about long before anyone could film it',
        },
        answer: 'C',
        correctExplanation: 'Correct. Because books cost so much less to make, far more of them exist, and they keep going long after the video courses on a subject have run out.',
        incorrectExplanation: 'The reason is cost. A video course needs a script, a camera, lights, sound, editing, and often a crew, so far fewer get made, especially on narrow or advanced subjects.',
      },
      {
        question: 'According to the lesson, why can the words in a book be more elaborate than the words in a video?',
        options: {
          A: 'On a page, the author can stop, think, rewrite, and check, instead of getting one take at a time in front of a camera',
          B: 'Readers are more patient than viewers, so authors are allowed to ramble on for much longer than they could in a video',
          C: 'Publishers pay authors by the word, so books always say more',
          D: 'Books are written by experts, while videos are mostly made by beginners',
        },
        answer: 'A',
        correctExplanation: 'Correct. Writing leaves room for the extra example, the exception, and the reasoning behind the advice, which is why a good book is often years of experience compressed into a few hundred pages.',
        incorrectExplanation: 'The difference is in how the words get made. In front of a camera you get one take at a time. On a page you can stop, think, rewrite, and come back tomorrow.',
      },
      {
        question: 'Why does the lesson say marketing and sales are perfectly fine in a book, while coding is not a great fit?',
        options: {
          A: 'Marketing and sales are easier than coding, so they need less explanation',
          B: 'Coding books are too expensive for most learners, while business books are cheap and easy to find in any library',
          C: 'Business subjects never change, while coding changes every year',
          D: 'Their knowledge is made of ideas with little to see, while coding lives on a screen',
        },
        answer: 'D',
        correctExplanation: 'Correct. When the knowledge is made of ideas, the page loses almost nothing. When it lives on a screen and in your fingers, a book can only describe what a video can show.',
        incorrectExplanation: 'It is about where the knowledge lives. Ideas about what people want and how they decide travel well on a page. What to type, where to click, and what happens next travel better on video.',
      },
      {
        question: 'What does the lesson mean when it says a book cannot show you?',
        options: {
          A: 'Most books have no pictures, so they are no help with anything visual',
          B: 'Even with pictures, a page cannot show the movement between the steps, which is often the part you need',
          C: 'Books only become useful after you have watched someone do the thing on video, because a picture on its own is never enough',
          D: 'Reading about a skill gets in the way of learning it, so books about skills are best avoided',
        },
        answer: 'B',
        correctExplanation: 'Correct. Words are slow at describing movement, sound, and touch. That is why, for some things, video is the better way, and why a good reader knows when to put the book down and go and watch.',
        incorrectExplanation: 'Pictures help, but a picture is a frozen moment. It can show the knot before and after, never the hands moving, and the moving is the part you are trying to learn.',
      },
      {
        question: 'Why does the lesson call reading harder work than watching?',
        options: {
          A: 'Books use far more difficult words than videos do',
          B: 'Books are longer than videos, so finishing one simply takes more time',
          C: 'A book does not move unless you do: you supply the pace, the voice, and all of the attention',
          D: 'You cannot take a break in the middle of a chapter without losing your place and having to start the chapter again',
        },
        answer: 'C',
        correctExplanation: 'Correct. That effort is part of why reading works, and also why it is tiring. Reading is a skill, though, and it gets easier with practice.',
        incorrectExplanation: 'The difference is that a video moves on its own and a book does not. Everything that happens while you read, you have to supply yourself.',
      },
      {
        question: 'In the experiment described in the lesson, how did students who reread a passage four times do on a test a week later?',
        options: {
          A: 'They remembered far less than the students who practised recalling it, despite feeling the most confident',
          B: 'They remembered far more than everyone else, because reading something again and again is what makes it stick in memory',
          C: 'They remembered exactly as much as the students who had practised recalling it',
          D: 'They had forgotten the passage completely, which shows that reading is useless for learning',
        },
        answer: 'A',
        correctExplanation: 'Correct. Rereading made the passage feel familiar, and familiar felt like known. Practising recall is what made it last.',
        incorrectExplanation: 'The rereaders were the most confident, and they did better on a test a few minutes later. A week later, the students who had practised recalling the passage remembered far more.',
      },
      {
        question: 'Why does the lesson say being frozen in time matters more for some books than for others?',
        options: {
          A: 'Older books use old-fashioned language that is harder to follow, so a newer book on the same subject is always the better choice',
          B: 'Printed books fall apart after a few years, so only ebooks stay useful for long',
          C: 'A book stops being useful once its author has died, because nobody is left to update it',
          D: 'A printed book never changes, which hardly matters for principles but can leave a book about a tool out of date',
        },
        answer: 'D',
        correctExplanation: 'Correct. A book is a snapshot of what its author knew when they finished it. That hardly matters for principles, and it matters a great deal for tools.',
        incorrectExplanation: 'Recall the three tiers: principles last decades, practices last years, and tools last months. A printed book never changes, so it ages at the speed of its subject.',
      },
      {
        question: 'Which habit does the lesson say matters most?',
        options: {
          A: 'Highlighting the most important sentences in each chapter so that you can find them again later',
          B: 'Closing the book at the end of a chapter and writing down what you remember before you look back',
          C: 'Reading every chapter at least twice before allowing yourself to move on to the next one',
          D: 'Finishing every book you start, so that you never miss an important idea hidden in the later chapters',
        },
        answer: 'B',
        correctExplanation: 'Correct. Recalling shows you exactly what you have not learned yet, so you can reread that part, and only that part.',
        incorrectExplanation: 'Highlighting and rereading make a page feel familiar rather than known, and nobody audits your reading list. The habit that matters most is closing the book and recalling what it said.',
      },
    ],
  },
}

export default lesson
