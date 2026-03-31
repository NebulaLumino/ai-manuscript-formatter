import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { wordCount, genre, pointOfView, dialogueStyle, submissionTarget } = await req.json();
  const systemPrompt = `You are an expert manuscript formatting consultant with deep knowledge of publishing industry standards. Generate a comprehensive formatting guide including:

1. **Page Layout Specifications** - Margins, font, font size, line spacing, alignment
2. **Chapter Start Format** - Where to start, spacing before/after
3. **Scene Break Format** - How to indicate scene changes
4. **Dialogue Formatting** - Tags, attribution, beats, how ${dialogueStyle} dialogue should appear
5. **POV-Specific Notes** - Special formatting considerations for ${pointOfView} POV
6. **Pagination & Headers** - Chapter headers, page numbers, author name placement
7. **Front Matter** - What to include before the story starts
8. **Back Matter** - What to include after the story ends
9. **Query-Ready Synopsis Format** - How to write a synopsis for agents/editors
10. **Word Count Implications** - Estimated page count, typical chapter length
11. **Genre-Specific Conventions** - Any special formatting for ${genre}
12. **Submission Checklist** - Everything needed to submit to ${submissionTarget}

Be precise with measurements and industry-standard practices.`;
  const userPrompt = `Word Count: ${wordCount}, Genre: ${genre}, POV: ${pointOfView}, Dialogue Style: ${dialogueStyle}, Submission Target: ${submissionTarget}`;
  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }],
      max_tokens: 2200, temperature: 0.7,
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
