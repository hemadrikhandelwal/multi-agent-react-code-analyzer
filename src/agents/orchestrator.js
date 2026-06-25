import { performanceAgent } from "./performanceAgent";
import { accessibilityAgent } from "./accessibilityAgent";
import { architectureAgent } from "./architectureAgent";
import { codeQualityAgent } from "./codeQualityAgent";
import { improvementAgent } from "./improvedAgents";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const runCodeAnalysis = async (code, onProgress, setTimeline) => {
  if (!code) {
    throw new Error("No code provided");
  }

  console.log("🚀 Orchestrator started");

  const getScore = (agent) => {
    if (!agent) return 0;
    if (typeof agent.score === "number") return agent.score;
    if (typeof agent.score === "string") return parseInt(agent.score) || 0;
    return 0;
  };

  const addStep = (msg) => {
    setTimeline((prev) => [...prev, msg]);
  };

  // STEP 1 - Performance
  addStep?.("Performance Agent started ");
  onProgress?.("⚡ Analyzing Performance...");
  const performance = await performanceAgent(code);
  addStep("✅ Performance Agent Completed");

  // STEP 2 - Accessibility
  addStep("♿ Accessibility Agent Started");
  onProgress?.("♿ Checking Accessibility...");

  const accessibility = await accessibilityAgent(code);

  addStep("✅ Accessibility Agent Completed");

  // STEP 3 - Architecture
  addStep("🏗️ Architecture Agent Started");
  onProgress?.("🏗️ Evaluating Architecture...");

  const architecture = await architectureAgent(code);

  addStep("✅ Architecture Agent Completed");

  // STEP 4 - Code Quality
  addStep("🧹 Code Quality Agent Started");
  onProgress?.("🧹 Reviewing Code Quality...");

  const codeQuality = await codeQualityAgent(code);

  addStep("✅ Code Quality Agent Completed");

  addStep("🤖 Improvement Agent Started");
  onProgress?.("📦 Generating Improved Code...");

  const improvedCode = await improvementAgent(code, {
    performance,
    accessibility,
    architecture,
    codeQuality,
  });

  addStep("✅ Improvement Agent Completed");

  const finalScore = Math.round(
    (getScore(performance) +
      getScore(accessibility) +
      getScore(architecture) +
      getScore(codeQuality)) /
      4,
  );

  addStep("🎉 Analysis Complete");

  return {
    performance,
    accessibility,
    architecture,
    codeQuality,
    finalScore,
    improvedCode,
  };
};
