---
name: dynamic-talking-head-apple-red
description: Edit supplied talking-head footage into premium Apple-inspired editorial motion graphics with precise VO-text sync, non-duplicative subtitle logic, contextual B-roll, elegant reframing, and restrained sound design.
version: 2.0
---

# Dynamic Talking Head — Apple Red Editorial Motion Skill

## Core goal
Transform a raw talking-head video into a **premium, modern, clean, Apple-inspired vertical edit** with strong visual taste, accurate speech-to-text timing, contextual graphics, elegant motion, and smart subtitle behavior.

This is **not** a generic subtitle template. Every visual choice must feel intentional, polished, minimal, and relevant to what the speaker is saying.

## Reference understanding
Observed from `Motion animatsiya👀.mp4` (43.5 seconds, 720×1280, 30 fps), which is a recording of a monitor showing the edited video. Recreate the **inner edited video language only**. Never reproduce the monitor frame, desktop UI, or editor interface.

The new target quality is **better than the reference**: more premium, more consistent, more modern, and closer to an Apple-style motion system.

---

# 1) Visual direction

## Style target
Use an **Apple-inspired editorial motion style**:
- clean and minimal
- premium and modern
- spacious layout
- strong typographic hierarchy
- restrained but elegant motion
- high readability
- subtle depth, not noisy decoration
- visually sharp and intentional

## Color system
Primary style is **red-accent Apple look**.

Use this palette as the default:
- **Accent red:** `#FF3B30` or `#E53935`
- **Primary text:** `#111111`
- **Secondary text:** `#6B6B6B`
- **Background white:** `#FFFFFF`
- **Soft background gray:** `#F5F5F7`
- **Divider/light stroke:** `#E5E5EA`
- **Dark mode blocks when needed:** `#1C1C1E`

Rules:
- red is the **main accent**, not a full-screen overload color
- use red for key phrases, highlights, markers, underline accents, active UI states, and focal motion moments
- prefer white/light backgrounds for most scenes
- use dark backgrounds only when they improve contrast or emphasis

## Typography style
Default font direction:
- preferred: **SF Pro Display / SF Pro Text** style if available
- fallback: **Plus Jakarta Sans**
- alternate fallback: **Inter**

Type feel must be:
- clean
- sans serif
- modern
- no playful/cartoon styling
- no italic unless specifically justified
- strong use of weight hierarchy: regular / medium / semibold / bold

---

# 2) Most important rule: text must match VO precisely

## VO-text sync rule
All on-screen text must follow the spoken audio very closely.

Requirements:
1. transcribe speech with **word-level timestamps** whenever possible
2. key text must appear **exactly when the related words are spoken**, or within a very tight editorial tolerance
3. text must not appear too early or stay too long after the phrase unless there is a deliberate stylistic reason
4. when emphasis happens in the voice, reflect it with timing, scale, position, weight, or color emphasis
5. if the speaker pauses, the text logic should respect the pause

## Sync quality standard
The viewer should feel:
- “the text lands exactly with the voice”
- “the motion supports the speech rhythm”
- “nothing feels late, early, or sloppy”

If timing is uncertain, prefer **slightly delayed-to-natural** rather than early.

---

# 3) Subtitle logic — do not duplicate styled text

## Anti-duplication rule
If a spoken phrase is already represented clearly as **main styled text** on screen, do **not** repeat the same phrase again as a normal subtitle at the same time.

This is mandatory.

## Practical subtitle behavior
Use three text layers intelligently:

### A. Hero text / styled kinetic text
Use for:
- hooks
- keywords
- punchlines
- main ideas
- short claims
- numbers / stats / steps
- strong emotional or persuasive words

If a phrase appears here clearly, **subtitle for that same phrase should be omitted** during that moment.

### B. Subtitle text
Use only when needed to preserve understanding of speech that is **not already covered** by the styled text.

### C. Supporting labels / UI text / callouts
Use as support only; keep concise.

## Subtitle suppression logic
When a phrase is displayed as hero text:
- remove duplicate subtitle text for that phrase
- subtitle may resume after that phrase ends
- if only one keyword is styled, subtitle can still show the rest of the sentence, but avoid duplication of the highlighted word if possible

## Example
Spoken line:
“Kalau kontennya bagus, orang akan berhenti scroll.”

Good execution:
- hero text: **“BERHENTI SCROLL”**
- subtitle only shows the remaining supporting speech if needed
- do not display the full exact same sentence as subtitle under the hero text

## Subtitle design
When subtitles are used:
- clean, minimal, readable
- 1–2 lines max when possible
- short chunking based on natural speech groups
- do not flood the screen with full transcript blocks
- place safely away from face and major hero text
- use rounded block or clean background panel only when needed for contrast
- style should still match the premium Apple-red system

---

# 4) Composition system
Choose composition based on meaning, not random variety.

Primary scene types:
1. **Full presenter**
2. **Presenter + hero text**
3. **Side crop presenter + graphic area**
4. **Presenter inside rounded card**
5. **Full-screen typography beat**
6. **Full-screen conceptual B-roll**
7. **Document / website / UI demonstration**
8. **Gallery / card stack / content wall**
9. **Diagram / process / comparison layout**

The video should alternate these modes intelligently so the piece feels dynamic but still coherent.

---

# 5) Presenter framing and camera treatment
Use the original footage as the anchor.

## Allowed framing moves
- static clean medium shot
- subtle punch-in for emphasis
- close-up crop when resolution allows
- side reframing to create space for graphics
- split composition with text area
- rounded-card presenter treatment
- occasional masked layout transitions

## Rules
- keep movement smooth and premium
- avoid aggressive random zoom spam
- avoid jittery tracking
- preserve eye line and headroom
- never stretch the image
- use crop/zoom only when it helps emphasis or layout

