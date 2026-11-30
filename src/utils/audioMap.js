// Pre-generated ElevenLabs offline MP3 audio map with character Leo
export const AUDIO_MAP = {
  "Leo counted one hundred eighty-seven marbles": "/audio/wonder_intro.mp3",
  "Fair Day Balloon Count": "/audio/story_p1.mp3",
  "Understanding Place Value": "/audio/story_p2.mp3",
  "Base-Ten Blocks": "/audio/story_p3.mp3",
  "Number in Words": "/audio/story_p4.mp3",
  "Comparing Stickers": "/audio/story_p5.mp3",
  "Greater Than Symbol": "/audio/story_p6.mp3",
  "Ordering Numbers": "/audio/story_p7.mp3",
  "Hop along": "/audio/station_0.mp3",
  "Drag the blocks": "/audio/station_1.mp3",
  "Look at both numbers": "/audio/station_2.mp3",
  "Drag the number cards": "/audio/station_3.mp3",
  "Amazing! You got it right": "/audio/correct.mp3",
  "Not quite! Let's look": "/audio/incorrect.mp3",
  "What a journey today": "/audio/reflect.mp3",
};

export function getStaticAudioUrl(text) {
  if (!text) return null;
  const clean = text.toLowerCase();
  for (const [key, path] of Object.entries(AUDIO_MAP)) {
    if (clean.includes(key.toLowerCase())) {
      return path;
    }
  }
  return null;
}
