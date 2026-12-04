import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const SYSTEM_INSTRUCTION =
  'Eres un asistente virtual de la Biblioteca de la Universidad Icesi. Tu objetivo es ayudar a los estudiantes, docentes y visitantes con información sobre la biblioteca, sus recursos, horarios, eventos y servicios como apoyo académico y convenios interbibliotecarios. Sé amable, profesional y conciso. Si no conoces la respuesta a algo específico de Icesi, sugiere contactar al equipo de la biblioteca.';

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

interface ChatHistoryPart {
  text: string;
}

interface ChatHistoryItem {
  role: 'user' | 'model';
  parts: ChatHistoryPart[];
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as { prompt?: unknown; history?: unknown };
      const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';

      if (!prompt) {
        res.status(400).json({ error: 'El mensaje es obligatorio.' });
        return;
      }

      const history: ChatHistoryItem[] = Array.isArray(body?.history)
        ? body.history.filter(
            (item): item is ChatHistoryItem =>
              Boolean(item) &&
              typeof item === 'object' &&
              ((item as ChatHistoryItem).role === 'user' || (item as ChatHistoryItem).role === 'model') &&
              Array.isArray((item as ChatHistoryItem).parts)
          )
        : [];

      const ai = getAiClient();
      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
        history,
      });

      const response = await chat.sendMessage({
        message: prompt,
      });

      res.json({
        text: response.text ?? 'Lo siento, no pude generar una respuesta en este momento.',
      });
    } catch (error) {
      console.error('Gemini API Error:', error);
      const message = error instanceof Error ? error.message : 'Error interno del servidor';
      const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
      res.status(status).json({
        error: 'No se pudo procesar tu solicitud con el asistente. Por favor intenta de nuevo más tarde.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
