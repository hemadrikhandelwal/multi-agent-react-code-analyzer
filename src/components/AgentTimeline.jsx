export default function AgentTimeline({ steps = [] }) {
  return (
    <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg mt-4">
      <h2 className="text-lg font-bold mb-3 text-white">
        🧠 AI Analysis Timeline
      </h2>

      <ul className="space-y-2">
        {steps.map((step, index) => (
          <li
            key={index}
            className="text-sm flex items-center gap-2 text-green-400"
          >
            ✔ {step}
          </li>
        ))}
      </ul>
    </div>
  );
}