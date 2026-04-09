import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export type QuizItem = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type FlashcardItem = {
  front: string;
  back: string;
  hint: string;
};

export async function generateFlashyContent(
  notes: string,
  mode: "quiz" | "flashcard",
  count: number = 10
) {
  const systemPrompt = `You are a strict AI assistant that generates educational content.
You must return a perfect JSON object. Do not include any text, prose, or markdown outside the JSON.
Mode: ${mode === "quiz" ? "Quiz" : "Flashcards"}.
Count: Generate exactly ${count} items.

${mode === "quiz" 
  ? `Schema: Return a JSON object with a key "data" containing an array of objects with:
    - question: string
    - options: array of 4 strings (starting with "A. ", "B. ", "C. ", "D. ")
    - correctIndex: number (0-3)
    - explanation: string`
  : `Schema: Return a JSON object with a key "data" containing an array of objects with:
    - front: string (The question or concept)
    - back: string (The detailed answer or explanation)
    - hint: string (A small clue or mnemonic)`
}`;

  const userPrompt = `Generate ${mode} for the following notes:\n\n${notes}`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) throw new Error("No content received from AI");

    const parsed = JSON.parse(content);
    return parsed.data as (QuizItem[] | FlashcardItem[]);
  } catch (error) {
    console.error("Error in generateFlashyContent:", error);
    throw new Error("Failed to generate content with AI");
  }
}
