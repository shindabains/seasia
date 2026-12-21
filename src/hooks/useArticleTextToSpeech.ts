"use client";

import { useCallback, useEffect, useRef, useState } from "react";

function stripHtml(html: string): string {
  if (typeof document === "undefined") {
    return html.replace(/<[^>]+>/g, " ");
  }
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}

/**
 * Listen / pause / resume for article HTML using the Web Speech API.
 * No periodic resume/pause while paused (that Chrome workaround caused speech
 * to restart every ~10s after pausing).
 */
export function useArticleTextToSpeech(contentHtml: string) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const speakRunIdRef = useRef(0);

  const syncState = useCallback(() => {
    if (typeof window === "undefined") return;
    const synth = window.speechSynthesis;
    setIsSpeaking(synth.speaking);
    setIsPaused(synth.paused);
  }, []);

  const speakPlain = useCallback(
    (plain: string) => {
      const synth = window.speechSynthesis;
      synth.cancel();

      const runId = ++speakRunIdRef.current;

      let started = false;
      const start = () => {
        if (started || runId !== speakRunIdRef.current) return;
        started = true;

        const utter = new SpeechSynthesisUtterance(plain);
        utter.rate = 1;
        utter.pitch = 1;
        utter.lang = navigator.language || "en-US";
        utter.onend = () => {
          syncState();
        };
        utter.onerror = () => {
          syncState();
        };
        synth.speak(utter);
        syncState();
      };

      if (synth.getVoices().length > 0) {
        start();
        return;
      }

      let timeoutId: number | null = null;

      const onVoices = () => {
        synth.removeEventListener("voiceschanged", onVoices);
        if (timeoutId !== null) window.clearTimeout(timeoutId);
        start();
      };

      synth.addEventListener("voiceschanged", onVoices);
      synth.getVoices();

      timeoutId = window.setTimeout(() => {
        synth.removeEventListener("voiceschanged", onVoices);
        start();
      }, 500);
    },
    [syncState],
  );

  const toggleListen = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    window.speechSynthesis.getVoices();

    const synth = window.speechSynthesis;

    if (synth.speaking && !synth.paused) {
      synth.pause();
      syncState();
      return;
    }

    if (synth.speaking && synth.paused) {
      synth.resume();
      syncState();
      return;
    }

    const plainText = stripHtml(contentHtml);
    if (!plainText.trim()) return;
    speakPlain(plainText);
  }, [contentHtml, speakPlain, syncState]);

  useEffect(() => {
    return () => {
      speakRunIdRef.current += 1;
      window.speechSynthesis.cancel();
    };
  }, []);

  return { isSpeaking, isPaused, toggleListen };
}
