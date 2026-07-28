// Audio narration helper constructors per pipeline spec
export const say = (text) => ({ text, style: 'statement' });
export const ask = (text) => ({ text, style: 'question' });
export const cheer = (text) => ({ text, style: 'celebration' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct = (text) => ({ text, style: 'instruction' });

export function getWonderNarration() {
  return [
    think("Leo counted one hundred eighty-seven marbles at the school fair."),
    ask("His friend Sarah says she has 142 stickers. How can we tell who has more without counting one by one?"),
    say("Let's learn about numbers to two hundred and find out!"),
  ];
}

export function getStoryPanelNarration(panel) {
  if (!panel) return [];
  const textToSpeak = panel.narration || `${panel.title}. ${panel.text}`;
  return [{ text: textToSpeak, style: panel.style || 'statement' }];
}

export function getStationIntroNarration(stationIdx) {
  const instructions = [
    instruct("Hop along the path and count out loud as you go!"),
    instruct("Drag the blocks to build the target number. Hundreds first, then tens, then ones!"),
    ask("Look at both numbers. Which symbol goes in the middle: greater than, less than, or equal to?"),
    instruct("Drag the number cards into order. Read the instructions carefully!"),
  ];
  return [instructions[stationIdx] || instructions[0]];
}

export function getCorrectFeedbackNarration() {
  return [celebrate("Amazing! You got it right! You are a Numbers to 200 superstar!")];
}

export function getIncorrectFeedbackNarration() {
  return [say("Not quite! Let's look at the numbers again.")];
}

export function getReflectPromptNarration() {
  return [think("What a journey today! Can you write a number between 100 and 200 and tell me its place value?")];
}
