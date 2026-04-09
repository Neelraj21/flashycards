"use server";

import { redirect } from "next/navigation";
import { generateFlashyContent } from "@/lib/ai";
import PDFParser from "pdf2json";
import mammoth from "mammoth";

async function extractTextFromFile(file: File): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  if (file.type === "application/pdf") {
    return new Promise((resolve, reject) => {
      const pdfParser = new PDFParser(null, 1);
      pdfParser.on("pdfParser_dataError", (errData: any) => reject(errData.parserError));
      pdfParser.on("pdfParser_dataReady", () => {
        resolve(pdfParser.getRawTextContent());
      });
      pdfParser.parseBuffer(buffer);
    });
  } else if (
    file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } else if (file.type === "text/plain") {
    return buffer.toString("utf-8");
  }

  throw new Error("Unsupported file type");
}

export async function processAndGenerate(formData: FormData) {
  const text = formData.get("text") as string;
  const file = formData.get("file") as File | null;
  const mode = formData.get("mode") as "quiz" | "flashcard";
  const count = parseInt(formData.get("count") as string || "10");

  let contentToProcess = text;

  if (file && file.size > 0) {
    contentToProcess = await extractTextFromFile(file);
  }

  if (!contentToProcess || contentToProcess.trim().length === 0) {
    throw new Error("No content provided to generate cards");
  }

  const generatedData = await generateFlashyContent(contentToProcess, mode, count);

  // For this implementation, we pass the data via URL. 
  // In a real app, you'd save this to a database and pass the ID.
  const encodedData = encodeURIComponent(JSON.stringify(generatedData));
  
  if (mode === "quiz") {
    redirect(`/quiz?data=${encodedData}`);
  } else {
    redirect(`/flashcard?data=${encodedData}`);
  }
}
