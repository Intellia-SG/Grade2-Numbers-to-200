# Product Requirements Document (PRD)

## Numbers to 200 — Counting, Place Value & Number Sense | Grade 2 Math
### Intellia 360 | Global Primary Mathematics Curriculum

═══════════════════════════════════════════════════════════════════════════════

## 1. Executive Summary

This document defines product requirements for the **"Numbers to 200"** interactive
lesson module — Section 1 of Intellia 360's Grade 2 Math program — covering the full
number-sense arc for numbers up to 200: counting, reading/writing, place value
(hundreds, tens, ones), comparing (>, <, =), and ordering numbers.

The module targets **Grade 2 students, ages 7–8, worldwide**, and is fully aligned
with international Grade 2 mathematics frameworks (Singapore MOE Primary 2,
US Common Core 2.NBT, Cambridge Primary Mathematics Stage 2, and CBSE Class 2),
using globally recognizable characters, names, and contexts so the product works
for a worldwide (not single-country) audience.

The product is a standalone web page to be hosted at:

```
https://intelliasg.com/courses/grade-2-math/lessons/counting-numbers-up-to-200/
```

It is built using **React (Vite + JSX, JavaScript/CSS)** and designed to **strictly
mirror** the visual and UX structure established at https://equal-tau.vercel.app/
and its repository https://github.com/dsamyak/equal — same layout skeleton, same
phase-band structure, same component patterns, same gamification model.

Audio narration uses **ElevenLabs exclusively** (Voice: **Alice**, Voice ID:
`Xb7hH8MSUJpSbSDYk0k2`, Model: `eleven_multilingual_v2`) with pre-generated static
`.mp3` files for all phase narrations and dynamic generation for practice
questions — matching the pipeline documented in `audio_generation_pipeline.md`
(the Number Bonds Audio & Narration Pipeline).

The module follows Intellia's 6-phase learner journey:

| Phase | Name | Purpose |
|---|---|---|
| 0 | **INTRO** | Welcome screen + phase progress map |
| 1 | **WONDER** | Curiosity hook |
| 2 | **STORY** | Narrative-based concept introduction |
| 3 | **SIMULATE** | Sandbox-style interactive simulation (4 stations) |
| 4 | **PLAY** | IntelliPlay™ gamified practice (100 randomized questions) |
| 5 | **REFLECT** | Journal / LearnFlow AI prompt + completion badge |

═══════════════════════════════════════════════════════════════════════════════

## 2. Product Vision & Goals

### Vision
To make numbers up to 200 feel tangible, visual, and exciting for 7–8 year old
learners anywhere in the world — building strong number sense through a
Concrete → Pictorial → Abstract (CPA) journey using animated counting simulations,
place-value blocks, comparison tools, and story-driven learning, all wrapped in a
joyful, simulation-first, game-like experience.

### Goals

| Goal | Metric |
|---|---|
| Learning Completion | ≥85% of students complete all 6 phases |
| Practice Engagement | ≥90% attempt at least 10 practice questions |
| Score Achievement | Average challenge score ≥75% on first attempt |
| Session Duration | Average engagement ≥15 minutes per session |
| Curriculum Alignment | 100% aligned to Grade 2 "Numbers to 200" global standards |
| Phase Progression | ≥80% reach Play phase in a single session |
| Simulation Interaction Rate | ≥95% attempt all 4 simulation stations |
| Global Accessibility | Usable and relatable to students in any country (no single-nation bias) |

═══════════════════════════════════════════════════════════════════════════════

## 3. Target Users

### Primary: Grade 2 Students (Age 7–8), Global
- Developing reading fluency; prefer visual diagrams, animation, and colour
- Learn concretely first (Concrete → Pictorial → Abstract)
- Short attention spans; need frequent micro-rewards and mascot feedback
- Come from varied cultural backgrounds — content must use **globally neutral,
  internationally common names and everyday contexts** (school, park, market,
  bus, playground, birthday party) rather than region-specific references

