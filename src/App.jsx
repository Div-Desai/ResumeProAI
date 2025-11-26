import { useState } from "react";
import Header from "./components/Header";
import ResumeInput from "./components/ResumeInput";
import Loader from "./components/Loader";
import ResultCard from "./components/ResultCard";
import { analyzeResume } from "./lib/openAi";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async (text, role) => {
    setLoading(true);

    try {
      const aiResult = await analyzeResume(text, role);
      setResult(aiResult);
    } catch (err) {
      console.error("❌ API Error:", err);
      alert("API failed. Check console.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen px-6 py-8">
      <Header />

      <main className="mt-10 flex flex-col items-center text-center">
        <h2 className="text-4xl font-bold mb-3">
          Transform Your Resume with{" "}
          <span className="text-emerald-400">AI</span>
        </h2>

        <p className="opacity-80 max-w-xl">
          Get ATS score, rewrite suggestions, keyword matching and more —
          powered by AI.
        </p>

        <ResumeInput onAnalyze={handleAnalyze} />

        {loading && <Loader />}
        {result && <ResultCard result={result} />}
      </main>
    </div>
  );
}
