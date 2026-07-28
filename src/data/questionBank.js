import { generateDistractors } from '../utils/scoring.js';
import { shuffleArray } from '../utils/shuffle.js';

export function numberToWords(n) {
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
                'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
                'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  if (n === 200) return 'two hundred';
  if (n >= 100) {
    const rem = n % 100;
    if (rem === 0) return 'one hundred';
    return `one hundred ${numberToWords(rem)}`;
  }
  if (n < 20) return ones[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? tens[t] : `${tens[t]}-${ones[o]}`;
}

const GLOBAL_NAMES = ['Leo', 'Sarah', 'Ethan', 'Grace', 'Lucas', 'Emma', 'Daniel', 'Zara'];
const OBJECTS = ['marbles', 'stickers', 'shells', 'balloons', 'apples', 'toy cars', 'crayons'];
const CONTEXTS = ['school fair', 'park', 'classroom', 'birthday party', 'library', 'playground'];

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

export const questionBank = [
  // Q1: Count Sequence
  (rng, difficulty) => {
    const ranges = { 1: [1, 45], 2: [51, 125], 3: [131, 195] };
    const [min, max] = ranges[difficulty];
    const start = min + Math.floor(rng() * (max - min));
    const seq = [start, start + 1, start + 2, start + 3];
    const missingIdx = 1 + Math.floor(rng() * 2);
    const answer = seq[missingIdx];
    const displaySeq = seq.map((n, i) => (i === missingIdx ? '___' : n)).join(', ');

    return {
      type: 'count_sequence',
      difficulty,
      values: { start, seq, missingIdx },
      questionText: `Fill in the missing number in the sequence: **${displaySeq}**`,
      visual: 'sequenceStrip',
      displaySeq: seq.map((n, i) => (i === missingIdx ? '?' : n)),
      hint1: `Count on from **${seq[missingIdx - 1]}**. What number comes right after?`,
      hint2: `Count along: ${seq[0]}, ${seq[1]}, ${seq[2]}, ${seq[3]}.`,
      explanation: `The missing number is **${answer}**. We count forward by 1 each time.`,
      options: generateDistractors(answer, 1, 200, 3, rng),
      correctAnswer: answer,
    };
  },

  // Q2: Skip Counting
  (rng, difficulty) => {
    const stepOptions = [2, 5, 10];
    const step = pick(rng, stepOptions);
    const multiplier = difficulty === 1 ? 1 + Math.floor(rng() * 6) : difficulty === 2 ? 8 + Math.floor(rng() * 8) : 16 + Math.floor(rng() * 10);
    const start = Math.min(180, Math.max(step, multiplier * step));
    const seq = [start, start + step, start + 2 * step, start + 3 * step];
    const answer = seq[3];
    const displaySeq = `${seq[0]}, ${seq[1]}, ${seq[2]}, ___`;

    return {
      type: 'skip_count',
      difficulty,
      values: { start, step, seq },
      questionText: `Skip count by **${step}s** to find the next number: **${displaySeq}**`,
      visual: 'sequenceStrip',
      displaySeq: [seq[0], seq[1], seq[2], '?'],
      hint1: `Add **${step}** to **${seq[2]}** to get the next number.`,
      hint2: `${seq[2]} + ${step} = **${answer}**.`,
      explanation: `The next number is **${answer}** because we are skip counting by **${step}s**.`,
      options: generateDistractors(answer, 1, 200, 3, rng),
      correctAnswer: answer,
    };
  },

  // Q3: Numeral to Word
  (rng, difficulty) => {
    const ranges = { 1: [1, 50], 2: [51, 130], 3: [131, 200] };
    const [min, max] = ranges[difficulty];
    const number = min + Math.floor(rng() * (max - min));
    const answerWord = numberToWords(number);

    const distractorNums = generateDistractors(number, 1, 200, 3, rng).filter((n) => n !== number);
    const distractorWords = distractorNums.map((n) => numberToWords(n));

    return {
      type: 'numeral_to_word',
      difficulty,
      values: { number },
      questionText: `Which word form represents the number **${number}**?`,
      visual: 'plain',
      hint1: `Break down ${number}: **${Math.floor(number / 100)} hundred**, **${Math.floor((number % 100) / 10)} tens**, **${number % 10} ones**.`,
      hint2: `${number} in words is **"${answerWord}"**.`,
      explanation: `The number **${number}** written in word form is **"${answerWord}"**.`,
      options: shuffleArray([answerWord, ...distractorWords], rng),
      correctAnswer: answerWord,
    };
  },

  // Q4: Word to Numeral
  (rng, difficulty) => {
    const ranges = { 1: [1, 50], 2: [51, 130], 3: [131, 200] };
    const [min, max] = ranges[difficulty];
    const number = min + Math.floor(rng() * (max - min));
    const wordForm = numberToWords(number);

    return {
      type: 'word_to_numeral',
      difficulty,
      values: { number, wordForm },
      questionText: `What is the standard numeral form of **"${wordForm}"**?`,
      visual: 'plain',
      hint1: `Read the place value words: **"${wordForm}"**.`,
      hint2: `"${wordForm}" equals **${number}**.`,
      explanation: `**"${wordForm}"** in numeral form is **${number}**.`,
      options: generateDistractors(number, 1, 200, 3, rng),
      correctAnswer: number,
    };
  },

  // Q5: Place Value Digit Value
  (rng, difficulty) => {
    const ranges = { 1: [10, 50], 2: [51, 130], 3: [131, 200] };
    const [min, max] = ranges[difficulty];
    const number = min + Math.floor(rng() * (max - min));
    const place = number >= 100 ? pick(rng, ['hundreds', 'tens', 'ones']) : pick(rng, ['tens', 'ones']);

    let digit = 0;
    let placeValue = 0;
    if (place === 'hundreds') {
      digit = Math.floor(number / 100);
      placeValue = digit * 100;
    } else if (place === 'tens') {
      digit = Math.floor((number % 100) / 10);
      placeValue = digit * 10;
    } else {
      digit = number % 10;
      placeValue = digit;
    }

    return {
      type: 'place_value_digit',
      difficulty,
      values: { number, place, digit, placeValue },
      questionText: `In the number **${number}**, what is the value of the digit in the **${place}** place?`,
      visual: 'baseTenBlocks',
      hundreds: Math.floor(number / 100),
      tens: Math.floor((number % 100) / 10),
      ones: number % 10,
      hint1: `Identify the digit in the **${place}** place of ${number}.`,
      hint2: `The ${place} digit is **${digit}**, representing a value of **${placeValue}**.`,
      explanation: `In **${number}**, the digit **${digit}** in the **${place}** place stands for **${placeValue}**.`,
      options: generateDistractors(placeValue, 0, 200, 3, rng),
      correctAnswer: placeValue,
    };
  },

  // Q6: Expanded Form
  (rng, difficulty) => {
    const ranges = { 1: [10, 50], 2: [51, 130], 3: [131, 200] };
    const [min, max] = ranges[difficulty];
    const number = min + Math.floor(rng() * (max - min));

    const h = Math.floor(number / 100);
    const t = Math.floor((number % 100) / 10);
    const o = number % 10;

    const parts = [];
    if (h > 0) parts.push(`${h * 100}`);
    if (t > 0 || h > 0) parts.push(`${t * 10}`);
    parts.push(`${o}`);

    const expandedString = parts.join(' + ');

    return {
      type: 'expanded_form',
      difficulty,
      values: { number, h, t, o },
      questionText: `What is the expanded form of **${number}**?`,
      visual: 'baseTenBlocks',
      hundreds: h,
      tens: t,
      ones: o,
      hint1: `Separate **${number}** into Hundreds + Tens + Ones.`,
      hint2: `**${number}** = **${h > 0 ? `${h * 100} + ` : ''}${t * 10} + ${o}**.`,
      explanation: `The expanded form of **${number}** is **${expandedString}**.`,
      options: shuffleArray([
        expandedString,
        `${h > 0 ? `${h * 100} + ` : ''}${o * 10} + ${t}`,
        `${h > 0 ? `${h * 100} + ` : ''}${t * 10 + 5} + ${o}`,
        `${h > 0 ? `${(h + 1) * 100} + ` : ''}${t * 10} + ${o}`,
      ], rng),
      correctAnswer: expandedString,
    };
  },

  // Q7: Compare Numbers
  (rng, difficulty) => {
    const ranges = { 1: [1, 50], 2: [51, 130], 3: [131, 200] };
    const [min, max] = ranges[difficulty];
    const a = min + Math.floor(rng() * (max - min));
    let b = min + Math.floor(rng() * (max - min));
    if (b === a) b = Math.min(max, b + 1);

    const symbol = a > b ? '>' : '<';

    return {
      type: 'compare_numbers',
      difficulty,
      values: { a, b, symbol },
      questionText: `Compare **${a}** and **${b}**. Which symbol makes the sentence true: **${a} ___ ${b}**?`,
      visual: 'balanceScale',
      val1: a,
      val2: b,
      hint1: `Compare the hundreds first, then tens, then ones.`,
      hint2: `**${a}** is **${a > b ? 'greater than' : 'less than'}** **${b}**.`,
      explanation: `**${a} ${symbol} ${b}** because **${a}** is **${a > b ? 'greater than' : 'less than'}** **${b}**.`,
      options: ['>', '<', '='],
      correctAnswer: symbol,
    };
  },

  // Q8: Order Numbers (Smallest or Greatest)
  (rng, difficulty) => {
    const ranges = { 1: [1, 50], 2: [51, 130], 3: [131, 200] };
    const [min, max] = ranges[difficulty];
    const mode = rng() > 0.5 ? 'greatest' : 'smallest';

    const set = new Set();
    let safeLoop = 0;
    while (set.size < 3 && safeLoop < 50) {
      set.add(min + Math.floor(rng() * (max - min)));
      safeLoop++;
    }
    const numArr = Array.from(set);
    const answer = mode === 'greatest' ? Math.max(...numArr) : Math.min(...numArr);

    return {
      type: 'order_numbers',
      difficulty,
      values: { numArr, mode, answer },
      questionText: `Which number is the **${mode}**: **${numArr.join(', ')}**?`,
      visual: 'plain',
      hint1: `Compare the hundreds and tens of **${numArr.join(', ')}**.`,
      hint2: `The **${mode}** number is **${answer}**.`,
      explanation: `Out of **${numArr.join(', ')}**, the **${mode}** number is **${answer}**.`,
      options: shuffleArray([...numArr], rng),
      correctAnswer: answer,
    };
  },

  // Q9: Leo Word Problem
  (rng, difficulty) => {
    const name1 = 'Leo';
    const name2 = pick(rng, ['Sarah', 'Ethan', 'Grace', 'Lucas', 'Emma']);
    const object = pick(rng, OBJECTS);
    const context = pick(rng, CONTEXTS);

    const ranges = { 1: [1, 50], 2: [51, 130], 3: [131, 200] };
    const [min, max] = ranges[difficulty];
    const a = min + Math.floor(rng() * (max - min));
    let b = min + Math.floor(rng() * (max - min));
    if (b === a) b = Math.min(max, b + 1);

    const winner = a > b ? name1 : name2;

    return {
      type: 'word_problem',
      difficulty,
      values: { name1, name2, object, context, a, b, winner },
      questionText: `At the ${context}, **${name1}** collected **${a} ${object}** and **${name2}** collected **${b} ${object}**. Who collected more?`,
      visual: 'plain',
      hint1: `Compare **${a}** (${name1}) and **${b}** (${name2}).`,
      hint2: `**${Math.max(a, b)}** is greater than **${Math.min(a, b)}**.`,
      explanation: `**${winner}** collected more because **${Math.max(a, b)}** is greater than **${Math.min(a, b)}**.`,
      options: [name1, name2],
      correctAnswer: winner,
    };
  },

  // Q10: Number Line Star Mark
  (rng, difficulty) => {
    const step = 10;
    const base = difficulty === 1 ? 20 : difficulty === 2 ? 80 : 140;
    const min = base;
    const max = min + 50;
    const target = min + (1 + Math.floor(rng() * 4)) * step;

    return {
      type: 'number_line',
      difficulty,
      values: { min, max, target },
      questionText: `On the number line below, what number is marked by the star?`,
      visual: 'numberLine',
      min,
      max,
      step: 10,
      markedValue: target,
      hint1: `Count along the tick marks by 10s from **${min}**.`,
      hint2: `The star marks **${target}**.`,
      explanation: `The star marks **${target}** on the number line.`,
      options: generateDistractors(target, min, max, 3, rng),
      correctAnswer: target,
    };
  },

  // Q11: 10 More / 10 Less
  (rng, difficulty) => {
    const ranges = { 1: [20, 50], 2: [51, 130], 3: [131, 190] };
    const [min, max] = ranges[difficulty];
    const start = min + Math.floor(rng() * (max - min));
    const mode = rng() > 0.5 ? 'more' : 'less';
    const answer = mode === 'more' ? start + 10 : start - 10;

    return {
      type: 'ten_more_less',
      difficulty,
      values: { start, mode, answer },
      questionText: `What number is **10 ${mode}** than **${start}**?`,
      visual: 'plain',
      hint1: `Change the tens digit of **${start}** by 1.`,
      hint2: `**${start} ${mode === 'more' ? '+' : '-'} 10 = ${answer}**.`,
      explanation: `**10 ${mode}** than **${start}** is **${answer}**.`,
      options: generateDistractors(answer, 1, 200, 3, rng),
      correctAnswer: answer,
    };
  },

  // Q12: 100 More / 100 Less
  (rng, difficulty) => {
    const number = 1 + Math.floor(rng() * 99);
    const mode = 'more';
    const answer = number + 100;

    return {
      type: 'hundred_more_less',
      difficulty,
      values: { number, answer },
      questionText: `What number is **100 more** than **${number}**?`,
      visual: 'baseTenBlocks',
      hundreds: 1,
      tens: Math.floor(number / 10),
      ones: number % 10,
      hint1: `Add 1 hundred (100) to **${number}**.`,
      hint2: `**${number} + 100 = ${answer}**.`,
      explanation: `**100 more** than **${number}** is **${answer}**.`,
      options: generateDistractors(answer, 100, 200, 3, rng),
      correctAnswer: answer,
    };
  },

  // Q13: Even or Odd 3-Digit Number
  (rng, difficulty) => {
    const ranges = { 1: [10, 50], 2: [51, 130], 3: [131, 200] };
    const [min, max] = ranges[difficulty];
    const number = min + Math.floor(rng() * (max - min));
    const isEven = number % 2 === 0;
    const answer = isEven ? 'Even' : 'Odd';

    return {
      type: 'even_odd',
      difficulty,
      values: { number, isEven, answer },
      questionText: `Is the number **${number}** Even or Odd?`,
      visual: 'plain',
      hint1: `Look at the ones digit of **${number}**: **${number % 10}**.`,
      hint2: `Numbers ending in 0, 2, 4, 6, 8 are Even; ending in 1, 3, 5, 7, 9 are Odd.`,
      explanation: `**${number}** ends in **${number % 10}**, so it is an **${answer}** number.`,
      options: ['Even', 'Odd'],
      correctAnswer: answer,
    };
  },

  // Q14: Count Base-Ten Blocks Value
  (rng, difficulty) => {
    const h = difficulty === 3 ? 1 : rng() > 0.5 ? 1 : 0;
    const t = 1 + Math.floor(rng() * 8);
    const o = 1 + Math.floor(rng() * 9);
    const answer = h * 100 + t * 10 + o;

    return {
      type: 'count_base_ten_blocks',
      difficulty,
      values: { h, t, o, answer },
      questionText: `Leo built a number with **${h} hundred flat**, **${t} ten rods**, and **${o} unit cubes**. What number is this?`,
      visual: 'baseTenBlocks',
      hundreds: h,
      tens: t,
      ones: o,
      hint1: `Calculate: (${h} × 100) + (${t} × 10) + ${o}.`,
      hint2: `${h * 100} + ${t * 10} + ${o} = **${answer}**.`,
      explanation: `**${h} hundred flat (${h * 100})** + **${t} ten rods (${t * 10})** + **${o} ones (${o})** = **${answer}**.`,
      options: generateDistractors(answer, 1, 200, 3, rng),
      correctAnswer: answer,
    };
  },

  // Q15: Expanded Form to Standard Number
  (rng, difficulty) => {
    const h = difficulty === 3 ? 100 : rng() > 0.5 ? 100 : 0;
    const t = (1 + Math.floor(rng() * 8)) * 10;
    const o = 1 + Math.floor(rng() * 9);
    const answer = h + t + o;
    const expr = h > 0 ? `${h} + ${t} + ${o}` : `${t} + ${o}`;

    return {
      type: 'expanded_to_standard',
      difficulty,
      values: { h, t, o, expr, answer },
      questionText: `What standard number equals **${expr}**?`,
      visual: 'plain',
      hint1: `Add the values together: ${h > 0 ? `${h} + ${t}` : `${t}`} = ${h + t}, then add ${o}.`,
      hint2: `${expr} = **${answer}**.`,
      explanation: `**${expr}** in standard form is **${answer}**.`,
      options: generateDistractors(answer, 1, 200, 3, rng),
      correctAnswer: answer,
    };
  },

  // Q16: Compare Word Form Numbers
  (rng, difficulty) => {
    const ranges = { 1: [10, 50], 2: [51, 130], 3: [131, 199] };
    const [min, max] = ranges[difficulty];
    const n1 = min + Math.floor(rng() * (max - min));
    let n2 = min + Math.floor(rng() * (max - min));
    if (n2 === n1) n2 = Math.min(max, n2 + 1);

    const w1 = numberToWords(n1);
    const w2 = numberToWords(n2);
    const mode = rng() > 0.5 ? 'greater' : 'smaller';
    const answerNum = mode === 'greater' ? Math.max(n1, n2) : Math.min(n1, n2);
    const answerWord = numberToWords(answerNum);

    return {
      type: 'compare_word_form',
      difficulty,
      values: { n1, n2, w1, w2, mode, answerWord },
      questionText: `Which is **${mode}**: **"${w1}"** or **"${w2}"**?`,
      visual: 'plain',
      hint1: `Convert to numerals: **"${w1}"** = ${n1}, **"${w2}"** = ${n2}.`,
      hint2: `The **${mode}** number is **${answerNum}** (**"${answerWord}"**).`,
      explanation: `**${answerNum}** is **${mode}**, so **"${answerWord}"** is correct.`,
      options: [w1, w2],
      correctAnswer: answerWord,
    };
  },

  // Q17: Place Value Mystery Riddle
  (rng, difficulty) => {
    const h = difficulty === 3 ? 1 : rng() > 0.5 ? 1 : 0;
    const t = 1 + Math.floor(rng() * 8);
    const o = 1 + Math.floor(rng() * 9);
    const answer = h * 100 + t * 10 + o;

    return {
      type: 'place_value_riddle',
      difficulty,
      values: { h, t, o, answer },
      questionText: `**Mystery Riddle**: I have **${h} hundred**, **${t} tens**, and **${o} ones**. What number am I?`,
      visual: 'baseTenBlocks',
      hundreds: h,
      tens: t,
      ones: o,
      hint1: `Combine Hundreds (${h * 100}), Tens (${t * 10}), and Ones (${o}).`,
      hint2: `${h * 100} + ${t * 10} + ${o} = **${answer}**.`,
      explanation: `**${h} hundred (${h * 100})** + **${t} tens (${t * 10})** + **${o} ones (${o})** = **${answer}**.`,
      options: generateDistractors(answer, 1, 200, 3, rng),
      correctAnswer: answer,
    };
  },

  // Q18: Count Backwards
  (rng, difficulty) => {
    const ranges = { 1: [10, 45], 2: [51, 125], 3: [135, 195] };
    const [min, max] = ranges[difficulty];
    const start = min + Math.floor(rng() * (max - min));
    const seq = [start, start - 1, start - 2, start - 3];
    const answer = seq[3];
    const displaySeq = `${seq[0]}, ${seq[1]}, ${seq[2]}, ___`;

    return {
      type: 'count_backwards',
      difficulty,
      values: { start, seq },
      questionText: `Count backwards to find the next number: **${displaySeq}**`,
      visual: 'sequenceStrip',
      displaySeq: [seq[0], seq[1], seq[2], '?'],
      hint1: `Count down by 1 from **${seq[2]}**.`,
      hint2: `**${seq[2]} - 1 = ${answer}**.`,
      explanation: `Counting backwards from **${seq[2]}** gives **${answer}**.`,
      options: generateDistractors(answer, 1, 200, 3, rng),
      correctAnswer: answer,
    };
  },

  // Q19: Ordering 3 Numbers Sequence
  (rng, difficulty) => {
    const ranges = { 1: [1, 50], 2: [51, 130], 3: [131, 200] };
    const [min, max] = ranges[difficulty];
    const set = new Set();
    let safeLoop = 0;
    while (set.size < 3 && safeLoop < 50) {
      set.add(min + Math.floor(rng() * (max - min)));
      safeLoop++;
    }
    const numArr = Array.from(set);
    const sorted = [...numArr].sort((a, b) => a - b);
    const answerStr = sorted.join(', ');

    return {
      type: 'ordering_sequence_fill',
      difficulty,
      values: { numArr, sorted, answerStr },
      questionText: `Put these numbers in order from **smallest to greatest**: **${numArr.join(', ')}**`,
      visual: 'plain',
      hint1: `Find the smallest number first among **${numArr.join(', ')}**.`,
      hint2: `Smallest is **${sorted[0]}**, then **${sorted[1]}**, then **${sorted[2]}**.`,
      explanation: `In increasing order from smallest to greatest: **${answerStr}**.`,
      options: shuffleArray([
        answerStr,
        [...sorted].reverse().join(', '),
        [sorted[1], sorted[0], sorted[2]].join(', '),
        [sorted[0], sorted[2], sorted[1]].join(', '),
      ], rng),
      correctAnswer: answerStr,
    };
  },

  // Q20: Hundreds Chart Position (10 More / 1 More)
  (rng, difficulty) => {
    const ranges = { 1: [1, 40], 2: [41, 110], 3: [111, 189] };
    const [min, max] = ranges[difficulty];
    const number = min + Math.floor(rng() * (max - min));
    const dir = pick(rng, ['row below (10 more)', 'column right (1 more)']);
    const isTenMore = dir.includes('10 more');
    const answer = isTenMore ? number + 10 : number + 1;

    return {
      type: 'hundred_chart_pos',
      difficulty,
      values: { number, dir, answer },
      questionText: `On the Hundreds Chart, what number is located **1 step ${dir}** of **${number}**?`,
      visual: 'hundredChart',
      highlightedNumber: number,
      hint1: `Moving down 1 row adds **10**; moving right 1 column adds **1**.`,
      hint2: `**${number} + ${isTenMore ? 10 : 1} = ${answer}**.`,
      explanation: `1 step ${dir} of **${number}** is **${answer}**.`,
      options: generateDistractors(answer, 1, 200, 3, rng),
      correctAnswer: answer,
    };
  },
];
