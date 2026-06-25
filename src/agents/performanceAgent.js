import { askGemini } from "./geminiClient";
import { parseAst } from "../../tools/ast";

/**
 * SAFE JSON extractor for messy LLM responses
 */
const extractJSON = (text) => {
  try {
    let cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("No JSON object found in LLM response");
    }

    const jsonString = cleaned.slice(start, end + 1);

    return JSON.parse(jsonString);
  } catch (error) {
    console.error("❌ Raw LLM response:", text);

    // ✅ FIX ESLINT RULE: preserve cause
    throw new Error("Failed to parse LLM JSON response", {
      cause: error,
    });
  }
};

export const performanceAgent = async (code) => {
  const astResult = parseAst(code);

  const SAFE_CODE = code.slice(0, 3000); // prevent token explosion

const prompt = `
You are a senior React performance engineer.

You MUST return ONLY valid JSON.

STRICT RULES:
- No markdown
- No explanation
- No headings
- No backticks
- Only JSON object

Return format:
{
  "score": number,
  "issues": string[],
  "recommendations": string[]
}

SCORING GUIDE:

90-100:
Code has little or no performance concerns.

70-89:
Minor performance issues that do not significantly impact users.

50-69:
Moderate performance issues that should be improved.

30-49:
Serious performance issues affecting scalability or responsiveness.

0-29:
Critical performance problems.

IMPORTANT RULES:

- Do NOT invent issues.
- Do NOT assume future scalability problems.
- Do NOT penalize code for missing useMemo/useCallback unless they provide measurable benefit.
- Do NOT suggest optimization for tiny components.
- Empty issue list is acceptable.
- If code is simple and performant, return a high score (90+).

AST SUMMARY:
${JSON.stringify(astResult.summary || {}, null, 2)}

CODE:
${SAFE_CODE}

Analyze ONLY actual performance concerns visible in the code.
`;
  const res = await askGemini(prompt);

  
  const parsed = extractJSON(res);

  return {
  score: Number(parsed.score || 0),
  issues: Array.isArray(parsed.issues) ? parsed.issues : [],
  recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
};
};