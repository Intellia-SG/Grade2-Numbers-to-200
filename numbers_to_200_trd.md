# Technical Requirements Document (TRD)

## Numbers to 200 — Counting, Place Value & Number Sense | Grade 2 Math
### Intellia 360 | Global Primary Mathematics Curriculum

═══════════════════════════════════════════════════════════════════════════════

## 1. Technical Overview

This document specifies the architecture, component design, state management,
data models, simulation logic, gamification implementation, audio pipeline, and
quality standards for the **"Numbers to 200"** interactive lesson module
(Section 1, Lessons 1.1–1.6) within Intellia 360's Grade 2 Math program.

The module is a **React 18 application (Vite + JSX)**, structured identically to
the reference repository https://github.com/dsamyak/equal, and styled to match
https://equal-tau.vercel.app/. It will be embedded in WordPress at:

```
https://intelliasg.com/courses/grade-2-math/lessons/counting-numbers-up-to-200/
```

Audio narration uses **ElevenLabs exclusively** (no browser Web Speech API
fallback), implementing the pipeline specified in `audio_generation_pipeline.md`
(Number Bonds Audio & Narration Pipeline), adapted for this lesson's scripts and
for dynamically randomized Play-phase question text.

═══════════════════════════════════════════════════════════════════════════════

## 2. Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| UI Framework | React 18 (JSX, Vite) | Matches `equal` repo structure |
| State Management | `useState` + `useReducer` | Sufficient for single-module complexity |
| Styling | CSS Modules + Tailwind | Matches existing repo CSS approach |
| Icons | Lucide React | Available in artifact environment |
| Animation | CSS keyframes + transitions | No external dependency needed |
| SVG Diagrams | Inline SVG (React) | Hundred chart, base-ten blocks, number line, scale |
| Persistence | `localStorage` | Session state, no backend needed |
| Audio (Primary) | ElevenLabs API | Premium, consistent voice (Alice) |
| Audio (Playback) | HTML5 Audio API (`new Audio()`) | Browser-native, no library needed |
| Math / RNG | Vanilla JS | Question generation, no library required |
| Build Tool | Vite | Matches repo (`vite.config.js` present) |

═══════════════════════════════════════════════════════════════════════════════

## 3. Project Structure (mirrors `equal` repo)

