import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = 'sk_7ef27dccb32144843f8ee5068dfd4223a85326c56c14b00a';
const VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel warm voice

const audioDir = path.join(__dirname, '../public/audio');

if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}

const NARRATIONS = [
  {
    file: 'wonder_intro.mp3',
    text: "Leo counted one hundred eighty-seven marbles at the school fair. His friend Sarah says she has 142 stickers. How can we tell who has more without counting one by one? Let's learn about numbers to two hundred and find out!",
  },
  {
    file: 'story_p1.mp3',
    text: "Fair Day Balloon Count. It's Fair Day at school! Leo stands at the main entrance gate with a clipboard. He starts counting balloons: 1, 2, 3... all the way past 100 to 142!",
  },
  {
    file: 'story_p2.mp3',
    text: "Understanding Place Value. Numbers up to two hundred are made of Hundreds, Tens, and Ones. In the number 142, each digit tells us the exact value of its position!",
  },
  {
    file: 'story_p3.mp3',
    text: "Base-Ten Blocks. We can build 142 using place-value blocks: 1 blue hundred flat, 4 green ten rods, and 2 yellow unit cubes.",
  },
  {
    file: 'story_p4.mp3',
    text: "Number in Words. Sarah writes the balloon count on her classroom easel in words: one hundred forty-two. Every 3-digit number has standard form and word form!",
  },
  {
    file: 'story_p5.mp3',
    text: "Comparing Stickers. Leo has collected 168 star stickers at the fair games booth. Emma has collected 154 star stickers. Who collected MORE stickers?",
  },
  {
    file: 'story_p6.mp3',
    text: "Greater Than Symbol. 168 is GREATER THAN 154! First we compare Hundreds. Next we compare Tens: 6 tens is greater than 5 tens, so 168 is greater!",
  },
  {
    file: 'story_p7.mp3',
    text: "Ordering Numbers. Now let's order all the numbers from smallest to greatest: 142, 154, and 168! Great job! Now you've mastered numbers up to two hundred.",
  },
  {
    file: 'station_0.mp3',
    text: "Hop along the path and count out loud as you go!",
  },
  {
    file: 'station_1.mp3',
    text: "Drag the blocks to build the target number. Hundreds first, then tens, then ones!",
  },
  {
    file: 'station_2.mp3',
    text: "Look at both numbers. Which symbol goes in the middle: greater than, less than, or equal to?",
  },
  {
    file: 'station_3.mp3',
    text: "Drag the number cards into order. Read the instructions carefully!",
  },
  {
    file: 'correct.mp3',
    text: "Amazing! You got it right! You are a Numbers to two hundred superstar!",
  },
  {
    file: 'incorrect.mp3',
    text: "Not quite! Let's look at the numbers again.",
  },
  {
    file: 'reflect.mp3',
    text: "What a journey today! Can you write a number between 100 and 200 and tell me its place value?",
  },
];

async function generateAudio() {
  console.log('Generating ElevenLabs AI offline MP3 audio files...');

  for (const item of NARRATIONS) {
    const filePath = path.join(audioDir, item.file);
    console.log(`Generating ${item.file}...`);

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
        const errText = await response.text();
        console.error(`Failed ${item.file}:`, response.status, errText);
        continue;
      }

      const buffer = Buffer.from(await response.arrayBuffer());
      fs.writeFileSync(filePath, buffer);
      console.log(`Successfully saved ${item.file} (${buffer.length} bytes)`);
    } catch (err) {
      console.error(`Error generating ${item.file}:`, err);
    }
  }

  console.log('Finished generating ElevenLabs audio files!');
}

generateAudio();
