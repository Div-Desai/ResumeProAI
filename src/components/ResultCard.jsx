export default function ResultCard({ result }) {
  return (
    <div className="glass-card w-full max-w-3xl p-6 mt-8 text-left">
      <h3 className="text-2xl font-bold mb-4">
        ATS Score: <span className="text-emerald-400">{result.score}/100</span>
      </h3>

      <h4 className="text-xl font-semibold mb-2">Suggested Improvements:</h4>
      <ul className="list-disc list-inside opacity-90 mb-5">
        {result.improvements.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <h4 className="text-xl font-semibold mb-2">AI-Optimized Resume:</h4>
      <pre className="whitespace-pre-wrap opacity-90 bg-white/5 p-4 rounded-lg border border-white/10">
        {result.rewrittenResume}
      </pre>
    </div>
  );
}