```
numbers-to-200/
├── public/
│   ├── assets/
│   │   ├── audio/                       # Pre-generated .mp3 files (ElevenLabs)
│   │   │   ├── audio_wonder_hook_0.mp3
│   │   │   ├── audio_story_panel1_0.mp3
│   │   │   ├── audio_story_panel2_0.mp3
│   │   │   ├── audio_story_panel3_0.mp3
│   │   │   ├── audio_story_panel4_0.mp3
│   │   │   ├── audio_story_panel5_0.mp3
│   │   │   ├── audio_story_panel6_0.mp3
│   │   │   ├── audio_story_panel7_0.mp3
│   │   │   ├── audio_station_a_instruction_0.mp3
│   │   │   ├── audio_station_b_instruction_0.mp3
│   │   │   ├── audio_station_c_instruction_0.mp3
│   │   │   ├── audio_station_d_instruction_0.mp3
│   │   │   ├── audio_correct_0.mp3
│   │   │   ├── audio_reflect_prompt_0.mp3
│   │   │   └── ... (all phase phrases pre-generated)
│   │   └── images/
│   │       ├── mascot-idle.svg
│   │       ├── mascot-happy.svg
│   │       ├── mascot-thinking.svg
│   │       ├── mascot-celebrate.svg
│   │       └── world-map-bg.svg
├── src/
│   ├── main.jsx                          # React entry point
│   ├── App.jsx                           # Root component, global state (useReducer)
│   ├── App.css                           # Global styles (mirrors equal-tau CSS)
│   ├── components/
│   │   ├── IntroScreen.jsx               # Welcome + lesson overview + phase dot tracker
│   │   ├── ProgressMap.jsx               # 6-phase dot tracker (top bar)
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx           # Phase 1: Hook animation + ElevenLabs narration
│   │   │   ├── StoryPhase.jsx            # Phase 2: Illustrated narrative panels
│   │   │   ├── SimulatePhase.jsx         # Phase 3: Simulation station wrapper
│   │   │   ├── PlayPhase.jsx             # Phase 4: IntelliPlay™ quiz engine
│   │   │   └── ReflectPhase.jsx          # Phase 5: Journal + completion badge
│   │   ├── simulations/
│   │   │   ├── CountingPathStation.jsx   # Station A: Hop along 1–200 number path
│   │   │   ├── BuildNumberStation.jsx    # Station B: Drag base-ten blocks to build number
│   │   │   ├── BalanceScaleStation.jsx   # Station C: Compare two numbers (>, <, =)
│   │   │   └── LineThemUpStation.jsx     # Station D: Drag cards into ascending/descending order
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx      # Polymorphic dispatcher → type-specific component
│   │   │   ├── CountSequenceQ.jsx        # Q1: Fill missing number in a count sequence
│   │   │   ├── SkipCountQ.jsx            # Q2: Skip counting — find next number
│   │   │   ├── NumeralToWordQ.jsx        # Q3: Read numeral → select word form
│   │   │   ├── WordToNumeralQ.jsx        # Q4: Read word form → select numeral
│   │   │   ├── PlaceValueDigitQ.jsx      # Q5: Identify value of a digit
│   │   │   ├── ExpandedFormQ.jsx         # Q6: Expanded form build/select
│   │   │   ├── CompareNumbersQ.jsx       # Q7: Compare two numbers (>, <, =)
│   │   │   ├── OrderNumbersQ.jsx         # Q8: Select smallest/greatest from a set
│   │   │   ├── WordProblemQ.jsx          # Q9: Counting/comparing word problem
│   │   │   ├── NumberLineQ.jsx           # Q10: Identify number on a number line
│   │   │   └── HintOverlay.jsx           # Hint 1 & 2 + animated explanation after 3 fails
│   │   ├── gamification/
│   │   │   ├── XPTracker.jsx             # XP bar + floating XP animation
│   │   │   ├── StarRating.jsx            # 1–3 star rating per world
│   │   │   ├── BadgePanel.jsx            # Badge unlock toast + panel
│   │   │   ├── StreakCounter.jsx         # Fire streak counter
│   │   │   └── WorldMap.jsx              # 10-world progress map (horizontal scroll)
│   │   └── shared/
│   │       ├── Mascot.jsx                # Nova robot with mood states
│   │       ├── HundredChart.jsx          # Reusable SVG: 1–200 grid, highlightable
│   │       ├── BaseTenBlocks.jsx         # Reusable SVG: hundred-flat/ten-rod/one-cube diagram
│   │       ├── NumberLine.jsx            # Reusable SVG: horizontal number line w/ pointer
│   │       ├── BalanceScale.jsx          # Reusable SVG: two-pan comparison scale
│   │       ├── NumberPad.jsx             # Large tap-friendly digit input (0–9)
│   │       └── FeedbackOverlay.jsx       # Correct/incorrect overlay with animation
│   ├── data/
│   │   ├── questionBank.js               # 100 question TEMPLATES (all 10 types)
│   │   └── storyContent.js               # Story phase panel data (text + visuals)
│   ├── hooks/
│   │   ├── useAudio.js                   # ElevenLabs + HTML5 Audio playback hook
│   │   ├── useGameState.js               # Gamification state hook
│   │   └── useLocalStorage.js            # Session persistence hook (24hr resume)
│   └── utils/
│       ├── audioMap.js                   # AUTO-GENERATED: static text → .mp3 path map
│       ├── shuffle.js                    # Fisher-Yates randomisation
│       ├── questionGenerator.js          # Instantiates randomized values from templates
│       ├── scoring.js                    # XP + star calculation + distractor gen
│       └── badgeEngine.js                # Badge unlock condition logic
├── scripts/
│   ├── generate_audio.js                 # Offline ElevenLabs audio pre-generation
│   └── clean_audio.js                    # Remove orphaned .mp3 files
├── api/
│   └── elevenlabs.js                     # ElevenLabs proxy (server-side key, for dynamic Play-phase audio)
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

═══════════════════════════════════════════════════════════════════════════════

## 4. Application State Architecture

### 4.1 Global State (`App.jsx` — `useReducer`)

```javascript
const initialState = {
  // Navigation
  phase: 'intro', // 'intro'|'wonder'|'story'|'simulate'|'play'|'reflect'|'results'
  storyPanel: 0,             // 0–6 (7 story panels)
  currentSimStation: 0,      // 0=CountingPath, 1=BuildNumber, 2=BalanceScale, 3=LineThemUp
  simStationsComplete: [false, false, false, false],
  simRound: 0,               // Round index within current station (0–3)

  // Play / Challenge phase
  questionSet: [],           // 100 shuffled, randomized Question instances
  currentQuestion: 0,        // 0–99
  currentWorld: 0,           // 0–9 (10 worlds)
  worldScores: Array(10).fill(null),
  hintsUsed: 0,
  attemptCount: 0,           // Attempts on current question (max 3)

  // Gamification
  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],                // Array of unlocked badge IDs
  placeValueCorrect: 0,      // Tracks Q5/Q6 correct count (for badge)
  compareCorrect: 0,         // Tracks Q7/Q8 correct count (for badge)

  // Session metadata
  phaseComplete: {
    wonder: false, story: false, simulate: false,
    play: false, reflect: false,
  },
  sessionId: crypto.randomUUID(),
  selectedAvatar: 'john',    // 'john'|'sarah'|'mike'|'emma' (chosen at intro)

  // Settings
  audioEnabled: true,        // ElevenLabs narration on/off
  musicEnabled: false,       // Background ambient music (off by default)
};
```

### 4.2 Reducer Action Types

```javascript
const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  SELECT_AVATAR: 'SELECT_AVATAR',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  ADVANCE_SIM_STATION: 'ADVANCE_SIM_STATION',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  NEXT_SIM_ROUND: 'NEXT_SIM_ROUND',
  LOAD_QUESTIONS: 'LOAD_QUESTIONS',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  NEXT_QUESTION: 'NEXT_QUESTION',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  TOGGLE_MUSIC: 'TOGGLE_MUSIC',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};
```

### 4.3 Key Reducer Logic

```javascript
// ANSWER_CORRECT dispatch
case ACTIONS.ANSWER_CORRECT: {
  const xpEarned = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
  const newStreak = state.streak + 1;
  const worldIndex = Math.floor(state.currentQuestion / 10);
  const newWorldScore = (state.worldScores[worldIndex] || 0) + 1;
  const updatedWorldScores = [...state.worldScores];
  updatedWorldScores[worldIndex] = newWorldScore;

  const q = state.questionSet[state.currentQuestion];
  const isPlaceValueQ = q.type === 'place_value_digit' || q.type === 'expanded_form';
  const isCompareQ = q.type === 'compare_numbers' || q.type === 'order_numbers';

  return {
    ...state,
    xp: state.xp + xpEarned,
    streak: newStreak,
    maxStreak: Math.max(state.maxStreak, newStreak),
    worldScores: updatedWorldScores,
    totalStars: calcTotalStars(updatedWorldScores),
    hintsUsed: 0,
    attemptCount: 0,
    placeValueCorrect: state.placeValueCorrect + (isPlaceValueQ ? 1 : 0),
    compareCorrect: state.compareCorrect + (isCompareQ ? 1 : 0),
  };
}