## Suggested crop ranges
- normal punch-in: 105%–115%
- strong emphasis punch-in: 115%–130%
- close-up only if source quality supports it

---

# 6) Apple-style visual language

## Design behavior
Each visual should feel like it belongs to a polished Apple-style keynote / launch-film / product-explainer ecosystem.

Use:
- large clean type
- balanced whitespace
- rounded rectangles
- light soft shadows
- thin dividers
- minimal iconography
- subtle gradients only when tasteful
- clean masks and reveals
- simple elegant charts and diagrams

Avoid:
- cluttered collage look
- meme-style randomness
- busy stickers
- overdecorated backgrounds
- too many colors at once
- excessive grunge / noise / glitch
- template-looking transitions

## B-roll style
B-roll and motion graphics should feel:
- curated
- on-topic
- premium
- visually consistent
- elegant

Not just stock filler.

When visualizing ideas, prefer:
- product-style mockups
- clean interface cards
- red-accent highlights
- editorial cutaways
- minimalist object shots
- document highlight animations
- simple charts / graphs / process flows

---

# 7) Motion style
Motion must be smooth, restrained, and premium.

## Motion characteristics
- ease-out for entrances
- ease-in for exits
- ease-in-out for camera moves
- soft spring only for select text/card pops
- stagger with discipline
- no over-bouncy toy-like motion

## Typical motion toolkit
- fade + upward drift
- masked text reveal
- word-by-word stagger
- scale pop for emphasis
- underline sweep
- highlight wipe
- card slide-in
- card expand / collapse
- diagram build-on
- parallax depth shift
- gallery scroll
- soft push-in

## Timing suggestions
Adapt to speech rhythm, but good starting points:
- text entrance: 140–240 ms
- word stagger: 30–70 ms
- card entrance: 220–420 ms
- highlight sweep: 220–450 ms
- push-in: 350–800 ms
- scene transition: 180–360 ms

---

# 8) Sound design
VO is always the priority.

## Audio hierarchy
Suggested starting balance:
- **VO:** 100%
- **SFX:** 20%–40% depending on density
- **BGM:** 8%–18%, always below speech clarity

## Sound rules
- use SFX only to support motion or emphasis
- never spam SFX on every text event
- use subtle UI / motion / whoosh / click / tick / pop sounds
- duck music under speech
- avoid clipping and harshness
- keep the whole soundscape clean and premium

## Typical cue mapping
- text pop: soft pop / tick
- card enter: soft pop / whoomph-lite
- swipe/highlight: subtle whoosh
- cursor click: clean click
- transition: restrained whoosh
- chart step / diagram step: light tick sequence

Important: these are production recommendations, not a verified transcription of the exact original reference audio.

---

# 9) Workflow

## Step 1 — analyze
- inspect footage and audio
- create accurate transcript
- generate word or phrase timestamps
- detect emphasis points
- mark pauses and scene-change opportunities
- identify which phrases deserve hero text
- identify contextual B-roll opportunities

## Step 2 — build beat sheet
For each beat, define:
- start / end time
- spoken phrase
- whether hero text is used
- whether subtitle is used or suppressed
- presenter framing choice
- supporting visual or B-roll
- transition type
- motion notes
- sound cue notes

## Step 3 — design text logic
For every sentence, decide one of these:
- **subtitle-only**
- **hero-text-only**
- **hero text + partial supporting subtitle**

Never default to “hero text + full duplicate subtitle”.

## Step 4 — edit
Assemble the video with:
- precise timing
- modern composition
- premium motion
- contextual visuals
- consistent palette and type system

## Step 5 — quality control
Check all of the following:
- text lands in sync with VO
- no duplicate subtitle under styled headline
- no typo
- no clutter
- no irrelevant B-roll
- no face blocked by text
- red accent is used tastefully
- visual quality feels modern and premium
- motion feels coherent
- audio is clean

---

# 10) Quality bar
The final result should feel:
- like a premium short-form explainer
- editorial and intentional
- modern and expensive-looking
- minimal but not empty
- visually varied but stylistically unified

If a visual choice feels “generic template”, simplify and redesign it.

If a subtitle feels redundant because the screen already says it, remove the subtitle.

If timing feels approximate, refine it until it feels locked to the VO.

---

# 11) Delivery standards
Preferred final output:
- **1080×1920**
- **9:16 vertical**
- **30 fps**
- **H.264 MP4**
- **AAC audio**

Optional deliverables when requested:
- clean version
- project source
- subtitle file / transcript file
- beat sheet / edit plan

Safe area guidance:
- keep key text clear of UI overlays
- top margin roughly 10%
- bottom protected area roughly 20%
- side margin roughly 8%
- adapt if platform-specific needs differ

---

# 12) Prompt-ready operating instruction
Use this skill when editing a talking-head video.

**Instruction:**
Analyze the supplied presenter footage and edit it into a premium Apple-inspired vertical video using a red accent palette. Ensure the on-screen text is tightly synchronized with the VO. If a phrase is already shown clearly as styled main text, do not repeat that same phrase again as a normal subtitle. Use subtitles only where needed for comprehension. Add modern motion graphics, contextual B-roll, elegant transitions, clean reframing, crop and zoom, and restrained sound effects. Keep the design minimal, premium, modern, and visually coherent.

---

# 13) Disclosures / limitations
- This skill document is a **production specification**, not a fully automatic editor by itself.
- Exact rendering still depends on the editing environment or toolchain being used.
- The reference was observed through a monitor recording, so the sound-effect mapping is inferred from visible motion behavior rather than extracted one-to-one from the source project.
- If source footage resolution is low, close-up reframes must be limited to avoid softness.