### Secondary: Parents & Teachers (Worldwide)
- Assign as classwork or enrichment homework, in any country or curriculum
- Expect strong alignment to internationally recognized Grade 2 number-sense
  standards
- Monitor via phase completion indicators embedded in the lesson page

═══════════════════════════════════════════════════════════════════════════════

## 4. Curriculum Alignment — Global Grade 2 Mathematics

**Topic:** Numbers to 200 (Section 1, Lessons 1.1–1.6)
**Programme:** Intellia 360 Grade 2 Math — Section 1: Numbers to 200
**Lesson URL:** `https://intelliasg.com/courses/grade-2-math/lessons/counting-numbers-up-to-200/`

### Source References (Global Syllabus Cross-Mapping)
- Singapore MOE Primary Mathematics Syllabus — Primary 2, Numbers to 1000 (subset: to 200)
- US Common Core State Standards — **2.NBT.A** (Understand place value) &
  **2.NBT.B** (Use place value understanding and properties of operations)
- Cambridge Primary Mathematics — Stage 2, Number strand (Counting and
  sequences; Place value)
- CBSE / NCERT Class 2 Mathematics — "Counting in Groups" & "Numbers"
- IB PYP Mathematics Scope & Sequence — Phase 2, Number strand

### Intellia 360 Curriculum Section (from course page)
1. **Numbers to 200** *(this module — 6 sub-lessons)*
   - 1.1 Counting numbers up to 200
   - 1.2 Reading and writing numbers
   - 1.3 Place value: Hundreds, Tens, Ones
   - 1.4 Comparing numbers (>, <, =)
   - 1.5 Ordering numbers
   - 1.6 Numbers to 200 test series (30 Questions)

### Learning Objectives Covered (LO)
| ID | Objective |
|---|---|
| LO1 | Count forward and backward within 200, by 1s, 2s, 5s, and 10s |
| LO2 | Read and write numbers up to 200 in numerals and in words |
| LO3 | Identify the place value of digits (hundreds, tens, ones) in a 3-digit number ≤ 200 |
| LO4 | Represent numbers using base-ten blocks (concrete/pictorial) and expanded form (abstract) |
| LO5 | Compare two numbers up to 200 using >, <, = |
| LO6 | Order 3 or more numbers up to 200 from smallest to greatest and vice versa |
| LO7 | Identify numbers that come before, after, and between given numbers |
| LO8 | Solve simple picture- and word-based problems involving counting and comparing |

### CPA Progression for This Module
- **Concrete** — Draggable base-ten blocks (hundred flat, ten rods, one cubes) and
  countable objects (stars, apples, blocks) arranged and grouped digitally
- **Pictorial** — Number lines, hundred charts (1–200 grid), place-value diagrams,
  ten-frames
- **Abstract** — Standard numerals, expanded form ("134 = 100 + 30 + 4"),
  comparison symbols (>, <, =)

### Number Ranges by Difficulty
| Level | Range | Notes |
|---|---|---|
| Easy | 1–50 | Simple counting, single comparisons |
| Medium | 51–130 | Place value with regrouping across tens |
| Hard | 131–200 | Full range, reverse questions, ordering 4+ numbers |

### Vocabulary Focus (age-appropriate, globally understood)
"count on", "count back", "hundred", "ten", "one", "place value", "greater than",
"less than", "equal to", "before", "after", "between", "smallest", "greatest",
"in order", "expanded form", "standard form"

═══════════════════════════════════════════════════════════════════════════════