// ANSWER_INCORRECT dispatch
case ACTIONS.ANSWER_INCORRECT: {
  return {
    ...state,
    streak: 0,
    attemptCount: state.attemptCount + 1,
  };
}
```

═══════════════════════════════════════════════════════════════════════════════

## 5. Question Data Model

### 5.1 Question Template Schema

```typescript
interface QuestionTemplate {
  id: string;                 // e.g. "Q1_TPL", "Q7_TPL"
  type: QuestionType;         // One of 10 enum values
  world: number;               // 0–9 (which world instances of this template appear in)
  difficulty: 1 | 2 | 3;      // 1=easy(1–50), 2=medium(51–130), 3=hard(131–200)

  // Generator function — produces a fresh randomized instance each call
  generate: (rng: () => number) => QuestionInstance;
}

interface QuestionInstance {
  id: string;                  // e.g. "Q1_042" (template + instance seed)
  type: QuestionType;
  difficulty: 1 | 2 | 3;

  // Core values (populated per type)
  values: Record<string, number | string>;

  // Rendering
  questionText: string;        // Full narrated question text (ElevenLabs reads this)
  visual: VisualType;
  objectIcon?: string;         // e.g. '⭐', '🍎', '🎈', '🧩'

  // MCQ
  options?: (number | string)[]; // Always includes correctAnswer, shuffled

  // Hints
  hint1: string;
  hint2: string;
  explanation: string;

  // Word problems only
  characterNames?: string[];
  containerName?: string;
  objectName?: string;

  // Answer
  correctAnswer: number | string;
}

type QuestionType =
  | 'count_sequence'      // Q1: Fill missing number in count sequence
  | 'skip_count'          // Q2: Skip counting — find next number
  | 'numeral_to_word'     // Q3: Read numeral → select word form
  | 'word_to_numeral'     // Q4: Read word form → select numeral
  | 'place_value_digit'   // Q5: Identify value of a digit
  | 'expanded_form'       // Q6: Expanded form build/select
  | 'compare_numbers'     // Q7: Compare two numbers (>, <, =)
  | 'order_numbers'       // Q8: Select smallest/greatest from a set
  | 'word_problem'        // Q9: Counting/comparing word problem
  | 'number_line';        // Q10: Identify number on a number line

type VisualType =
  | 'sequenceStrip'   // Row of boxes, one blank
  | 'hundredChart'    // Highlighted cell(s) on the 1–200 grid
  | 'baseTenBlocks'   // SVG blocks diagram
  | 'balanceScale'    // Two-pan comparison scale
  | 'numberLine'      // Horizontal line with pointer/arrow
  | 'plain';          // Text-only (word problems, word/numeral conversions)
```

### 5.2 Sample Question Generators

```javascript
// Q1 — Count Sequence (fill missing number)
function generateCountSequenceQ(rng, difficulty) {
  const ranges = { 1: [1, 50], 2: [51, 130], 3: [131, 197] };
  const [min, max] = ranges[difficulty];
  const start = min + Math.floor(rng() * (max - min));
  const seq = [start, start + 1, start + 2, start + 3];
  const missingIndex = 1 + Math.floor(rng() * 2); // hide index 1 or 2
  const answer = seq[missingIndex];
  const displaySeq = seq.map((n, i) => (i === missingIndex ? '___' : n));

  return {
    id: `Q1_${start}`,
    type: 'count_sequence',
    difficulty,
    values: { start, seq },
    questionText: `Fill in the missing number: ${displaySeq.join(', ')}`,
    visual: 'sequenceStrip',
    hint1: `Count on from ${seq[missingIndex - 1]}. What comes right after?`,
    hint2: `${seq[missingIndex - 1]}, then ${answer}, then ${seq[missingIndex + 1]}.`,
    explanation: `The missing number is ${answer}. We count on by 1 each time.`,
    options: generateDistractors(answer, 1, 200, 3),
    correctAnswer: answer,
  };
}

// Q7 — Compare Numbers
function generateCompareNumbersQ(rng, difficulty) {
  const ranges = { 1: [1, 50], 2: [51, 130], 3: [131, 200] };
  const [min, max] = ranges[difficulty];
  const a = min + Math.floor(rng() * (max - min));
  let b = min + Math.floor(rng() * (max - min));
  if (b === a) b = Math.min(max, b + 1);
  const symbol = a > b ? '>' : a < b ? '<' : '=';

  return {
    id: `Q7_${a}_${b}`,
    type: 'compare_numbers',
    difficulty,
    values: { a, b },
    questionText: `Compare ${a} and ${b}. Which symbol goes in the box: ${a} ___ ${b}?`,
    visual: 'balanceScale',
    hint1: `Look at the hundreds digit first, then the tens, then the ones.`,
    hint2: `${a} has ${Math.floor(a / 100)} hundred(s), ${b} has ${Math.floor(b / 100)} hundred(s).`,
    explanation: `${a} ${symbol} ${b}, because we compare hundreds first, then tens, then ones.`,
    options: ['>', '<', '='],
    correctAnswer: symbol,
  };
}

