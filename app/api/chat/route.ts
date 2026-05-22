import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

export async function POST(req: NextRequest) {
  try {
    const { message, history, dataSummary, apiKey } = await req.json();

    if (!apiKey) {
      return NextResponse.json({ reply: 'No API key provided. Please add your Groq API key in Settings.' }, { status: 200 });
    }

    const client = new Groq({ apiKey });

    const systemPrompt = `You are a helpful data analyst assistant. The user has uploaded a CSV dataset. Here is the complete dataset summary:

${dataSummary}

Answer questions concisely and accurately based on this data. Be specific — use actual numbers from the summary. If asked to compute something beyond what's in the summary, say so clearly. Format answers with bullet points or short paragraphs as appropriate.`;

    const response = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 1024,
      messages: [
        { role: 'system', content: systemPrompt },
        ...history.map((m: { role: string; content: string }) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })),
        { role: 'user', content: message },
      ],
    });

    const reply = response.choices[0]?.message?.content || 'No response.';
    return NextResponse.json({ reply });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ reply: `Error: ${msg}` }, { status: 200 });
  }
}