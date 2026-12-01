# Video Puts You in the Front Row, but It Cannot Hear You: image generation

Generated on 2026-12-01 using the `image-generator` subagent (with `front-row-hero-square.png` reframed to 1:1 from `front-row-hero` with Sharp after hitting image-generation quota on the final square edit). The three landscape illustrations are connected to the lesson's Reading tab. The square hero is a separate cover asset for cards and social sharing.

All final assets are PNGs in `public/images/lessons/own-teacher/`. Landscape images are 1600×900; the square cover is 1024×1024. Generated originals were resized with Sharp, preserving the complete composition, and saved as optimized indexed PNGs. Existing lesson alt text and captions match the generated scenes.

## Prompts

For each image, the final prompt is the shared style below, followed immediately by that image's composition and scene. Reference images (`no-best-way-hero.png` and `no-best-way-three-fields.png`) were supplied to match the series palette, texture, and recurring learner character.

### Shared style

```text
Use case: illustration-story.
Asset type: a finished educational course illustration for the lesson 'Video Puts You in the Front Row, but It Cannot Hear You'.
Style/medium: flat vector editorial illustration with crisp clean geometric shapes and restrained off-white linework, matching an existing course series. Deep navy #1a1a2e background, warm orange #ff6b35 accents, warm off-white #f5f0dc shapes and linework. Use solid colors and very subtle paper grain. No photorealism, no 3D, no glossy gradients. Quiet, balanced, practical, optimistic mood. Generous negative space and clear silhouettes that remain understandable on a mobile screen.
Constraints: NO text, lettering, words, numbers, labels, logos, signatures or watermarks anywhere. No logos or recognisable interfaces of real video platforms, no view counts, no like or subscribe buttons.
```

### front-row-hero.png

```text
Composition/framing: wide landscape 16:9 illustration, ideally 1600x900. One unified scene with comfortable margins.
Scene: A tiered lecture hall seen from slightly above and behind the back rows. Every seat is empty except ONE in the front row, where a single simple off-white human figure with an orange top sits with one hand raised. The whole front wall of the hall is ONE large screen with a thin progress bar along its bottom edge. Inside the screen, a simple lecturer figure stands beside a blank board, mid-gesture, looking straight out towards the hall. The flat glass surface of the screen visibly separates the lecturer from the learner, like a window that only works one way. The lecturer does not react to the raised hand. Calm, quiet, slightly wistful. No other people.
```

### front-row-over-the-shoulder.png

```text
Composition/framing: wide landscape 16:9 illustration, ideally 1600x900, divided into TWO evenly sized side-by-side panels with a subtle off-white separator and equal visual weight.
Scene: The SAME simple learner appears in both panels, with identical short dark hair, warm off-white face, and orange top. LEFT: the back of a large lecture hall, where the learner sits in the last row, small and far away from a tiny projected screen at the front, with rows of empty seats in between. RIGHT: the same learner at a desk at home, leaning towards a laptop whose screen is filled by an expert's own desktop: plain geometric windows, a cursor mid-click, and a small circle in one corner showing the expert's face. The left panel feels distant and the right panel feels close and detailed. Every screen and window is blank apart from simple shapes and the cursor. No written labels or letter-like decoration.
```

### front-row-darts.png

```text
Composition/framing: wide landscape 16:9 illustration, ideally 1600x900, divided into TWO evenly sized side-by-side panels with a subtle off-white separator and equal visual weight.
Scene: The SAME simple learner appears in both panels, with identical short dark hair, warm off-white face, and orange top. LEFT: the learner leans back comfortably on a sofa, watching a screen on which a dart has just landed in the exact centre of a dartboard, with a small circular replay arrow symbol beside the screen. RIGHT: the same learner stands in front of a real dartboard, holding one last dart, with the other darts stuck far from the centre and one lying on the floor. Warm and good-humoured, not mocking. The dartboards have no numbers.
```

### front-row-hero-square.png

```text
Composition/framing: a SQUARE 1:1 illustration, exactly 1024x1024, for this lesson's social sharing and thumbnail cover. Compose specifically for a square, with generous safe margins around every object.
Scene: A tiered lecture hall seen from slightly behind the back rows. Every seat is empty except ONE in the front row, where a single simple off-white human figure with an orange top sits with one hand raised. The front wall of the hall is ONE large screen with a thin progress bar along its bottom edge. Inside the screen, a simple lecturer figure stands beside a blank board, mid-gesture, looking straight out. The flat glass surface of the screen separates the lecturer from the learner, like a window that only works one way. The learner, the raised hand, and the whole screen are fully visible inside the square, not cropped. Calm and quiet. No other people.
```