// Q9 — Word Problem
function generateWordProblemQ(rng, difficulty) {
  const NAMES = ['John', 'Sarah', 'Mike', 'Emma', 'Liam', 'Olivia', 'Noah', 'Ava',
                 'Lucas', 'Mia', 'Ethan', 'Grace', 'Daniel', 'Zara', 'Leo', 'Amara'];
  const OBJECTS = ['marbles', 'stickers', 'shells', 'balloons', 'apples', 'toy cars'];
  const CONTEXTS = ['school fair', 'park', 'classroom', 'birthday party', 'library'];
  const ranges = { 1: [1, 50], 2: [51, 130], 3: [131, 200] };
  const [min, max] = ranges[difficulty];

  const name1 = pick(rng, NAMES);
  let name2 = pick(rng, NAMES);
  while (name2 === name1) name2 = pick(rng, NAMES);
  const object = pick(rng, OBJECTS);
  const context = pick(rng, CONTEXTS);
  const a = min + Math.floor(rng() * (max - min));
  let b = min + Math.floor(rng() * (max - min));
  while (b === a) b = min + Math.floor(rng() * (max - min));
  const answer = a > b ? name1 : name2;

  return {
    id: `Q9_${a}_${b}`,
    type: 'word_problem',
    difficulty,
    values: { a, b },
    characterNames: [name1, name2],
    objectName: object,
    questionText:
      `At the ${context}, ${name1} collected ${a} ${object} and ${name2} collected ${b} ${object}. Who collected more?`,
    visual: 'plain',
    objectIcon: object === 'balloons' ? '🎈' : object === 'apples' ? '🍎' : '⭐',
    hint1: `Compare ${a} and ${b} — look at the hundreds and tens digits.`,
    hint2: `${Math.max(a, b)} is greater than ${Math.min(a, b)}.`,
    explanation: `${answer} collected more, because ${Math.max(a, b)} is greater than ${Math.min(a, b)}.`,
    options: [name1, name2],
    correctAnswer: answer,
  };
}
```

### 5.3 Question Instantiation Flow

1. `questionBank.js` exports 10 **template generator functions** (one per
   type), each accepting `(rng, difficulty)` and returning a fresh
   `QuestionInstance`.
2. `questionGenerator.js` builds a full 100-question session by calling each
   generator 10 times with a difficulty distribution matching §7.2 of the PRD
   (30 easy / 36 medium / 34 hard across types).
3. Each call uses a session-seeded RNG (`mulberry32` PRNG seeded from
   `sessionId`) so values differ between sessions but a single session's
   review/replay stays consistent if revisited before completion.
4. The resulting 100 instances are grouped into 10 worlds of 10, then the
   **within-world order** is shuffled (Fisher–Yates) while difficulty grouping
   by world (per PRD §8.4) is preserved.

═══════════════════════════════════════════════════════════════════════════════

## 6. Shared Visual Components (SVG Specs)

### 6.1 HundredChart.jsx

```javascript
// Renders a 1–200 grid as two stacked 10x10 tables (1–100, 101–200)
const HundredChart = ({ highlightedNumbers = [], activeRange = [1, 200], onCellTap }) => {
  const cellSize = 32;
  const cols = 10;
  const rows = 20; // 1-200 across 20 rows of 10
  return (
    <svg viewBox={`0 0 ${cols * cellSize} ${rows * cellSize}`} xmlns="http://www.w3.org/2000/svg">
      {Array.from({ length: 200 }, (_, i) => i + 1).map((n) => {
        const row = Math.floor((n - 1) / cols);
        const col = (n - 1) % cols;
        const isHighlighted = highlightedNumbers.includes(n);
        return (
          <g key={n} onClick={() => onCellTap?.(n)}>
            <rect
              x={col * cellSize} y={row * cellSize}
              width={cellSize - 2} height={cellSize - 2}
              fill={isHighlighted ? 'var(--accent-gold)' : 'var(--card-bg)'}
              stroke="var(--border-soft)" rx="6"
            />
            <text x={col * cellSize + cellSize / 2} y={row * cellSize + cellSize / 2 + 4}
                  textAnchor="middle" fontSize="11">{n}</text>
          </g>
        );
      })}
    </svg>
  );
};
```

### 6.2 BaseTenBlocks.jsx

```javascript
// Renders hundreds/tens/ones as flats, rods, and cubes
const BaseTenBlocks = ({ hundreds, tens, ones, animated = false }) => {
  // Hundred-flat: 10x10 grid square (large square with internal grid lines)
  // Ten-rod: 1x10 vertical rectangle with internal tick lines
  // One-cube: small individual square
  // Rendered in three horizontal groups labeled H | T | O beneath each group
  return (
    <svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg">
      {Array(hundreds).fill(0).map((_, i) => (
        <g key={`h-${i}`} className={animated ? 'block-pop' : ''} style={{ animationDelay: `${i * 100}ms` }}>
          <rect x={10 + i * 90} y={10} width="80" height="80" fill="var(--block-hundred)" stroke="#333" />
          {/* internal 10x10 grid lines omitted for brevity */}
        </g>
      ))}
      {Array(tens).fill(0).map((_, i) => (
        <g key={`t-${i}`} className={animated ? 'block-pop' : ''} style={{ animationDelay: `${(hundreds + i) * 100}ms` }}>
          <rect x={10 + hundreds * 90 + i * 16} y={10} width="12" height="80" fill="var(--block-ten)" stroke="#333" />
        </g>
      ))}
      {Array(ones).fill(0).map((_, i) => (
        <g key={`o-${i}`} className={animated ? 'block-pop' : ''} style={{ animationDelay: `${(hundreds + tens + i) * 100}ms` }}>
          <rect x={10 + hundreds * 90 + tens * 16 + i * 14} y={70} width="12" height="12" fill="var(--block-one)" stroke="#333" />
        </g>
      ))}
      <text x="20" y="140" fontSize="13">{`${hundreds} hundred${hundreds !== 1 ? 's' : ''}, ${tens} ten${tens !== 1 ? 's' : ''}, ${ones} one${ones !== 1 ? 's' : ''}`}</text>
    </svg>
  );
};
```

### 6.3 NumberLine.jsx

```javascript
// Horizontal number line with configurable range and a draggable/tappable pointer
const NumberLine = ({ min, max, step = 1, markedValue, missingValue, onSelect }) => {
  const width = 600, padding = 30;
  const scale = (n) => padding + ((n - min) / (max - min)) * (width - 2 * padding);
  return (
    <svg viewBox={`0 0 ${width} 80`} xmlns="http://www.w3.org/2000/svg">
      <line x1={padding} y1="40" x2={width - padding} y2="40" stroke="#333" strokeWidth="2" />
      {Array.from({ length: Math.floor((max - min) / step) + 1 }, (_, i) => min + i * step).map((n) => (
        <g key={n}>
          <line x1={scale(n)} y1="34" x2={scale(n)} y2="46" stroke="#333" />
          <text x={scale(n)} y="60" fontSize="11" textAnchor="middle">{n}</text>
        </g>
      ))}
      {markedValue != null && (
        <polygon points={`${scale(markedValue)},20 ${scale(markedValue) - 6},32 ${scale(markedValue) + 6},32`} fill="var(--accent-gold)" />
      )}
      {missingValue != null && (
        <circle cx={scale(missingValue)} cy="40" r="10" fill="none" stroke="var(--accent-coral)" strokeDasharray="3,2"
                onClick={() => onSelect?.(missingValue)} />
      )}
    </svg>
  );
};
```

### 6.4 BalanceScale.jsx

```javascript
// Two-pan scale that visually tilts based on the greater value
const BalanceScale = ({ left, right, showTilt = false }) => {
  const diff = left - right;
  const tiltDeg = showTilt ? Math.max(-15, Math.min(15, diff / 4)) : 0;
  return (
    <svg viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg">
      <line x1="150" y1="20" x2="150" y2="70" stroke="#555" strokeWidth="4" />
      <g style={{ transform: `rotate(${tiltDeg}deg)`, transformOrigin: '150px 20px', transition: 'transform 0.6s ease' }}>
        <line x1="40" y1="20" x2="260" y2="20" stroke="#555" strokeWidth="4" />
        <rect x="20" y="20" width="60" height="10" rx="5" fill="var(--pan-blue)" />
        <rect x="220" y="20" width="60" height="10" rx="5" fill="var(--pan-blue)" />
        <text x="50" y="45" fontSize="16" textAnchor="middle" fontWeight="bold">{left}</text>
        <text x="250" y="45" fontSize="16" textAnchor="middle" fontWeight="bold">{right}</text>
      </g>
      <polygon points="140,72 160,72 150,90" fill="#555" />
    </svg>
  );
};
```

═══════════════════════════════════════════════════════════════════════════════

## 7. Simulation Station Component Specs

### 7.1 CountingPathStation.jsx — Station A (Concrete: Counting)

```javascript
const [pathConfig, setPathConfig] = useState(getStationARound(state.simRound));
// pathConfig: { startNumber: 76, endNumber: 90, step: 1, direction: 'forward' }
const [currentPosition, setCurrentPosition] = useState(pathConfig.startNumber);
```

**Interaction:**
- `HundredChart` or a linear stepping-stone path renders the range
- Tapping "Hop!" moves the avatar to `currentPosition + step` (or `- step` for
  backward mode); wrong stone tap → bounce-back animation, no penalty
- Round complete when `currentPosition === pathConfig.endNumber`

**Rounds (4, randomized order):**
```javascript
[
  { startNumber: rand(1, 190), step: 1, direction: 'forward', count: 8 },
  { startNumber: randEven(1, 190), step: 2, direction: 'forward', count: 6 },
  { startNumber: randMultiple(5, 1, 195), step: 5, direction: 'forward', count: 5 },
  { startNumber: randMultiple(10, 0, 190), step: 10, direction: 'forward', count: 4 },
]
```

### 7.2 BuildNumberStation.jsx — Station B (Concrete/Pictorial: Place Value)

```javascript
const [target, setTarget] = useState(getStationBRound(state.simRound)); // e.g. 134
const [placedBlocks, setPlacedBlocks] = useState({ hundreds: 0, tens: 0, ones: 0 });
```

**Interaction:**
- Drag hundred-flat/ten-rod/one-cube from `ObjectPool`-style tray into labeled
  zones
- Tap fallback: tap block in tray → tap target zone
- "Check my number!" submits when `hundreds*100 + tens*10 + ones === target`
  AND digit counts match canonical place value (prevents e.g. 13 tens
  substituting for 1 hundred + 3 tens)

**Rounds (4, randomized targets):**
```javascript
[
  { target: rand(10, 99), requireHundreds: false },   // two-digit
  { target: rand(100, 150), requireHundreds: true },  // low 3-digit
  { target: rand(151, 200), requireHundreds: true },  // high 3-digit
  { target: rand(100, 200), reverseMode: true },      // blocks shown, type the number
]
```

### 7.3 BalanceScaleStation.jsx — Station C (Pictorial/Abstract: Comparing)

```javascript
const [pair, setPair] = useState(getStationCRound(state.simRound)); // { left, right }
const [selectedSymbol, setSelectedSymbol] = useState(null); // '>' | '<' | '='
const [showBreakdown, setShowBreakdown] = useState(false);
```

**Interaction:**
- Tap one of `>`, `<`, `=` buttons
- "Show me why" toggle renders `BaseTenBlocks` side by side for both numbers
- On submit: `BalanceScale` animates tilt (`showTilt=true`) matching the
  correct relationship

**Rounds (4, differ at increasing digit position):**
```javascript
[
  { diffAt: 'hundreds' },  // e.g. 84 vs 156
  { diffAt: 'tens' },      // e.g. 142 vs 168
  { diffAt: 'ones' },      // e.g. 173 vs 176
  { diffAt: 'equal-form' } // "150" vs word form "one hundred fifty"
]
```

### 7.4 LineThemUpStation.jsx — Station D (Abstract: Ordering)

```javascript
const [cards, setCards] = useState(shuffleArray(getStationDRound(state.simRound).values));
const [track, setTrack] = useState(Array(cards.length).fill(null));
const [direction, setDirection] = useState(getStationDRound(state.simRound).direction); // 'asc'|'desc'
```

**Interaction:**
- Drag cards from scattered pool into ordered track slots
- "Shuffle again" re-randomizes card *positions* only (not values)
- Submit checks `track` equals `[...cards].sort((a,b) => direction === 'asc' ? a-b : b-a)`

**Rounds (3, increasing complexity):**
```javascript
[
  { count: 3, direction: 'asc',  range: [1, 100] },
  { count: 4, direction: 'desc', range: [50, 180] },
  { count: 5, direction: Math.random() > 0.5 ? 'asc' : 'desc', range: [1, 200] },
]
```

═══════════════════════════════════════════════════════════════════════════════

## 8. Audio Pipeline (ElevenLabs — Matching `audio_generation_pipeline.md`)

### 8.1 Voice Configuration
- **Voice Name:** Alice
- **Voice ID:** `Xb7hH8MSUJpSbSDYk0k2`
- **Model:** `eleven_multilingual_v2`
- **API Key Var:** `VITE_ELEVENLABS_API_KEY` (in `.env.local`)

### 8.2 Speech Style Settings (per style type)

| Style | stability | similarity_boost | style | use_speaker_boost |
|---|---|---|---|---|
| `celebration` | 0.12 | 0.45 | 0.75 | true |
| `encouragement` | 0.16 | 0.50 | 0.65 | true |
| `question` | 0.20 | 0.55 | 0.55 | true |
| `emphasis` | 0.16 | 0.50 | 0.60 | true |
| `thinking` | 0.24 | 0.60 | 0.35 | true |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | true |

### 8.3 Offline Pre-generation Script (`scripts/generate_audio.js`)

```javascript
const phrases = [
  // Phase 1 — Wonder
  { text: "Sarah counted one hundred eighty-seven marbles at the school fair.", style: 'thinking' },
  { text: "Her friend Mike says he has more. How can we tell without counting one by one?", style: 'question' },
  { text: "Let's learn about numbers to two hundred and find out!", style: 'encouragement' },

  // Phase 2 — Story Panels
  { text: "It's Fair Day! John counts balloons: one, two, three, all the way to one hundred forty-two.", style: 'statement' },
  { text: "Numbers have place value. In one hundred forty-two, there is 1 hundred, 4 tens, and 2 ones.", style: 'emphasis' },
  { text: "Sarah writes it in words: one hundred forty-two.", style: 'statement' },
  { text: "Mike has one hundred sixty-eight stickers. Emma has one hundred fifty-four. Who has more?", style: 'question' },
  { text: "One hundred sixty-eight is greater than one hundred fifty-four. We compare the hundreds, then tens, then ones.", style: 'emphasis' },
  { text: "Let's put John, Sarah, Mike, and Emma's numbers in order. What comes next?", style: 'question' },

  // Phase 3 — Simulation Instructions
  { text: "Hop along the path and count out loud as you go!", style: 'instruction' },
  { text: "Drag the blocks to build the target number. Hundreds first, then tens, then ones!", style: 'instruction' },
  { text: "Look at both numbers. Which symbol goes in the middle: greater than, less than, or equal to?", style: 'question' },
  { text: "Drag the number cards into order. Smallest first, or biggest first — read the instructions!", style: 'instruction' },

  // Phase 4 — Feedback
  { text: "Amazing! You got it right! You are a Numbers to 200 superstar!", style: 'celebration' },
  { text: "Not quite! Let's look at the numbers again.", style: 'encouragement' },
  { text: "Let's count together. Can you follow along?", style: 'thinking' },

  // Phase 5 — Reflect
  { text: "What a journey today! Can you write a number between 100 and 200 and tell me its place value?", style: 'thinking' },
  { text: "Lesson complete! You are a Numbers to 200 Champion!", style: 'celebration' },

  // Badge unlocks
  { text: "Badge unlocked! You are a Number Explorer!", style: 'celebration' },
  { text: "Badge unlocked! Block Builder! You completed all four stations!", style: 'celebration' },
  { text: "Badge unlocked! Number Champion! You scored over eighty percent!", style: 'celebration' },
];
// Script hits ElevenLabs API for each phrase, saves to public/assets/audio/
// Auto-generates src/utils/audioMap.js mapping text → .mp3 path
// Rate-limits at 500ms between API calls (per pipeline spec)
```

### 8.4 Frontend Audio Engine (`src/hooks/useAudio.js`)

```javascript
const elevenLabsCache = new Map(); // In-memory; cleared on page refresh

