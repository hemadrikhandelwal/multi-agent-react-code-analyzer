import { askGemini } from "./geminiClient";

const extractCode = (text) => {
  return text
    .replace(/```jsx/g, "")
    .replace(/```javascript/g, "")
    .replace(/```js/g, "")
    .replace(/```/g, "")
    .trim();
};

export const improvementAgent = async (
  originalCode,
  analysis
) => {
  const prompt = `
You are a senior React engineer.

Improve the following React code.

Fix ONLY issues identified by the analysis.

Do not change functionality.

Return ONLY the improved React code.

PERFORMANCE:
${JSON.stringify(analysis.performance)}

ACCESSIBILITY:
${JSON.stringify(analysis.accessibility)}

ARCHITECTURE:
${JSON.stringify(analysis.architecture)}

CODE QUALITY:
${JSON.stringify(analysis.codeQuality)}

ORIGINAL CODE:
${originalCode}
`;

  const response = await askGemini(prompt);

  return extractCode(response);
};