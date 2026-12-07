import { useCallback, useEffect, useRef, useState } from "react";
import type { LanguageCode } from "../data/henriqueProfile";

export type VoicePersona = "Kore" | "Zephyr";

export type ConnectionState = "idle" | "connecting" | "connected" | "error";

export interface TranscriptEntry {
  id: string;
  speaker: "user" | "assistant";
  text: string;
  timestamp: string;
}

function downsampleTo16k(buffer: Float32Array, sourceRate: number): Float32Array {
  if (sourceRate === 16000) return buffer;
  const ratio = sourceRate / 16000;
  const outputLength = Math.floor(buffer.length / ratio);
  const result = new Float32Array(outputLength);
  for (let i = 0; i < outputLength; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(Math.floor((i + 1) * ratio), buffer.length);
    let sum = 0;
    let count = 0;
    for (let j = start; j < end; j++) {
      sum += buffer[j];
      count++;
    }
    result[i] = count > 0 ? sum / count : 0;
  }
  return result;
}

function float32ToBase64Pcm16(floatBuffer: Float32Array): string {
  const pcm16 = new Int16Array(floatBuffer.length);
  for (let i = 0; i < floatBuffer.length; i++) {
    const clamped = Math.max(-1, Math.min(1, floatBuffer[i]));
    pcm16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  const bytes = new Uint8Array(pcm16.buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const pcm16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(pcm16.length);
  for (let i = 0; i < pcm16.length; i++) {
    float32[i] = pcm16[i] / 32768;
  }
  return float32;
}

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function useVoiceAssistant(language: LanguageCode, voice: VoicePersona) {
  const [connectionState, setConnectionState] = useState<ConnectionState>("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [isAssistantSpeaking, setIsAssistantSpeaking] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const inputAnalyserRef = useRef<AnalyserNode | null>(null);
  const outputAnalyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef<number>(0);
  const isMutedRef = useRef<boolean>(false);
  const connectionStateRef = useRef<ConnectionState>("idle");
  const rafRef = useRef<number | null>(null);
  const pendingPromptRef = useRef<string | null>(null);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    connectionStateRef.current = connectionState;
  }, [connectionState]);

  const stopQueuedOutput = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // Already stopped
      }
    }
    activeSourcesRef.current.clear();
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
    setIsAssistantSpeaking(false);
  }, []);

  const cleanupResources = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    stopQueuedOutput();

    if (processorRef.current) {
      processorRef.current.onaudioprocess = null;
      processorRef.current.disconnect();
      processorRef.current = null;
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }

    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }

    inputAnalyserRef.current = null;
    outputAnalyserRef.current = null;

    if (wsRef.current) {
      const ws = wsRef.current;
      wsRef.current = null;
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
    }

    setAudioLevel(0);
    setIsAssistantSpeaking(false);
  }, [stopQueuedOutput]);

  const appendTranscriptChunk = useCallback(
    (speaker: "user" | "assistant", chunk: string) => {
      if (!chunk) return;
      setTranscript((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.speaker === speaker) {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...last,
            text: last.text + chunk,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            speaker,
            text: chunk,
            timestamp: formatTime(),
          },
        ];
      });
    },
    []
  );

  const playAudioChunk = useCallback((base64Audio: string) => {
    const ctx = outputCtxRef.current;
    const analyser = outputAnalyserRef.current;
    if (!ctx || !analyser) return;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const float32 = base64Pcm16ToFloat32(base64Audio);
    const audioBuffer = ctx.createBuffer(1, float32.length, 24000);
    audioBuffer.getChannelData(0).set(float32);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(analyser);

    const now = ctx.currentTime;
    if (nextStartTimeRef.current < now) {
      nextStartTimeRef.current = now + 0.025;
    }

    const startAt = nextStartTimeRef.current;
    source.start(startAt);
    nextStartTimeRef.current = startAt + audioBuffer.duration;
    activeSourcesRef.current.add(source);
    setIsAssistantSpeaking(true);

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0) {
        setIsAssistantSpeaking(false);
      }
    };
  }, []);

  const startLevelMeter = useCallback(() => {
    const inputData = new Uint8Array(64);
    const outputData = new Uint8Array(64);

    const tick = () => {
      let peak = 0;
      if (outputAnalyserRef.current && activeSourcesRef.current.size > 0) {
        outputAnalyserRef.current.getByteFrequencyData(outputData);
        let sum = 0;
        for (let i = 0; i < outputData.length; i++) sum += outputData[i];
        peak = Math.max(peak, sum / (outputData.length * 140));
      } else if (inputAnalyserRef.current && !isMutedRef.current) {
        inputAnalyserRef.current.getByteFrequencyData(inputData);
        let sum = 0;
        for (let i = 0; i < inputData.length; i++) sum += inputData[i];
        peak = Math.max(peak, sum / (inputData.length * 120));
      }
      setAudioLevel(Math.min(1, peak));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const connect = useCallback(
    async (initialPrompt?: string) => {
      if (
        connectionStateRef.current === "connecting" ||
        connectionStateRef.current === "connected"
      ) {
        return;
      }

      setErrorMessage(null);
      setConnectionState("connecting");
      pendingPromptRef.current = initialPrompt ?? null;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            sampleRate: 16000,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        mediaStreamRef.current = stream;

        const inputCtx = new AudioContext({ sampleRate: 16000 });
        const outputCtx = new AudioContext({ sampleRate: 24000 });
        inputCtxRef.current = inputCtx;
        outputCtxRef.current = outputCtx;

        const inputAnalyser = inputCtx.createAnalyser();
        inputAnalyser.fftSize = 128;
        inputAnalyserRef.current = inputAnalyser;

        const outputAnalyser = outputCtx.createAnalyser();
        outputAnalyser.fftSize = 128;
        outputAnalyser.connect(outputCtx.destination);
        outputAnalyserRef.current = outputAnalyser;

        const micSource = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        const silentGain = inputCtx.createGain();
        silentGain.gain.value = 0;

        micSource.connect(inputAnalyser);
        inputAnalyser.connect(processor);
        processor.connect(silentGain);
        silentGain.connect(inputCtx.destination);
        processorRef.current = processor;

        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const wsUrl = `${protocol}//${window.location.host}/api/live?lang=${encodeURIComponent(
          language
        )}&voice=${encodeURIComponent(voice)}`;
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        processor.onaudioprocess = (event) => {
          if (
            isMutedRef.current ||
            connectionStateRef.current !== "connected" ||
            ws.readyState !== WebSocket.OPEN
          ) {
            return;
          }
          const rawFloat = event.inputBuffer.getChannelData(0);
          const downsampled = downsampleTo16k(rawFloat, inputCtx.sampleRate);
          const base64 = float32ToBase64Pcm16(downsampled);
          ws.send(JSON.stringify({ type: "audio", data: base64 }));
        };

        ws.onmessage = (event) => {
          try {
            const msg = JSON.parse(event.data as string) as {
              type: string;
              data?: string;
              text?: string;
              message?: string;
            };

            if (msg.type === "ready") {
              setConnectionState("connected");
              startLevelMeter();
              if (pendingPromptRef.current) {
                const textToSend = pendingPromptRef.current;
                pendingPromptRef.current = null;
                setTranscript((prev) => [
                  ...prev,
                  {
                    id: `${Date.now()}-init`,
                    speaker: "user",
                    text: textToSend,
                    timestamp: formatTime(),
                  },
                ]);
                ws.send(JSON.stringify({ type: "text", text: textToSend }));
              }
            } else if (msg.type === "audio" && msg.data) {
              playAudioChunk(msg.data);
            } else if (msg.type === "inputTranscript" && msg.text) {
              appendTranscriptChunk("user", msg.text);
            } else if (msg.type === "outputTranscript" && msg.text) {
              appendTranscriptChunk("assistant", msg.text);
            } else if (msg.type === "interrupted") {
              stopQueuedOutput();
            } else if (msg.type === "error") {
              setErrorMessage(
                msg.message ?? "Une erreur est survenue lors de la session vocale."
              );
              setConnectionState("error");
              cleanupResources();
            } else if (msg.type === "closed") {
              setConnectionState("idle");
              cleanupResources();
            }
          } catch {
            // Ignore malformed messages
          }
        };

        ws.onerror = () => {
          setErrorMessage("La connexion WebSocket avec le serveur vocal a échoué.");
          setConnectionState("error");
          cleanupResources();
        };

        ws.onclose = () => {
          if (connectionStateRef.current !== "error") {
            setConnectionState("idle");
          }
          cleanupResources();
        };
      } catch (err: unknown) {
        const msg =
          err instanceof Error && err.name === "NotAllowedError"
            ? "L'accès au microphone a été refusé. Veuillez l'autoriser dans votre navigateur."
            : err instanceof Error
              ? err.message
              : "Impossible d'accéder au microphone.";
        setErrorMessage(msg);
        setConnectionState("error");
        cleanupResources();
      }
    },
    [
      appendTranscriptChunk,
      cleanupResources,
      language,
      playAudioChunk,
      startLevelMeter,
      stopQueuedOutput,
      voice,
    ]
  );

  const disconnect = useCallback(() => {
    setConnectionState("idle");
    setErrorMessage(null);
    cleanupResources();
  }, [cleanupResources]);

  const sendTextMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      if (
        connectionStateRef.current === "connected" &&
        wsRef.current?.readyState === WebSocket.OPEN
      ) {
        setTranscript((prev) => [
          ...prev,
          {
            id: `${Date.now()}-user`,
            speaker: "user",
            text: trimmed,
            timestamp: formatTime(),
          },
        ]);
        wsRef.current.send(JSON.stringify({ type: "text", text: trimmed }));
      } else {
        await connect(trimmed);
      }
    },
    [connect]
  );

  const updateSessionLanguage = useCallback((nextLanguage: LanguageCode) => {
    if (
      connectionStateRef.current === "connected" &&
      wsRef.current?.readyState === WebSocket.OPEN
    ) {
      wsRef.current.send(JSON.stringify({ type: "language", language: nextLanguage }));
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const clearTranscript = useCallback(() => {
    setTranscript([]);
  }, []);

  useEffect(() => {
    return () => {
      cleanupResources();
    };
  }, [cleanupResources]);

  return {
    connectionState,
    isMuted,
    isAssistantSpeaking,
    audioLevel,
    errorMessage,
    transcript,
    connect,
    disconnect,
    sendTextMessage,
    updateSessionLanguage,
    toggleMute,
    clearTranscript,
  };
}