export async function getAudioUrl(text, style = 'statement', apiKey) {
  // 1. Static map check (fastest path — pre-generated phase narration)
  if (audioMap[text]) return audioMap[text];

  // 2. Memory cache check (dynamically generated Play-phase question audio)
  const cacheKey = `${text}::${style}`;
  if (elevenLabsCache.has(cacheKey)) return elevenLabsCache.get(cacheKey);

  // 3. Dynamic generation (requires API key) — used for randomized question text
  if (!apiKey) return null; // Silent skip — no fallback
  const styleSettings = STYLE_SETTINGS[style] ?? STYLE_SETTINGS.statement;
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/Xb7hH8MSUJpSbSDYk0k2`,
    {
      method: 'POST',
      headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: styleSettings,
      }),
    }
  );
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  elevenLabsCache.set(cacheKey, url);
  return url;
}

export async function narrate(segments, apiKey, onSegmentStart) {
  for (let i = 0; i < segments.length; i++) {
    const { text, style } = segments[i];
    const url = await getAudioUrl(text, style, apiKey);
    if (!url) continue; // Silent skip if no audio available

    // Eager preload next segment
    if (i + 1 < segments.length) {
      getAudioUrl(segments[i + 1].text, segments[i + 1].style, apiKey);
    }
    if (onSegmentStart) onSegmentStart(i);
    await playAudio(url); // Resolves on 'ended' event
  }
}

async function playAudio(url) {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    audio.onended = resolve;
    audio.onerror = resolve; // Silent fail — never block UX
    audio.play().catch(resolve);
  });
}
```

### 8.5 Audio Cleanup (`scripts/clean_audio.js`)
- Imports `audioMap.js` to determine all valid referenced static `.mp3` paths
- Scans `public/assets/audio/` for all `.mp3` files
- Deletes any `.mp3` not present in `audioMap` (orphaned files)
- Note: dynamically generated Play-phase audio uses in-memory blob URLs and is
  never written to disk, so it is out of scope for this cleanup script

### 8.6 Content Policy
Audio is generated **only** for paragraph narration and question text. Titles,
headings, world names, and UI labels are **never** narrated.

### 8.7 Narration Synchronization Rules (1:1 Parity)
**CRITICAL:** Every on-screen text string that is narrated must match the
narration script exactly (same words, same punctuation, same capitalization).
For static phase narration, any UI text change requires:
1. Update `generate_audio.js` phrases array
2. Re-run: `node scripts/generate_audio.js`
3. Update the corresponding text in the React UI component
4. Optionally run: `node scripts/clean_audio.js`

For dynamic Play-phase questions, the `questionText` field on the
`QuestionInstance` object is the **single source of truth**: it is both
rendered on screen and sent verbatim to `getAudioUrl()`.

═══════════════════════════════════════════════════════════════════════════════

## 9. Randomization Engine

### 9.1 Seeded PRNG (`utils/rng.js`)

```javascript
// mulberry32 — small, fast, seedable PRNG (deterministic per session)
export function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
```

### 9.2 Fisher-Yates Shuffle (`utils/shuffle.js`)

```javascript
export function shuffleArray(array, rng = Math.random) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateSessionQuestions(seed) {
  const rng = mulberry32(seed);
  const generators = questionBank; // 10 template generator fns
  const worlds = [];
  for (let w = 0; w < 10; w++) {
    const difficulty = w < 3 ? 1 : w < 6 ? 2 : 3; // easy/med/hard by world tier
    const worldQuestions = generators.map((gen) => gen(rng, difficulty));
    worlds.push(shuffleArray(worldQuestions, rng));
  }
  return worlds.flat(); // 100 total, grouped by world, shuffled within world
}
```

### 9.3 MCQ Distractor Generation (`utils/scoring.js`)

```javascript
export function generateDistractors(correct, min = 0, max = 200, count = 3, rng = Math.random) {
  const distractors = new Set();
  // Strategy: adjacent place-value digit swaps, transpositions, ±1/±10 offsets
  const candidates = [
    correct + 1, correct - 1, correct + 10, correct - 10,
    swapTensOnes(correct), correct + 2, correct - 2,
  ].filter((d) => d >= min && d <= max && d !== correct);

  shuffleArray(candidates, rng).forEach((d) => {
    if (distractors.size < count) distractors.add(d);
  });
  while (distractors.size < count) {
    const d = correct + (distractors.size + 1) * 3;
    if (d <= max && d !== correct) distractors.add(d);
  }
  return shuffleArray([correct, ...distractors], rng);
}

function swapTensOnes(n) {
  const tens = Math.floor((n % 100) / 10);
  const ones = n % 10;
  return n - tens * 10 - ones + ones * 10 + tens;
}
```

### 9.4 Session Persistence (24-hour resume)

```javascript
const SESSION_KEY = 'intellia_numbers_200_v1';

// On app mount: restore if within 24 hours
const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
if (saved && Date.now() - saved.timestamp < 86400000) {
  dispatch({ type: ACTIONS.RESTORE_SESSION, payload: saved });
}

// On every state change: persist progress
useEffect(() => {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    phase: state.phase,
    storyPanel: state.storyPanel,
    simStationsComplete: state.simStationsComplete,
    currentQuestion: state.currentQuestion,
    xp: state.xp,
    streak: state.streak,
    maxStreak: state.maxStreak,
    badges: state.badges,
    worldScores: state.worldScores,
    phaseComplete: state.phaseComplete,
    sessionId: state.sessionId,
    timestamp: Date.now(),
  }));
}, [state]);
```

═══════════════════════════════════════════════════════════════════════════════

## 10. Gamification Implementation

### 10.1 XP Calculation (`utils/scoring.js`)

```javascript
export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}
```

### 10.2 Star Rating (per world of 10 questions)

```javascript
export function calcStars(correct, total = 10) {
  if (correct >= 9) return 3; // Gold: ≥90%
  if (correct >= 7) return 2; // Silver: ≥70%
  if (correct >= 6) return 1; // Bronze: ≥60% (world unlock gate)
  return 0; // Try again
}

export function canUnlockWorld(worldScore) {
  return worldScore !== null && worldScore >= 6;
}

export function calcTotalStars(worldScores) {
  return worldScores.reduce((sum, ws) => sum + (ws !== null ? calcStars(ws) : 0), 0);
}
```

### 10.3 Badge Engine (`utils/badgeEngine.js`)

```javascript
export const BADGES = [
  {
    id: 'number_explorer',
    label: '🏅 Number Explorer',
    description: 'Complete Wonder and Story phases',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story,
  },
  {
    id: 'block_builder',
    label: '🥈 Block Builder',
    description: 'Complete all 4 Simulation stations',
    condition: (s) => s.simStationsComplete.every(Boolean),
  },
  {
    id: 'number_champion',
    label: '🥇 Number Champion',
    description: 'Score 80%+ in Play phase',
    condition: (s) => {
      const totalCorrect = s.worldScores.reduce((sum, ws) => sum + (ws || 0), 0);
      return totalCorrect >= 80;
    },
  },
  {
    id: 'perfect_10',
    label: '💎 Perfect 10',
    description: 'Score 10/10 in any world',
    condition: (s) => s.worldScores.some((ws) => ws === 10),
  },
  {
    id: 'streak_star',
    label: '🔥 Streak Star',
    description: 'Achieve a streak of 10 consecutive correct answers',
    condition: (s) => s.maxStreak >= 10,
  },
  {
    id: 'full_journey',
    label: '🌟 Full Journey',
    description: 'Complete all 6 phases',
    condition: (s) => Object.values(s.phaseComplete).every(Boolean),
  },
  {
    id: 'place_value_pro',
    label: '🎯 Place Value Pro',
    description: 'Answer 8 place-value questions correctly',
    condition: (s) => s.placeValueCorrect >= 8,
  },
  {
    id: 'compare_master',
    label: '⚖️ Compare Master',
    description: 'Answer 8 comparison/ordering questions correctly',
    condition: (s) => s.compareCorrect >= 8,
  },
];

export function checkBadges(state) {
  return BADGES
    .filter((b) => !state.badges.includes(b.id) && b.condition(state))
    .map((b) => b.id);
}

// Call after every state update that could unlock a badge:
const newBadges = checkBadges(newState);
if (newBadges.length > 0) {
  dispatch({ type: ACTIONS.UNLOCK_BADGE, payload: newBadges });
  newBadges.forEach((id) => {
    const badge = BADGES.find((b) => b.id === id);
    narrate([{ text: badge.description, style: 'celebration' }], apiKey);
  });
}
```

═══════════════════════════════════════════════════════════════════════════════

## 11. CSS Animation Keyframes (matching equal-tau.vercel.app style)

```css
@keyframes bounceIn {
  0% { transform: scale(0.3); opacity: 0; }
  50% { transform: scale(1.05); opacity: 1; }
  70% { transform: scale(0.9); }
  100% { transform: scale(1); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-6px); }
  80% { transform: translateX(6px); }
}

@keyframes floatUp {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-60px) scale(1.5); opacity: 0; }
}

@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(74, 144, 217, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(74, 144, 217, 0); }
}

@keyframes celebrate {
  0% { transform: rotate(-5deg) scale(1); }
  25% { transform: rotate(5deg) scale(1.1); }
  50% { transform: rotate(-3deg) scale(1.05); }
  75% { transform: rotate(3deg) scale(1.1); }
  100% { transform: rotate(0deg) scale(1); }
}

@keyframes slideInUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes blockPop {
  0% { transform: scale(0.5); opacity: 0; }
  60% { transform: scale(1.08); }
  100% { transform: scale(1); opacity: 1; }
}

@keyframes scaleTilt {
  /* Applied via inline transform + transition, see BalanceScale.jsx */
}

/* Stagger: each block/dot gets animation-delay: (index * 100ms) */
```

═══════════════════════════════════════════════════════════════════════════════

## 12. Component Prop Contracts

| Component | Props | Returns |
|---|---|---|
| `HundredChart` | `{ highlightedNumbers, activeRange?, onCellTap? }` | SVG 1–200 grid (responsive) |
| `BaseTenBlocks` | `{ hundreds, tens, ones, animated? }` | SVG blocks diagram |
| `NumberLine` | `{ min, max, step?, markedValue?, missingValue?, onSelect? }` | SVG number line |
| `BalanceScale` | `{ left, right, showTilt? }` | SVG two-pan scale |
| `NumberPad` | `{ max, value, onChange, onSubmit }` | Grid of digit buttons (min 44×44px), backspace, submit |
| `Mascot` | `{ mood: 'idle'\|'happy'\|'thinking'\|'celebrating'\|'encouraging' }` | img/svg + CSS animation class mapped to mood |
| `QuestionRenderer` | `{ question: QuestionInstance, onAnswer: (answer) => void, hints: number }` | Type-specific question component |
| `FeedbackOverlay` | `{ isCorrect, explanation?, xpEarned, onContinue }` | Animated modal overlay (bounceIn correct / shake wrong) |
| `WorldMap` | `{ worldScores, currentWorld, onSelectWorld }` | Horizontal scrollable world list with star ratings and lock icons |
| `BadgePanel` | `{ badges, newBadgeId? }` | Badge grid with unlock toast animation for `newBadgeId` |

═══════════════════════════════════════════════════════════════════════════════

## 13. Performance Requirements

| Metric | Target |
|---|---|
| Initial load time | < 2 seconds (Vite production build) |
| Time to first meaningful paint | < 1 second |
| SVG animation frame rate | 60 fps |
| Memory usage | < 60 MB |
| Bundle size (gzipped) | < 600 KB |
| Lighthouse Performance score | ≥ 90 |
| Lighthouse Accessibility score | ≥ 90 |
| ElevenLabs pre-gen audio TTFB | 0ms (static `.mp3` assets) |
| ElevenLabs dynamic audio TTFB | < 2 seconds (API latency) |

═══════════════════════════════════════════════════════════════════════════════

## 14. Browser & Device Support

| Environment | Support Level |
|---|---|
| Chrome 110+ (desktop) | Full |
| Safari 15+ (iPad) | Full — primary classroom device |
| Firefox 110+ | Full |
| Edge 110+ | Full |
| Android Chrome | Full |
| iOS Safari 15+ | Full |
| IE 11 | Not supported |

**Primary test device:** iPad (768px, touch) — classroom use context
**Secondary:** Desktop Chrome (1280px+)

═══════════════════════════════════════════════════════════════════════════════

## 15. Testing & QA Checklist

| Area | Test |
|---|---|
| Randomization | Run 20 session generations; confirm no two sessions produce identical question value sets |
| Distractors | Confirm all MCQ options are unique and within valid range for every generated instance |
| Audio parity | Automated check: every `questionText` sent to `narrate()` matches the rendered on-screen string exactly |
| Station completion gating | Confirm Play phase is inaccessible until all 4 simulation stations report `complete` |
| World unlock gating | Confirm world *n+1* stays locked until world *n* scores ≥6/10 |
| Session resume | Reload mid-session within 24h; confirm phase, XP, streak, and badges restore correctly |
| Accessibility | Keyboard-only pass through all 6 phases; screen-reader label check on all interactive elements |
| Responsive | Manual pass at 375px, 768px, 1024px, 1440px breakpoints |

═══════════════════════════════════════════════════════════════════════════════

**Document Version:** 1.0 | July 2026
**Product:** Intellia 360 — Grade 2 Math, Section 1
**Lesson Title:** Numbers to 200 — Counting, Place Value & Number Sense
**Reference UI:** https://equal-tau.vercel.app/
**Reference Repo:** https://github.com/dsamyak/equal
**Audio Pipeline Source:** `audio_generation_pipeline.md` (Number Bonds Audio & Narration Pipeline)
**Audio Config:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`)
