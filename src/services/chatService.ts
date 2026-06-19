import type { ChatContext, ChatMessage, ChatResponse } from '../types/chat';
import { resolveSystemAnswer } from './chatEngine';

const API_BASE = import.meta.env.VITE_CHAT_API ?? '/api/chat';

export async function sendChatMessage(
  message: string,
  context: ChatContext,
  history: ChatMessage[],
): Promise<ChatResponse> {
  const trimmed = message.trim();
  if (!trimmed) {
    return { content: 'Please type a message.', source: 'system', confidence: 1 };
  }

  const systemAnswer = resolveSystemAnswer(trimmed, context);
  if (systemAnswer.confidence >= 0.65 && systemAnswer.content) {
    return systemAnswer;
  }

  try {
    const external = await fetchExternalAnswer(trimmed, context, history);
    if (external) return external;
  } catch {
    /* fall through */
  }

  if (systemAnswer.content && systemAnswer.confidence > 0) {
    return systemAnswer;
  }

  return {
    content: `I couldn't find a specific answer for that. Try asking about **PCMS features**, **your role's modules**, or rephrase your question. I can also answer general knowledge topics like procurement, contracts, or world facts.\n\n**Tip:** Use the quick question chips for instant answers!`,
    source: 'system',
    confidence: 0.3,
    suggestions: systemAnswer.suggestions,
  };
}

async function fetchExternalAnswer(
  message: string,
  context: ChatContext,
  history: ChatMessage[],
): Promise<ChatResponse | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        message,
        surface: context.surface,
        role: context.userRole,
        history: history.slice(-6).map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!res.ok) return null;

    const data = await res.json() as {
      success?: boolean;
      answer?: string;
      source?: ChatMessage['source'];
      suggestions?: string[];
    };

    if (data.success && data.answer) {
      return {
        content: data.answer,
        source: data.source ?? 'general',
        confidence: 0.75,
        suggestions: data.suggestions,
      };
    }
  } finally {
    clearTimeout(timeout);
  }

  return null;
}

export async function testChatConnection(): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'ping', test: true }),
    });
    const data = await res.json() as { success?: boolean; answer?: string };
    if (data.success) {
      return { ok: true, message: data.answer ?? 'API connected' };
    }
    return { ok: false, message: 'API returned unsuccessful response' };
  } catch {
    return { ok: true, message: 'Local knowledge engine active (PHP API offline — system Q&A still works)' };
  }
}
