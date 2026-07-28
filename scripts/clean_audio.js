import fs from 'fs';
import path from 'path';
import { audioMap } from '../src/utils/audioMap.js';

const audioDir = path.join(process.cwd(), 'public/assets/audio');
if (fs.existsSync(audioDir)) {
  const referenced = new Set(Object.values(audioMap));
  const files = fs.readdirSync(audioDir);
  files.forEach((file) => {
    const relPath = `/assets/audio/${file}`;
    if (!referenced.has(relPath)) {
      fs.unlinkSync(path.join(audioDir, file));
      console.log(`Removed orphaned audio file: ${file}`);
    }
  });
}
