import { NextResponse } from "next/server";
import { CHATBOT_QA } from "@/data/chatbotQA";

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 2000;

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
}

function isChatMessage(value: unknown): value is ChatMessage {
  if (typeof value !== "object" || value === null) return false;
  const message = value as Record<string, unknown>;
  return (
    (message.role === "user" || message.role === "assistant") &&
    typeof message.text === "string" &&
    message.text.trim().length > 0 &&
    message.text.length <= MAX_MESSAGE_LENGTH
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "The AI assistant is not configured yet. Please try again later." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const messages = (body as { messages?: unknown } | null)?.messages;
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > MAX_MESSAGES ||
    !messages.every(isChatMessage) ||
    messages[messages.length - 1].role !== "user"
  ) {
    return NextResponse.json({ error: "Invalid chat messages." }, { status: 400 });
  }

  const portfolioFacts = CHATBOT_QA.map(
    ({ question, answer }) => `${question} ${answer}`
  ).join("\n");

  try {
    const response = await fetch(GEMINI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{
            text: `You are the portfolio assistant for Sadew Upendra. Answer questions about Sadew using the portfolio facts below. Respond naturally in your own words rather than copying the sample answers verbatim, and refer to Sadew in the third person ("he" / "Sadew"). Keep answers concise and conversational. When listing multiple items (like projects or skills), format them cleanly with each item on a new line starting with "• " rather than using markdown symbols like **, *, or #. Do not invent personal details, qualifications, or experience. If the facts don't cover a question, say so and suggest contacting Sadew through the portfolio. For unrelated questions, briefly redirect to Sadew's portfolio.\n\nPortfolio facts:\n${portfolioFacts}`,
          }],
        },
        contents: messages.map((message) => ({
          role: message.role === "assistant" ? "model" : "user",
          parts: [{ text: message.text }],
        })),
        generationConfig: { maxOutputTokens: 512, temperature: 0.7 },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      console.error("Gemini request failed with status:", response.status);
      return NextResponse.json(
        { error: "The AI assistant is temporarily unavailable. Please try again." },
        { status: 502 }
      );
    }

    const result: GeminiResponse = await response.json();
    const reply = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim();

    if (!reply) {
      console.error("Gemini returned no text candidate.");
      return NextResponse.json(
        { error: "The AI assistant couldn't generate a reply. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error(
      "Gemini request error:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      { error: "The AI assistant is temporarily unavailable. Please try again." },
      { status: 502 }
    );
  }
}
