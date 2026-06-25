import { askGemini } from "./geminiClient";

const extractJSON = (text) => {
  try {
    let cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("No JSON found");
    }

    const jsonString = cleaned.slice(start, end + 1);

    return JSON.parse(jsonString);
  } catch (error) {
    throw new Error("Failed to parse code quality response", {
      cause: error,
    });
  }
};

export const codeQualityAgent = async (code) => {
  const SAFE_CODE = code.slice(0, 3000);

const prompt = `
You are a senior React code reviewer.

Analyze CODE QUALITY only.

Return ONLY valid JSON:

{
  "score": number,
  "issues": string[],
  "recommendations": string[]
}

STRICT RULES:
- No markdown
- No explanation
- No extra text
- Only JSON

SCORING GUIDE:

90-100:
Clean, readable, maintainable code.

70-89:
Minor improvements possible.

50-69:
Moderate readability or maintainability concerns.

30-49:
Poor structure, duplication, or naming.

0-29:
Very difficult to maintain.

IMPORTANT RULES:

- Do NOT invent issues.
- Do NOT assume future requirements.
- Do NOT penalize small components.
- A short component with clear naming may legitimately score 95+.
- Empty issues list is acceptable.
- Do NOT confuse architecture issues with code quality issues.
- Do NOT suggest refactoring unless there is a clear readability or maintainability benefit.
- Only reduce score significantly when multiple code quality issues exist together.

Focus on:
- naming conventions
- readability
- function structure
- DRY principle violations
- unnecessary complexity
- messy JSX
- reusable patterns

CODE:
${SAFE_CODE}
`;

  const res = await askGemini(prompt);

  const parsed = extractJSON(res);

 return {
  score: Number(parsed.score || 0),
  issues: parsed.issues || [],
  recommendations: parsed.recommendations || [],
};
};