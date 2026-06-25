export default function ScoreDashboard({ result }) {
  if (!result) return null;

  const getColor = (score) => {
    if (score >= 80) return "text-green-400";
    if (score >= 50) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="mt-8 space-y-6">

      {/* FINAL SCORE */}
      <div className="bg-gray-800 p-6 rounded-xl text-center">
        <h2 className="text-xl font-bold mb-2">🧠 Final Score</h2>
        <p className={`text-4xl font-bold ${getColor(result.finalScore)}`}>
          {result.finalScore}/100
        </p>
      </div>

      {/* GRID CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* PERFORMANCE */}
        <div className="bg-gray-800 p-4 rounded-xl">
          <h3 className="font-bold text-lg mb-2">
            ⚡ Performance ({result.performance.score}/100)
          </h3>
          <ul className="list-disc ml-5 text-sm space-y-1 text-gray-300">
            {result.performance.issues.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </div>

        {/* ACCESSIBILITY */}
        <div className="bg-gray-800 p-4 rounded-xl">
          <h3 className="font-bold text-lg mb-2">
            ♿ Accessibility ({result.accessibility.score}/100)
          </h3>
          <ul className="list-disc ml-5 text-sm space-y-1 text-gray-300">
            {result.accessibility.issues.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </div>

        {/* ARCHITECTURE */}
        <div className="bg-gray-800 p-4 rounded-xl">
          <h3 className="font-bold text-lg mb-2">
            🏗️ Architecture ({result.architecture.score}/100)
          </h3>
          <ul className="list-disc ml-5 text-sm space-y-1 text-gray-300">
            {result.architecture.issues.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </div>

        {/* CODE QUALITY */}
        <div className="bg-gray-800 p-4 rounded-xl">
          <h3 className="font-bold text-lg mb-2">
            🧹 Code Quality ({result.codeQuality.score}/100)
          </h3>
          <ul className="list-disc ml-5 text-sm space-y-1 text-gray-300">
            {result.codeQuality.issues.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}