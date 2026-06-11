"use client";

import { useEffect, useRef, useState } from "react";
import { FiMic, FiSend, FiSquare } from "react-icons/fi";
import Vapi from "@vapi-ai/web";
import { VoiceRecordingModal } from "./VoiceRecordingModal";

const VAPI_KEY = process.env.NEXT_PUBLIC_VAPI_API_KEY;
const VAPI_ASSISTANT = process.env.NEXT_PUBLIC_VAPI_BOT_ID;

const MAX_CHARS = 4000;

export function Composer({ onSend, onStop, streaming, disabled }) {
  const [value, setValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const vapiRef = useRef(null);
  const taRef = useRef(null);

  useEffect(() => {
    if (!VAPI_KEY) return;
    const v = new Vapi(VAPI_KEY);
    v.on("speech-start", () => setIsListening(true));
    v.on("speech-end", () => setIsListening(false));
    v.on("transcript", (d) => d?.transcript && setValue(d.transcript));
    vapiRef.current = v;
    return () => v.stop();
  }, []);

  // Autoresize textarea
  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "0px";
    ta.style.height = `${Math.min(ta.scrollHeight, 200)}px`;
  }, [value]);

  const submit = () => {
    const text = value.trim();
    if (!text || streaming || disabled) return;
    onSend(text);
    setValue("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const toggleMic = async () => {
    const v = vapiRef.current;
    if (!v || !VAPI_ASSISTANT) return;
    setVoiceOpen(true);
    if (isListening) v.stop();
    else await v.start(VAPI_ASSISTANT);
  };

  const closeVoice = () => {
    setVoiceOpen(false);
    if (isListening) vapiRef.current?.stop();
  };

  return (
    <>
      <div className="sticky bottom-0 z-20 border-t border-white/5 bg-gray-950/80 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex w-full max-w-3xl items-end gap-2 px-3 py-3 sm:px-4">
          <div className="flex flex-1 items-end gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 focus-within:border-blue-500/50 focus-within:ring-2 focus-within:ring-blue-500/20">
            <textarea
              ref={taRef}
              rows={1}
              value={value}
              maxLength={MAX_CHARS}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask HistoBot anything about history…"
              className="max-h-[200px] flex-1 resize-none bg-transparent text-[15px] text-white placeholder-gray-500 outline-none"
              disabled={disabled}
            />
            {VAPI_KEY && (
              <button
                type="button"
                onClick={toggleMic}
                className={`flex h-9 w-9 flex-none items-center justify-center rounded-full transition ${
                  isListening ? "bg-blue-500/20 text-blue-400" : "text-gray-400 hover:bg-white/5 hover:text-blue-400"
                }`}
                aria-label="Voice input"
              >
                <FiMic className="h-4 w-4" />
              </button>
            )}
          </div>

          {streaming ? (
            <button
              type="button"
              onClick={onStop}
              className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Stop generating"
            >
              <FiSquare className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={!value.trim() || disabled}
              className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-gray-500 disabled:shadow-none"
              aria-label="Send"
            >
              <FiSend className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <VoiceRecordingModal isOpen={voiceOpen} onClose={closeVoice} isListening={isListening} />
    </>
  );
}