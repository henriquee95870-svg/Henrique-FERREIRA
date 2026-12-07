import "dotenv/config";
import express from "express";
import http from "http";
import path from "path";
import { WebSocketServer, WebSocket } from "ws";
import { GoogleGenAI, Modality, type LiveServerMessage } from "@google/genai";
import { createServer as createViteServer } from "vite";
import {
  buildAssistantSystemInstruction,
  type LanguageCode,
} from "./src/data/henriqueProfile.ts";

const VALID_LANGUAGES = new Set<LanguageCode>(["fr", "en", "es", "pt", "ht", "ko"]);
const VALID_VOICES = new Set<string>(["Kore", "Zephyr"]);

const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

type LiveSession = Awaited<ReturnType<typeof liveAi.live.connect>>;

function sendJson(ws: WebSocket, payload: Record<string, unknown>) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: "/api/live" });

  wss.on("connection", async (clientWs, req) => {
    if (!process.env.GEMINI_API_KEY) {
      sendJson(clientWs, {
        type: "error",
        message: "GEMINI_API_KEY est manquante dans la configuration du serveur.",
      });
      clientWs.close();
      return;
    }

    const url = new URL(req.url ?? "/api/live", "http://localhost");
    const rawLang = url.searchParams.get("lang") ?? "fr";
    const initialLang: LanguageCode = VALID_LANGUAGES.has(rawLang as LanguageCode)
      ? (rawLang as LanguageCode)
      : "fr";
    const rawVoice = url.searchParams.get("voice") ?? "Kore";
    const voiceName = VALID_VOICES.has(rawVoice) ? rawVoice : "Kore";

    let session: LiveSession | null = null;
    let isClosing = false;

    try {
      session = await liveAi.live.connect({
        model: "gemini-4-live",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: buildAssistantSystemInstruction(initialLang),
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            const content = message.serverContent;
            if (!content) return;

            if (content.inputTranscription?.text) {
              sendJson(clientWs, {
                type: "inputTranscript",
                text: content.inputTranscription.text,
              });
            }

            if (content.outputTranscription?.text) {
              sendJson(clientWs, {
                type: "outputTranscript",
                text: content.outputTranscription.text,
              });
            }

            for (const part of content.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                sendJson(clientWs, {
                  type: "audio",
                  data: part.inlineData.data,
                });
              }
            }

            if (content.interrupted) {
              sendJson(clientWs, { type: "interrupted" });
            }

            if (content.turnComplete) {
              sendJson(clientWs, { type: "turnComplete" });
            }
          },
          onerror: (err: unknown) => {
            const errMessage =
              err instanceof Error ? err.message : "Erreur de session vocale Gemini Live.";
            sendJson(clientWs, { type: "error", message: errMessage });
          },
          onclose: () => {
            if (!isClosing) {
              sendJson(clientWs, { type: "closed" });
            }
          },
        },
      });

      if (clientWs.readyState !== WebSocket.OPEN) {
        isClosing = true;
        session.close();
        return;
      }

      sendJson(clientWs, {
        type: "ready",
        language: initialLang,
        voice: voiceName,
      });
    } catch (err: unknown) {
      const errMessage =
        err instanceof Error
          ? err.message
          : "Impossible d'initialiser la connexion Gemini Live.";
      sendJson(clientWs, { type: "error", message: errMessage });
      clientWs.close();
      return;
    }

    clientWs.on("message", (raw) => {
      if (!session) return;
      try {
        const msg = JSON.parse(raw.toString()) as {
          type: string;
          data?: string;
          text?: string;
          language?: string;
        };

        if (msg.type === "audio" && typeof msg.data === "string") {
          session.sendRealtimeInput({
            audio: { data: msg.data, mimeType: "audio/pcm;rate=16000" },
          });
        } else if (msg.type === "text" && typeof msg.text === "string" && msg.text.trim()) {
          session.sendRealtimeInput({ text: msg.text.trim() });
        } else if (
          msg.type === "language" &&
          typeof msg.language === "string" &&
          VALID_LANGUAGES.has(msg.language as LanguageCode)
        ) {
          const nextLang = msg.language as LanguageCode;
          session.sendContextUpdate({
            systemInstruction: buildAssistantSystemInstruction(nextLang),
          });
        }
      } catch (err) {
        console.error("Invalid client message:", err);
      }
    });

    clientWs.on("close", () => {
      isClosing = true;
      try {
        session?.close();
      } catch {
        // Ignore close errors on already-closed sessions
      }
    });
  });

  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve("dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  server.listen(port, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
