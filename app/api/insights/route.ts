import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

export async function POST(req: NextRequest) {
  try {
    const { dataSummary, apiKey } = await req.json();

    if (!apiKey) {
      return NextResponse.json({ error: 'No API key provided.' }, { status: 400 });
    }

    const client = new Groq({ apiKey });

    const response = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 1024,
      messages: [
        {
          role: 'system',
          content: 'You are a business data analyst. Return only valid JSON arrays, no markdown, no explanation.',
        },
        {
          role: 'user',
          content: `Given this dataset summary, generate exactly 5 business insights.

${dataSummary}

Return ONLY a valid JSON array of 5 objects. Each object must have:
- "type": one of "trend", "warning", "info", "alert"
- "text": a specific insight sentence with actual numbers from the data (1-2 sentences max)

Start directly with [`,
        },
      ],
    });

    const raw = response.choices[0]?.message?.content || '[]';
    let insights;
    try {
      const cleaned = raw.replace(/```json|```/g, '').trim();
      insights = JSON.parse(cleaned.startsWith('[') ? cleaned : '[' + cleaned);
    } catch {
      insights = [{ type: 'info', text: raw.slice(0, 200) }];
    }

    return NextResponse.json({ insights });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}