import { useEffect, useRef, useState, type FormEvent } from "react";
import { Mic, MicOff, PhoneOff, Send, Trash2, Volume2 } from "lucide-react";
import type { LanguageOption } from "../data/henriqueProfile";
import type {
  ConnectionState,
  TranscriptEntry,
  VoicePersona,
} from "../hooks/useVoiceAssistant";

interface VoiceStudioProps {
  languageOption: LanguageOption;
  voice: VoicePersona;
  connectionState: ConnectionState;
  isMuted: boolean;
  isAssistantSpeaking: boolean;
  audioLevel: number;
  errorMessage: string | null;
  transcript: TranscriptEntry[];
  onConnect: (initialPrompt?: string) => void;
  onDisconnect: () => void;
  onToggleMute: () => void;
  onSendText: (text: string) => void;
  onClearTranscript: () => void;
}

export function VoiceStudio({
  languageOption,
  voice,
  connectionState,
  isMuted,
  isAssistantSpeaking,
  audioLevel,
  errorMessage,
  transcript,
  onConnect,
  onDisconnect,
  onToggleMute,
  onSendText,
  onClearTranscript,
}: VoiceStudioProps) {
  const [draftText, setDraftText] = useState("");
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);
  const { uiLabels } = languageOption;

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [transcript]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draftText.trim()) return;
    onSendText(draftText);
    setDraftText("");
  };

  const isLive = connectionState === "connected";
  const isConnecting = connectionState === "connecting";

  const statusText = isConnecting
    ? uiLabels.connecting
    : isLive
      ? isAssistantSpeaking
        ? uiLabels.speaking
        : isMuted
          ? uiLabels.muted
          : uiLabels.listening
      : `${uiLabels.voiceLabel} · ${voice} · ${languageOption.nativeName}`;

  const ringScale = isLive ? 1 + audioLevel * 0.22 : 1;
  const outerRingScale = isLive ? 1 + audioLevel * 0.36 : 1;

  return (
    <div className="h-full bg-[#FFFDFC] border border-[#E8D6D1] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
      {/* Top status bar inside studio */}
      <div className="flex items-center justify-between gap-4 border-b border-[#F1E4E0] pb-4">
        <div className="flex items-center gap-2.5 min-w-0">
          {isLive && (
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isAssistantSpeaking
                  ? "bg-[#A45D6D]"
                  : isMuted
                    ? "bg-[#B8A3A7]"
                    : "bg-[#8F5B68]"
              }`}
              aria-hidden="true"
            />
          )}
          <span className="text-xs font-medium tracking-wide text-[#6E5A5E] truncate">
            {statusText}
          </span>
        </div>
        <span className="text-xs text-[#8C767A] whitespace-nowrap shrink-0">
          {languageOption.label}
        </span>
      </div>

      {/* Organic minimalist voice visualizer */}
      <div className="flex flex-col items-center justify-center py-4 gap-6">
        <div className="relative w-44 h-44 flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-full border border-[#E8D6D1] bg-[#FBF4F2] transition-transform duration-150 ease-out"
            style={{
              transform: `scale(${outerRingScale})`,
              opacity: isLive ? 0.85 : 0.55,
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-4 rounded-full border border-[#DFC4BD] bg-[#F6EAE7] transition-transform duration-150 ease-out"
            style={{
              transform: `scale(${ringScale})`,
              opacity: isLive ? 0.95 : 0.7,
            }}
            aria-hidden="true"
          />
          <svg
            viewBox="0 0 120 120"
            className="relative w-24 h-24 text-[#A45D6D]"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="46"
              fill="#FFFDFC"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
            {isLive ? (
              <g
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              >
                {[38, 46, 54, 60, 66, 74, 82].map((x, idx) => {
                  const weight = 1 - Math.abs(idx - 3) * 0.2;
                  const amp = isAssistantSpeaking
                    ? 8 + audioLevel * 18 * weight
                    : isMuted
                      ? 2
                      : 5 + audioLevel * 14 * weight;
                  return (
                    <line
                      key={x}
                      x1={x}
                      y1={60 - amp}
                      x2={x}
                      y2={60 + amp}
                    />
                  );
                })}
              </g>
            ) : (
              <g
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                fill="none"
              >
                <path d="M44 60 C48 48, 54 48, 60 60 C66 72, 72 72, 76 60" />
                <circle cx="60" cy="60" r="2.2" fill="currentColor" />
              </g>
            )}
          </svg>
        </div>

        {/* Primary voice action controls */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {!isLive ? (
            <button
              type="button"
              onClick={() => onConnect()}
              disabled={isConnecting}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#A45D6D] hover:bg-[#8D4B5A] disabled:opacity-60 text-[#FFFDFC] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A45D6D]"
            >
              <Mic className="w-4 h-4" aria-hidden="true" />
              {isConnecting ? uiLabels.connecting : uiLabels.startVoice}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onToggleMute}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A45D6D] ${
                  isMuted
                    ? "bg-[#F6ECE9] border-[#D9B8B0] text-[#2B1F22]"
                    : "bg-[#FFFDFC] border-[#E8D6D1] text-[#2B1F22] hover:bg-[#FCF7F5]"
                }`}
              >
                {isMuted ? (
                  <MicOff className="w-4 h-4 text-[#A45D6D]" aria-hidden="true" />
                ) : (
                  <Mic className="w-4 h-4 text-[#A45D6D]" aria-hidden="true" />
                )}
                {isMuted ? uiLabels.unmuteMic : uiLabels.muteMic}
              </button>

              <button
                type="button"
                onClick={onDisconnect}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B1F22] hover:bg-[#3F2F33] text-[#FFFDFC] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2B1F22]"
              >
                <PhoneOff className="w-4 h-4" aria-hidden="true" />
                {uiLabels.stopVoice}
              </button>
            </>
          )}
        </div>

        <p className="text-xs text-[#6E5A5E] text-center max-w-sm leading-relaxed">
          {uiLabels.readyHint}
        </p>

        {errorMessage && (
          <div
            role="alert"
            className="w-full rounded-xl bg-[#FAEDEB] border border-[#DFB9B3] px-4 py-3 text-xs text-[#7B333C]"
          >
            {errorMessage}
          </div>
        )}
      </div>

      {/* Suggested spoken questions */}
      <div className="space-y-3 border-t border-[#F1E4E0] pt-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#6E5A5E] flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 text-[#A45D6D]" aria-hidden="true" />
            Questions suggérées
          </span>
          {transcript.length > 0 && (
            <button
              type="button"
              onClick={onClearTranscript}
              className="inline-flex items-center gap-1 text-xs text-[#8C767A] hover:text-[#2B1F22] transition-colors cursor-pointer"
            >
              <Trash2 className="w-3 h-3" aria-hidden="true" />
              Effacer
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {languageOption.sampleQuestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => onSendText(question)}
              disabled={isConnecting}
              className="text-left px-3.5 py-2 rounded-lg bg-[#FCF7F5] hover:bg-[#F6ECE9] border border-[#ECE0DC] text-xs text-[#2B1F22] transition-colors cursor-pointer disabled:opacity-60"
            >
              {question}
            </button>
          ))}
        </div>

        {/* Optional typed prompt */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder={uiLabels.askPlaceholder}
            className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg bg-[#FCF7F5] border border-[#E8D6D1] text-sm text-[#2B1F22] placeholder:text-[#968185] focus:outline-none focus:border-[#A45D6D]"
          />
          <button
            type="submit"
            disabled={isConnecting || !draftText.trim()}
            aria-label={uiLabels.sendText}
            className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-lg bg-[#F6ECE9] hover:bg-[#EEDCD7] text-[#2B1F22] border border-[#E8D6D1] disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4 text-[#A45D6D]" aria-hidden="true" />
          </button>
        </form>

        {/* Live transcript */}
        {transcript.length > 0 && (
          <div className="mt-3 max-h-44 overflow-y-auto space-y-2.5 rounded-xl bg-[#FCF7F5] border border-[#ECE0DC] p-3.5">
            {transcript.map((entry) => (
              <div key={entry.id} className="text-xs leading-relaxed">
                <div className="flex items-center gap-2 text-[#8C767A] mb-0.5">
                  <span className="font-medium text-[#2B1F22]">
                    {entry.speaker === "assistant" ? "Assistante" : "Vous"}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{entry.timestamp}</span>
                </div>
                <p className="text-[#453639]">{entry.text}</p>
              </div>
            ))}
            <div ref={transcriptEndRef} />
          </div>
        )}
      </div>
    </div>
  );
}