## 5. The 6-Phase Learner Journey (Intellia Model)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ INTRO SCREEN → Progress Map (6-step visual tracker, top bar)                │
│ Welcome: "Hello! Today we're going to explore Numbers to 200! 🔢🎉"          │
│ Lesson badge shown (locked). 6 glowing phase dots visible.                  │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1 — WONDER (≈ 1–2 min)                                                │
│                                                                              │
│ Hook: "Sarah counted 187 marbles at the school fair 🎈. Her friend Mike     │
│ says he has more. How can we tell who really has more without counting     │
│ one by one?"                                                                │
│                                                                              │
│ Visual: Animated marble jars filling up, mascot scratching head in wonder  │
│ Animation: Numbers "187" and "142" float up and glow                       │
│ Narration (ElevenLabs): Alice voice reads the hook warmly                  │
│ → Mascot (Nova the robot) appears with a curious expression                │
│ → "Let's learn about Numbers to 200 and find out!"                         │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2 — STORY (≈ 3–4 min)                                                 │
│                                                                              │
│ Narrative: "The Big School Fair" — starring John, Sarah, Mike, and Emma     │
│ Panel 1: "It's Fair Day! John counts balloons: 1, 2, 3... all the way to   │
│           142! 🎈"                                                          │
│ Panel 2: "Numbers have PLACE VALUE. In 142: 1 hundred, 4 tens, 2 ones."    │
│ Panel 3: Place-value blocks appear — 1 flat, 4 rods, 2 cubes               │
│ Panel 4: "Sarah writes it in words: one hundred forty-two."                │
│ Panel 5: "Mike has 168 stickers. Emma has 154. Who has MORE?"              │
│ Panel 6: "168 > 154! We compare the hundreds, then tens, then ones."       │
│ Panel 7: "Let's put John, Sarah, Mike, and Emma's numbers in order: 142,   │
│           154, 168 ... what comes next?"                                   │
│                                                                              │
│ → Illustrated story panels (animated slide-in), ElevenLabs narration       │
│ → Key vocabulary highlighted: "place value", "greater than", "in order"    │
│ → Hundred chart (1–200 grid) introduced visually with highlight animation  │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3 — SIMULATE (≈ 6–8 min)                                              │
│                                                                              │
│ 4 Interactive Stations — student must complete all 4 to advance            │
│                                                                              │
│ Station A — "The Counting Path" (Concrete — Counting)                      │
│   Hop a character along a 1–200 number path, counting by 1s, 2s, 5s, 10s   │
│                                                                              │
│ Station B — "Build the Number" (Concrete/Pictorial — Place Value)          │
│   Drag hundred-flats, ten-rods, one-cubes to build a target 3-digit number │
│                                                                              │
│ Station C — "Balance the Scale" (Pictorial/Abstract — Comparing)           │
│   A see-saw balances two numbers; student picks >, <, or = for the pair    │
│                                                                              │
│ Station D — "Line Them Up" (Abstract — Ordering)                           │
│   Drag 4–5 numbered cards into ascending or descending order on a track    │
│                                                                              │
│ → Mascot reacts to each completed station                                  │
│ → ElevenLabs narrates each station instruction and feedback                │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 4 — PLAY (≈ 8–10 min)                                                 │
│                                                                              │
│ IntelliPlay™ Level: 100 randomized questions across 10 worlds              │
│ 10 questions per world, world unlocks at ≥6/10 correct                     │
│ Every question instance is freshly randomized — no two sessions match      │
│ Stars (1–3), XP, badges, and streak fire counter active                    │
│ → Mastery gates the world map; encouragement-first feedback                │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 5 — REFLECT (≈ 1–2 min)                                               │
│                                                                              │
│ Journal prompt: "Can you write a number between 100 and 200 and tell me   │
│ its place value?"                                                          │
│ Or: LearnFlow AI chat — type/speak your understanding                     │
│ Lesson complete badge unlocks here. Summary of XP + badges shown.         │
│ → "Share with your teacher!" button (screenshot / export)                 │
└────────────────────────────────────────────────────────────────────────────┘
```

═══════════════════════════════════════════════════════════════════════════════

## 6. Phase 3 — Simulation Design (Detailed)

### 6.1 Station A — The Counting Path (Concrete: Counting)

**Visual:**
- A winding 1–200 path (board-game style) with numbered stepping stones
- A character avatar (chosen at start: John, Sarah, Mike, or Emma) hops along it
- Current skip-count mode shown at top: "Count by 1s" / "2s" / "5s" / "10s"

**Interaction:**
- Student taps "Hop!" or drags the avatar forward to the next correct stone
- Wrong stone tapped → avatar bounces back gently, no penalty
- Counting-back mode: avatar hops backward from a given number

**Feedback:**
- Correct sequence completed → avatar cheers, confetti burst, Alice voice:
  "Wonderful counting! You counted all the way to 150!"
- Missed step → gentle nudge: "Almost! What number comes after 47?"

**Rounds (randomized order, 4 total):**
- Round 1: Count by 1s from a random start (e.g., 76 → 85)
- Round 2: Count by 2s from a random even/odd start within 1–100
- Round 3: Count by 5s from a random multiple of 5 within 1–200
- Round 4: Count by 10s from a random multiple of 10 within 1–200

### 6.2 Station B — Build the Number (Concrete/Pictorial: Place Value)

**Visual:**
- Target number displayed at top (e.g., "Build 134")
- Base-ten block tray: hundred-flats 🟦, ten-rods 🟩, one-cubes 🟨
- A building mat with 3 labeled zones: Hundreds | Tens | Ones

**Interaction:**
- Student drags blocks into the matching zone
- Live counter under each zone updates: "1 hundred", "3 tens", "4 ones"
- "Check my number!" button submits when all zones are filled

**Feedback:**
- Correct → blocks glow gold, mascot celebrates: "Yes! 134 is 1 hundred, 3 tens,
  and 4 ones!"
- Incorrect → soft shake + hint: "Count your tens again — you need 3 tens rods."

**Rounds (4 total, randomized target numbers):**
- Round 1: Two-digit target (1–99), no hundreds block needed
- Round 2: Three-digit target (100–150), 1 hundred flat required
- Round 3: Three-digit target (151–200), 1 hundred flat + varied tens/ones
- Round 4: Reverse mode — blocks shown first, student types the number

### 6.3 Station C — Balance the Scale (Pictorial/Abstract: Comparing)

**Visual:**
- A see-saw / balance scale with a number on each side (e.g., 126 vs 162)
- Scale visually tilts toward the greater number as a hint animation option

**Interaction:**
- Student taps one of three symbol buttons: **>**, **<**, **=**
- "Show me why" toggle reveals place-value breakdown of both numbers side by side

**Feedback:**
- Correct → scale settles with a happy chime, "Yes! 162 is greater than 126!"
- Incorrect → scale wobbles, hint highlights the hundreds/tens digit that decides it

**Rounds (4 total):**
- Round 1: Numbers differ in the hundreds digit (easy, e.g., 84 vs 156)
- Round 2: Same hundreds digit, differ in tens (e.g., 142 vs 168)
- Round 3: Same hundreds and tens, differ in ones (e.g., 173 vs 176)
- Round 4: Equal numbers presented in different forms (e.g., "150" vs "one
  hundred fifty")

### 6.4 Station D — Line Them Up (Abstract: Ordering)

**Visual:**
- 4–5 number cards scattered on a table area
- An empty ordering track below with numbered slots (1st, 2nd, 3rd...)

**Interaction:**
- Student drags cards into the track in the instructed order (ascending or
  descending)
- "Shuffle again" option re-randomizes card positions without changing values

**Feedback:**
- All correct → cards light up in sequence with a "whoosh" sound and cheer
- Incorrect order → the misplaced card gently pulses red; others stay confirmed

**Rounds (3 total, increasing complexity):**
- Round 1: Order 3 numbers, ascending, easy range (1–100)
- Round 2: Order 4 numbers, descending, medium range (50–180)
- Round 3: Order 5 numbers, ascending or descending (random), full range (1–200)

═══════════════════════════════════════════════════════════════════════════════

## 7. Phase 4 — Question Bank (100 Randomized Questions)

### 7.1 Question Types (10 types × 10 questions = 100 total)

| Type | Description | Example |
|---|---|---|
| Q1 | Count forward/backward — fill missing number | 118, 119, ___, 121 |
| Q2 | Skip counting — find next number | Count by 5s: 130, 135, 140, ___ |
| Q3 | Read numeral → select word form | Which shows 174? (a) one seventy-four (b) one hundred seventy-four ... |
| Q4 | Read word form → select numeral | "one hundred six" = ? |
| Q5 | Place value — identify digit value | In 152, what is the value of the digit 5? |
| Q6 | Expanded form — build/select | 168 = 100 + ___ + 8 |
| Q7 | Compare two numbers (>, <, =) | Compare 142 and 124: which symbol? |
| Q8 | Order numbers (select smallest/greatest) | Which is the greatest: 87, 178, 168? |
| Q9 | Word problem — counting/comparing in context | Emma collected 156 shells, John collected 165. Who collected more? |
| Q10 | Number line — identify missing/marked number | On the number line, what number is shown at the arrow between 140 and 150? |

### 7.2 Question Distribution by Difficulty

| Type | Count | Easy (1–50) | Medium (51–130) | Hard (131–200) |
|---|---|---|---|---|
| Q1 | 10 | 4 | 3 | 3 |
| Q2 | 10 | 4 | 3 | 3 |
| Q3 | 10 | 3 | 4 | 3 |
| Q4 | 10 | 3 | 4 | 3 |
| Q5 | 10 | 2 | 4 | 4 |
| Q6 | 10 | 2 | 4 | 4 |
| Q7 | 10 | 3 | 3 | 4 |
| Q8 | 10 | 3 | 3 | 4 |
| Q9 | 10 | 3 | 4 | 3 |
| Q10 | 10 | 3 | 4 | 3 |
| **Total** | **100** | **30** | **36** | **34** |

### 7.3 Randomization Rules
- Every question **instance** is generated fresh from a template with randomized
  numbers, not a fixed static bank — no two play-throughs present the same values
  in the same order
- Fisher–Yates shuffle applied to question order and to answer-option order
- MCQ distractors are algorithmically generated to be plausible (off by a
  place-value digit, a transposition, or an adjacent skip-count value) rather
  than random noise

### 7.4 Global Names & Contexts Used in Word Problems
**Names (globally diverse, easy to pronounce):** John, Sarah, Mike, Emma, Liam,
Olivia, Noah, Ava, Lucas, Mia, Ethan, Grace, Daniel, Zara, Leo, Amara, Carlos,
Yuki, Ryan, Sophia

**Objects:** marbles, stickers, shells, balloons, apples, books, toy cars,
paper stars, coins, crayons

**Contexts:** school fair, park, classroom, birthday party, library, playground,
grocery store — all globally common, no single-country-specific references

### 7.5 Language Requirements
All questions use consistent, globally understood vocabulary:
- "count on", "count back", "hundreds, tens, ones", "greater than / less than /
  equal to", "before / after / between", "smallest to greatest", "greatest to
  smallest", "expanded form", "standard form"

═══════════════════════════════════════════════════════════════════════════════

## 8. Gamification Design

### 8.1 Reward System
- **Stars (⭐):** Earned per 10-question world (1–3 stars based on score)
- **XP Points:** 10 XP correct first try | 7 XP second try | 5 XP with hint used
- **Streak 🔥:** Fire counter for consecutive correct answers
- **Streak Bonus:** +5 XP per correct answer when streak ≥ 5

### 8.2 Badges (Unlockable)
- 🏅 **"Number Explorer"** — Complete Wonder + Story phases
- 🥈 **"Block Builder"** — Complete all 4 Simulation stations
- 🥇 **"Number Champion"** — Score ≥80% on Play phase
- 💎 **"Perfect 10"** — Score 10/10 in any world
- 🔥 **"Streak Star"** — Achieve a streak of 10 consecutive correct answers
- 🌟 **"Full Journey"** — Complete all 6 phases (lesson complete badge)
- 🎯 **"Place Value Pro"** — Answer 8 place-value questions (Q5/Q6) correctly
- ⚖️ **"Compare Master"** — Answer 8 comparison questions (Q7/Q8) correctly

### 8.3 Feedback Mechanics
**✅ Correct:**
- Bounce animation on answer card + mascot happy mood
- ElevenLabs celebration audio: "Amazing! You got it right! 🎉"
- XP floats up from answer card (+10 / +7 / +5)
- Streak fire counter increments

**❌ Incorrect (Attempt 1):**
- Gentle shake animation on answer card
- ElevenLabs gentle voice: "Not quite! Let's look at the numbers again."
- Hint 1 activates: relevant visual (place-value blocks, number line, or scale)
  highlighted

**❌ Incorrect (Attempt 2):**
- Stronger shake + Hint 2: step-by-step visual walkthrough
- ElevenLabs: "Let's count together. Can you follow along?"

**❌ Incorrect (Attempt 3):**
- Answer revealed with animated explanation (mascot explains)
- ElevenLabs: full explanation read aloud
- No score penalty — encouragement only

No negative scoring. Encouragement-first approach always.

### 8.4 World Map (IntelliPlay™ Level Progression)
| World | Theme | Question Range | Difficulty |
|---|---|---|---|
| 1 | "Sunny Playground" | Q1–10 | Easy (1–50) |
| 2 | "Toy Store Adventure" | Q11–20 | Easy (1–50) |
| 3 | "Neighborhood Bakery" | Q21–30 | Easy–Medium |
| 4 | "School Fair" | Q31–40 | Medium (51–130) |
| 5 | "City Library" | Q41–50 | Medium (51–130) |
| 6 | "Amusement Park" | Q51–60 | Medium–Hard |
| 7 | "Mountain Trail" | Q61–70 | Hard (131–200) |
| 8 | "Ocean Voyage" | Q71–80 | Hard (131–200) |
| 9 | "Starlight Bridge" | Q81–90 | Hard, mixed types |
| 10 | "Number Palace" | Q91–100 | Hardest, all types mixed |

Unlock gate: ≥6/10 correct (1-star minimum) required to advance to next world.
3 stars in a world unlocks a hidden "Bonus Challenge" (3 extra questions).

### 8.5 Mascot (LearnFlow AI Companion)
- **Character:** Friendly robot — "Nova" (matching Intellia branding)
- **Mood States:** idle | curious | happy | thinking | celebrating | encouraging
- **Appearances:** Wonder hook, Story narration, Simulation feedback, Reflect phase
- **Reactions:** Correct answer, badge unlock, streak milestone, world completion
- **Audio:** All mascot speech via ElevenLabs Alice voice (pre-generated `.mp3`)

═══════════════════════════════════════════════════════════════════════════════

## 9. Audio & Narration Design

### 9.1 ElevenLabs Pipeline (per `audio_generation_pipeline.md`)
- **Voice Provider:** ElevenLabs (ONLY — no browser Web Speech API fallback)
- **Voice Name:** Alice (Clear, Engaging Educator)
- **Voice ID:** `Xb7hH8MSUJpSbSDYk0k2`
- **Model:** `eleven_multilingual_v2`
- **API Key Env Var:** `VITE_ELEVENLABS_API_KEY`

### 9.2 Speech Styles Mapped to ElevenLabs Settings
| Style | Stability | Similarity Boost | Style | Speaker Boost |
|---|---|---|---|---|
| `celebration` | 0.12 | 0.45 | 0.75 | ✅ |
| `encouragement` | 0.16 | 0.50 | 0.65 | ✅ |
| `question` | 0.20 | 0.55 | 0.55 | ✅ |
| `emphasis` | 0.16 | 0.50 | 0.60 | ✅ |
| `thinking` | 0.24 | 0.60 | 0.35 | ✅ |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | ✅ |

### 9.3 Content Policy: Paragraphs & Questions ONLY
Audio is generated only for paragraph narration text and question text. Titles,
headings, and section labels are never narrated — this keeps narration focused
and avoids repetitive title-reading.

### 9.4 Pre-generated Audio (Offline — `scripts/generate_audio.js`)
All phase narration lines (Wonder, Story panels, Simulate instructions, Reflect
prompt, badge unlock messages, world completion) are pre-generated offline and
stored as static `.mp3` in `public/assets/audio/`. `audioMap.js` is
auto-generated and maps exact text strings → file paths. The frontend checks
`audioMap` first; dynamic generation is used only for Play-phase questions not
already pre-cached.

### 9.5 Dynamic Generation
Because Play-phase questions are randomized per session, most question text
will not exist in the static map. The engine requests these dynamically via
`/api/elevenlabs` (or directly to ElevenLabs) using the `question` style
settings, and caches results in memory (`elevenLabsCache`) to avoid
re-fetching identical text within a session.

### 9.6 Segment Synchronization
The audio engine parses narration as an array of segments (one per sentence).
While segment *i* plays, segment *i+1* is eagerly preloaded via `getAudioUrl`.
This guarantees seamless, gap-free narration across multi-sentence scripts,
using the HTML5 `Audio` API for playback.

### 9.7 Narration Script Examples
**Phase 1 (Wonder) — style: thinking**
> "Sarah counted one hundred eighty-seven marbles at the school fair."
> "Her friend Mike says he has more. How can we tell without counting one by one?"
> "Let's learn about numbers to two hundred and find out!"

**Phase 2 (Story, Panel 2) — style: emphasis**
> "Numbers have place value. In one hundred forty-two, there is 1 hundred, 4 tens,
> and 2 ones."

**Phase 3 (Station B instruction) — style: instruction**
> "Drag the blocks to build the number one hundred thirty-four. One hundred flat,
> three ten rods, and four one cubes!"

**Phase 4 (Correct feedback) — style: celebration**
> "Amazing! You got it right! You are a Numbers to 200 superstar!"

**Phase 5 (Reflect) — style: thinking**
> "What a journey today! Can you write a number between 100 and 200 and tell me
> its place value?"

═══════════════════════════════════════════════════════════════════════════════

## 10. UX & Visual Design Requirements

### 10.1 Visual Theme
- **Brand:** Intellia 360 — Think. Explore. Become.
- **Reference UI:** https://equal-tau.vercel.app/ (mirror structure and interaction
  patterns exactly)
- **Reference Repo:** https://github.com/dsamyak/equal
- **Colours:** Match the reference UI's palette exactly
  - Primary blue: consistent with existing Intellia lessons
  - Accent gold/yellow for rewards and stars
  - Soft coral/red for wrong-answer shake states
  - White card backgrounds, soft drop shadows
  - Phase band colours: distinct per phase (matching the Intellia journey
    infographic)
- **Typography:** Rounded, playful — Nunito or Fredoka One
- **Illustrations:** Cartoon-style, child-friendly, globally neutral everyday
  imagery (school, park, market, playground)
- **Number visuals:** Hundred chart (1–200 grid), base-ten blocks, number lines,
  balance scales — all rendered as clean, colourful SVGs

### 10.2 Layout Structure (mirrors equal-tau.vercel.app)
- **Top Bar:** Intellia logo | Lesson title "Numbers to 200" | 6-phase dot tracker
- **Main Area:** Phase content (fills screen, responsive, smooth phase transitions)
- **Bottom Bar:** XP counter | Star count | Streak fire | Phase navigation arrows
- **Sidebar:** Hidden on mobile; shown on tablet+ as vertical phase map

### 10.3 Primary Visual Components
Used throughout all phases:
- **Hundred Chart (1–200 grid):** Two stacked 10×10 grids, highlightable cells,
  count-up animation
- **Base-Ten Block Diagram:** Hundred-flats, ten-rods, one-cubes — SVG rendered,
  colour-coded by place value
- **Number Line:** Horizontal line with tick marks, draggable/tappable pointer,
  zoomable range
- **Balance Scale:** Two-pan see-saw with animated tilt toward the greater value

### 10.4 Accessibility
- Large tap targets (minimum 44×44px on all interactive elements)
- WCAG AA colour contrast on all text elements
- All narration via ElevenLabs (premium, consistent voice)
- Keyboard navigable (Tab + Enter for all interactions)
- No mandatory time pressure (optional timer toggle in challenge mode only)
- Drag interactions have touch-equivalent tap+tap fallback

### 10.5 Responsive Design
- Primary: iPad / tablet (768px+) — classroom context
- Secondary: Desktop browser (1024px+)
- Tertiary: Mobile (375px+) — stacked single-column layout

═══════════════════════════════════════════════════════════════════════════════

## 11. Content Requirements

### 11.1 Simulation Visuals
- Hundred chart, base-ten blocks, number line, and balance scale rendered as
  reusable SVG React components
- Object pool for counting stations: colourful icons (⭐ 🍎 🎈 🧩) rotated per
  session
- Ordering track cards: clean typography, drag handles, snap-to-slot animation

### 11.2 Question Bank Coverage
- All 10 question types × 10 templates = 100 question templates in
  `questionBank.js`, each instantiated with randomized numeric values at runtime
- Questions randomized per session using Fisher–Yates shuffle
- No two sessions present the same question order or the same numeric values
- MCQ distractors always plausible (adjacent place-value digit, transposed
  digits, or adjacent skip-count value)

### 11.3 Word Problem Format
**Counting/comparison sense:**
> "[Name] collected [number A] [objects] at the [context]. [He/She] then found
> [number B] more. How many altogether?" *(kept under 200)*

**Comparison sense:**
> "[Name1] has [number A] [objects]. [Name2] has [number B] [objects]. Who has
> more?"

**Ordering sense:**
> "[Name1], [Name2], and [Name3] have [number A], [number B], and [number C]
> [objects]. Put their amounts in order from smallest to greatest."

### 11.4 Audio Script Parity (1:1 Strict Parity Rule)
Every on-screen text string that is narrated must match the narration script
exactly — same words, same punctuation. This prevents confusion for young
learners who are simultaneously listening and reading. Any UI text change
requires updating both the `generate_audio.js` phrases array and the
`narration.js` file. For dynamically generated Play-phase questions, the exact
`questionText` string is what gets sent to ElevenLabs and is what's rendered on
screen — enforced programmatically (single source of truth per question object).

═══════════════════════════════════════════════════════════════════════════════

## 12. Success Criteria (v1.0)

| Criterion | Target |
|---|---|
| All 100 question templates generate correctly randomized instances | ✅ Required |
| All 4 simulation stations functional | ✅ Required |
| All 6 phases navigable end-to-end | ✅ Required |
| Gamification (XP, stars, 8 badges) working | ✅ Required |
| World map 10-world progression logic correct | ✅ Required |
| ElevenLabs audio plays for all phase narration | ✅ Required |
| Audio pipeline (pre-gen + dynamic) functional | ✅ Required |
| Mobile/tablet responsive layout | ✅ Required |
| Global Grade 2 "Numbers to 200" syllabus coverage 100% | ✅ Required |
| Loads in < 3 seconds (Vite production build) | ✅ Required |
| WCAG AA accessible | ✅ Required |
| UI matches equal-tau.vercel.app structure | ✅ Required |
| Hosted correctly at intelliasg.com lesson URL | ✅ Required |
| No single-country cultural bias in names/contexts | ✅ Required |

═══════════════════════════════════════════════════════════════════════════════

## 13. Out of Scope (v1.0)
- Teacher dashboard / backend analytics
- Student login / account persistence across devices
- Multiplayer or class competition features
- Parent progress report emails
- Print worksheet generation
- Numbers to 1,000 module (Section 4) — separate module
- Addition/Subtraction within 100 modules (Sections 2–3) — separate modules
- Assessment against full curriculum (broader test engine)

═══════════════════════════════════════════════════════════════════════════════

**Document Version:** 1.0 | July 2026
**Product:** Intellia 360 — Grade 2 Math, Section 1
**Lesson Title:** Numbers to 200 — Counting, Place Value & Number Sense
**Curriculum:** Global Grade 2 Mathematics (Singapore MOE / Common Core /
Cambridge Primary / CBSE cross-mapped)
**Reference UI:** https://equal-tau.vercel.app/
**Reference Repo:** https://github.com/dsamyak/equal
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`)
**Parent Course Page:** https://intelliasg.com/courses/grade-2-math/
**Lesson URL:** https://intelliasg.com/courses/grade-2-math/lessons/counting-numbers-up-to-200/
