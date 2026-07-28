import { useState, useRef, useCallback } from 'react';
import { getStaticAudioUrl } from '../utils/audioMap.js';

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const stopNarration = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  const playAudioUrl = useCallback((url) => {
    return new Promise((resolve) => {
      stopNarration();
      const audio = new Audio(url);
      audioRef.current = audio;
      setIsPlaying(true);

      audio.onended = () => {
        setIsPlaying(false);
        resolve(true);
      };

      audio.onerror = () => {
        setIsPlaying(false);
        resolve(false);
      };

      audio.play().catch(() => {
        setIsPlaying(false);
        resolve(false);
      });
    });
  }, [stopNarration]);

  const narrateText = useCallback((text) => {
    if (!text) return Promise.resolve(false);

    const cleanText = text
      .replace(/\*\*/g, '')
      .replace(/___/g, 'blank')
      .replace(/<[^>]*>/g, '')
      .trim();

    if (!cleanText) return Promise.resolve(false);

    // 1. Check pre-generated ElevenLabs offline MP3 audio map first!
    const staticUrl = getStaticAudioUrl(cleanText);
    if (staticUrl) {
      return playAudioUrl(staticUrl);
    }

    // 2. Native Offline Web Speech Synthesis for dynamic questions
    if ('speechSynthesis' in window) {
      return new Promise((resolve) => {
        stopNarration();

        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = 0.92;
        utterance.pitch = 1.05;

        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(
          (v) => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Zira') || v.name.includes('Karen'))
        ) || voices.find((v) => v.lang.startsWith('en'));

        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        utterance.onend = () => {
          setIsPlaying(false);
          resolve(true);
        };

        utterance.onerror = () => {
          setIsPlaying(false);
          resolve(false);
        };

        setIsPlaying(true);
        window.speechSynthesis.speak(utterance);
      });
    }

    return Promise.resolve(false);
  }, [playAudioUrl, stopNarration]);

  const narrate = useCallback(async (segments, enabled = true) => {
    if (!enabled) return;
    if (typeof segments === 'string') {
      await narrateText(segments);
    } else if (Array.isArray(segments)) {
      for (const seg of segments) {
        const textToSpeak = typeof seg === 'string' ? seg : seg.text;
        if (textToSpeak) {
          const ok = await narrateText(textToSpeak);
          if (!ok) break;
        }
      }
    }
  }, [narrateText]);

  return {
    isPlaying,
    narrate,
    stopNarration,
  };
}
