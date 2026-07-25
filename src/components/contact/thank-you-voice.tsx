"use client";

import { useEffect } from "react";

const MESSAGE = "Thank you for your submission. We will get back in 3 business days.";

function pickFemaleVoice(voices: SpeechSynthesisVoice[]) {
  const femaleHints = ["female", "samantha", "victoria", "zira", "susan", "karen", "moira", "tessa", "fiona"];
  const englishVoices = voices.filter((voice) => voice.lang.toLowerCase().startsWith("en"));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  return (
    pool.find((voice) => femaleHints.some((hint) => voice.name.toLowerCase().includes(hint))) ??
    pool[0] ??
    null
  );
}

export function ThankYouVoice() {
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    const synth = window.speechSynthesis;
    let spoken = false;

    const speak = () => {
      if (spoken) return;
      spoken = true;

      const utterance = new SpeechSynthesisUtterance(MESSAGE);
      const voice = pickFemaleVoice(synth.getVoices());
      if (voice) {
        utterance.voice = voice;
      }
      utterance.pitch = 1.1;
      utterance.rate = 1;

      synth.cancel();
      synth.speak(utterance);
    };

    if (synth.getVoices().length > 0) {
      speak();
    } else {
      synth.addEventListener("voiceschanged", speak, { once: true });
    }

    return () => {
      synth.removeEventListener("voiceschanged", speak);
      synth.cancel();
    };
  }, []);

  return null;
}
