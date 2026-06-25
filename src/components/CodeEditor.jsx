import React, { useState } from "react";
import Editor from "@monaco-editor/react";

const CodeEditor = ({ onAnalyze }) => {
  const [code, setCode] = useState(`function App() {
  return (
    <div>
      Hello React
    </div>
  );
}`);

  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);

    try {
      await onAnalyze(code);
    } catch (err) {
      console.error("Analysis failed:", err);
    }

    setLoading(false);
  };

  return (
    <div className="w-full h-full flex flex-col gap-4">
      
      {/* Monaco Editor */}
      <div className="border rounded-lg overflow-hidden shadow-md">
        <Editor
          height="400px"
          defaultLanguage="javascript"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            wordWrap: "on",
          }}
        />
      </div>

      {/* Button + Loading */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze Code"}
        </button>

        {loading && (
          <span className="text-sm text-gray-500 animate-pulse">
            AI agents are thinking...
          </span>
        )}
      </div>
    </div>
  );
};

export default CodeEditor;