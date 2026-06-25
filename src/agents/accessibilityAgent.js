import { askGemini } from "./geminiClient";

export const accessibilityAgent = async (code) => {
const prompt = `
You are a senior React accessibility engineer.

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
Good accessibility with little or no concern.

70-89:
Minor accessibility improvements recommended.

50-69:
Moderate accessibility concerns.

30-49:
Significant accessibility issues.

0-29:
Critical accessibility failures.

IMPORTANT RULES:

- Do NOT invent issues.
- Do NOT assume future UI requirements.
- Do NOT require ARIA attributes unless relevant.
- Do NOT require keyboard navigation unless interactive elements exist.
- Do NOT require labels unless form fields exist.
- Do NOT require alt text unless images exist.
- Empty issue list is acceptable.
- If code contains only static content, accessibility score should usually be high (90+).

Analyze ONLY accessibility concerns visible in the code.

Code:
${code}
`;
  const res = await askGemini(prompt);

  const cleaned = res.replace(/```json|```/g, "").trim();

  const parsed = JSON.parse(cleaned);

  return {
  score: Number(parsed.score ?? 50), // fallback not 0
  issues: Array.isArray(parsed.issues) ? parsed.issues : [],
  recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
};
};