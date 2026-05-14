import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { getOpenAIApiKey } from "@/lib/openai-key";

export async function POST(request: NextRequest) {
  const apiKey = getOpenAIApiKey(request);
  if (!apiKey) {
    return NextResponse.json(
      { error: "Send Authorization: Bearer <your OpenAI API key> on each request." },
      { status: 401 },
    );
  }

  let body: { voiceSamples?: string; deliverable?: string; model?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.voiceSamples?.trim() || !body.deliverable?.trim()) {
    return NextResponse.json(
      { error: "`voiceSamples` and `deliverable` are required." },
      { status: 400 },
    );
  }

  const client = new OpenAI({ apiKey });
  const model = body.model?.trim() || "gpt-4o-mini";

  const system = `You are Aura Brand Alchemy. Infer a concise voice system from examples, then produce the requested asset.
Return JSON with:
- voice_dna: { adjectives: string[], do: string[], dont: string[], signature_moves: string[] }
- lexicon: { prefer: string[], avoid: string[] }
- example_lines: string[] (3 on-brand micro-lines)
- deliverable: string (the actual copy requested, markdown)
- rationale: string (why choices fit the DNA)`;

  const user = `VOICE SAMPLES:\n${body.voiceSamples}\n\nDELIVERABLE BRIEF:\n${body.deliverable}`;

  try {
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.65,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    });
    const text = completion.choices[0]?.message?.content;
    if (!text) return NextResponse.json({ error: "Empty model response." }, { status: 502 });
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      return NextResponse.json({ raw: text }, { status: 200 });
    }
    return NextResponse.json({ result: parsed, model });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "OpenAI request failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
