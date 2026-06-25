import { askGemini } from "./geminiClient";

/**
 * Safely extracts JSON from messy LLM responses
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
      throw new Error("No JSON found in response");
    }

    const jsonString = cleaned.slice(start, end + 1);

    return JSON.parse(jsonString);
  } catch (error) {
    console.error("❌ Raw Architecture Response:", text);

    throw new Error("Failed to parse architecture agent response", {
      cause: error,
    });
  }
};

export const architectureAgent = async (code) => {
  const SAFE_CODE = code.slice(0, 3000);

  const prompt = `
You are a senior React architect.

Analyze the following React code for ARCHITECTURE issues only.

Focus ONLY on:
- prop drilling
- deeply nested components
- poor separation of concerns
- large components doing too much
- tight coupling between UI and logic
- missing reusable components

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
- Only JSON object

SCORING RULES:

- 90–100 → excellent architecture (clean separation, no prop drilling)
- 70–89 → minor issues (small prop passing, acceptable nesting)
- 50–69 → moderate issues (some prop drilling, needs improvement)
- 30–49 → poor architecture (deep nesting + heavy prop drilling)
- 0–29 → very poor architecture (large monolith, extreme coupling)

IMPORTANT RULES:

- Do NOT invent architecture problems.
- Do NOT assume future scalability requirements.
- Do NOT penalize small components.
- A component under 50 lines with simple state management is usually well architected.
- Prop passing through 1 level is NOT prop drilling.
- Prop drilling requires data being passed through multiple intermediate components.
- Empty issues list is acceptable.
- If the component is simple and appropriately structured, return a score above 90.
- Only reduce scores significantly when multiple architecture issues exist together.
- Do not confuse code quality issues with architecture issues.
- Do not suggest Context API, Redux, Zustand, or other state management libraries unless a real prop drilling problem exists.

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