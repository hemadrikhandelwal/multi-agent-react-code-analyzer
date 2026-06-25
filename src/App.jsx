import { useState } from "react";
import CodeEditor from "./components/CodeEditor";
import ScoreDashboard from "./components/ScoreDashboard";
import { runCodeAnalysis } from "./agents/orchestrator";
import DiffViewer from "./components/DiffViewer";
import AgentTimeline from "./components/AgentTimeline";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const [result, setResult] = useState(null);
  const [originalCode, setOriginalCode] = useState("");
  const [timeline, setTimeline] = useState([]);

const handleAnalyze = async (code) => {
  try {
    setLoading(true);

    setResult(null);
    setProgress("");
    setTimeline([]);

    const data = await runCodeAnalysis(
      code,
      setProgress,
      setTimeline
    );

    setResult(data);
    setOriginalCode(code);
  } catch (err) {
    console.error("Analysis failed:", err);
    setProgress("❌ Analysis failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">
        React Code Analyzer
      </h1>

      <CodeEditor onAnalyze={handleAnalyze} />
      <AgentTimeline steps = {timeline}/>

      {loading && (
        <p className="mt-4 text-yellow-400 animate-pulse">
          {progress}
        </p>
      )}

      {result && (
        <div className="mt-6">
          <ScoreDashboard result={result} />
        </div>
      )}

      {result?.improvedCode && (
  <DiffViewer
    oldCode={originalCode}
    newCode={result.improvedCode}
  />
)}
    </div>
  );
}