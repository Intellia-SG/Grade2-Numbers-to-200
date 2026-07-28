import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = 'sk_7ef27dccb32144843f8ee5068dfd4223a85326c56c14b00a';
const VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel warm voice

const outputDir = path.join(__dirname, '..', 'public', 'audio');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const audioSegments = [
  {
    name: 'wonder_intro.mp3',
    text: "Sarah counted 187 marbles at the school fair! Her friend Mike says he has more with 142 stickers. How can we tell who really has more without counting one by one?",
  },
  {
    name: 'story_p1.mp3',
    text: "It's Fair Day! John counts balloons at the main gate: one, two, three, all the way to one hundred forty-two.",
  },
  {
    name: 'story_p2.mp3',
    text: "Numbers have place value. In one hundred forty-two, there is 1 hundred, 4 tens, and 2 ones.",
  },
  {
    name: 'story_p3.mp3',
    text: "Here are place-value blocks for one hundred forty-two: 1 hundred flat, 4 ten rods, and 2 one cubes.",
  },
  {
    name: 'story_p4.mp3',
    text: "Sarah writes it in words: one hundred forty-two. Every 3-digit number has a word form!",
  },
  {
    name: 'story_p5.mp3',
    text: "Mike has one hundred sixty-eight stickers. Emma has one hundred fifty-four. Who has more?",
  },
  {
    name: 'story_p6.mp3',
    text: "One hundred sixty-eight is greater than one hundred fifty-four. We compare the hundreds, then tens, then ones.",
  },
  {
    name: 'story_p7.mp3',
    text: "Let's put John, Sarah, Mike, and Emma's numbers in order. What comes next?",
  },
  {
    name: 'station_0.mp3',
    text: "Hopscotch River! Tap stepping stones to hop forward by 1s, 2s, 5s, or 10s!",
  },
  {
    name: 'station_1.mp3',
    text: "Block Crafter! Tap the 100, 10, and 1 toy crates to craft the target number!",
  },
  {
    name: 'station_2.mp3',
    text: "See-Saw Scale! Tap Greater Than, Less Than, or Equal To to balance the scale!",
  },
  {
    name: 'station_3.mp3',
    text: "Number Express Train! Load the train cars in order from smallest to greatest!",
  },
  {
    name: 'correct.mp3',
    text: "Super Job! That is correct!",
  },
  {
    name: 'incorrect.mp3',
    text: "Keep going! Try again or check the hint!",
  },
  {
    name: 'reflect.mp3',
    text: "Awesome job mastering Numbers to 200! Share what you learned in your journal!",
  },
];

async function generateAudio() {
  console.log(`Starting ElevenLabs audio generation with API Key...`);

  for (const item of audioSegments) {
    const filePath = path.join(outputDir, item.name);
    console.log(`Generating ${item.name}...`);

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': API_KEY,
        },
        body: JSON.stringify({
          text: item.text,
          model_id: 'eleven_turbo_v2_5',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Failed to generate ${item.name}: ${response.status} - ${errorText}`);
        continue;
      }

      const buffer = await response.arrayBuffer();
      fs.writeFileSync(filePath, Buffer.from(buffer));
      console.log(`Saved ${item.name} (${buffer.byteLength} bytes)`);
    } catch (err) {
      console.error(`Error generating ${item.name}:`, err);
    }
  }

  console.log(`Audio generation complete! Static files saved to public/audio/`);
}

generateAudio();
