import { GoogleGenAI } from '@google/genai';
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { CacheService } from './cache';

const s3 = new S3Client({ region: process.env.AWS_REGION || 'eu-central-1' });

// Initialize the new SDK
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// STEP 1: Configure the model with 2M token window
const MODEL_NAME = 'gemini-1.5-pro-002';

export class BrainService {
  /**
   * STEP 3: Potok przetwarzania PDF z S3 do Gemini
   */
  static async processPdfFromS3(bucket: string, key: string) {
    const command = new GetObjectCommand({ Bucket: bucket, Key: key });
    const s3Response = await s3.send(command);
    const byteArray = await s3Response.Body?.transformToByteArray();
    
    if (!byteArray) throw new Error("Failed to read PDF from S3");

    const base64Data = Buffer.from(byteArray).toString('base64');
    
    return {
      inlineData: {
        data: base64Data,
        mimeType: 'application/pdf'
      }
    };
  }

  static maxDailyTokens = 2000000;
  static usedTokens = 0;

  /**
   * STEP 2: Source Grounding Protocol
   * Validates facts against Google Search to prevent hallucination when analyzing PDFs
   */
  static async generateGroundedResponse(prompt: string, documentIds: string[], notebookId?: string) {
    // STEP 1: Pre-processing (Computation Lag Optimization)
    const cleanedPrompt = prompt.replace(/\s+/g, ' ').trim();

    // STEP 2: Token Quota
    BrainService.usedTokens += cleanedPrompt.length;
    if (BrainService.usedTokens > BrainService.maxDailyTokens) throw new Error("Token Quota Exceeded");
    if (notebookId) {
      const cached = await CacheService.getCachedAnswer(notebookId, cleanedPrompt);
      if (cached) return cached;
    }

    const parts: any[] = [{ text: cleanedPrompt }];
    for (const docId of documentIds) {
      parts.push({ fileData: { mimeType: 'application/pdf', fileUri: docId } });
    }

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [
        {
          role: 'user',
          parts: parts,
        }
      ],
      config: {
        // Enforce Source Grounding
        tools: [{ googleSearch: {} }],
        temperature: 0.2, // Low temp for analytical strictness
        safetySettings: [
          { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_ONLY_HIGH" },
          { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_ONLY_HIGH" },
          { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_ONLY_HIGH" },
          { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" }
        ]
      }
    });
    
    if (notebookId && response.text) {
      await CacheService.setCachedAnswer(notebookId, cleanedPrompt, response.text);
    }
    return response.text;
  }

  /**
   * STEP 3: "Quantum Solver" - Vision-to-Math logic
   */
  static async quantumSolve(imageBlobB64: string) {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [
        {
          role: 'user',
          parts: [
            { text: 'Analyze this mathematical equation/derivation and provide a step-by-step rigorous solution in structured Markdown/LaTeX format.' },
            {
              inlineData: {
                data: imageBlobB64,
                mimeType: 'image/png' // Assuming Skia snapshots are PNG
              }
            }
          ]
        }
      ]
    });
    return response.text;
  }

  /**
   * STEP 4: "Prof-Predictor" Analysis Logic
   */
  static async predictExamQuestions(pdfDataUri: string, pressureMetricsText: string) {
    const prompt = `
      Analyze the attached PDF and the telemetry logic below.
      Telemetry indicates regions of high S-Pen pressure (user found it difficult/important):
      ${pressureMetricsText}
      
      Based on the PDF contents and these high-stress areas, generate the TOP 3 most likely examination questions.
    `;

    return this.generateGroundedResponse(prompt, [pdfDataUri]);
  }

  /**
   * STEP 4 (Roadmap 13): Semantic Tagging
   */
  static async suggestTagsForNotebook(pdfDataUri: string) {
    const prompt = `
      Analyze the attached academic document and generate up to 5 semantic, high-level tags.
      Return the tags as a comma-separated list. Focus on core concepts (e.g., 'Quantum Mechanics', 'Linear Algebra').
    `;
    return this.generateGroundedResponse(prompt, [pdfDataUri]);
  }
}
