import { useState } from "react";

export default function ResumeInput({ onAnalyze }) {
  const [resumeText, setResumeText] = useState("");
  const [jobRole, setJobRole] = useState("");

  return (
    <div className="glass-card w-full max-w-2xl p-6 mt-10">
      <textarea
        className="w-full h-48 bg-transparent border border-white/20 rounded-lg p-3 outline-none placeholder:text-white/50"
        placeholder="Paste your resume here..."
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
      />

      <input
        type="text"
        className="w-full mt-4 bg-transparent border border-white/20 rounded-lg p-3 outline-none placeholder:text-white/50"
        placeholder="Job Role (e.g. Frontend Developer)"
        value={jobRole}
        onChange={(e) => setJobRole(e.target.value)}
      />

      <button
        className="neon-btn w-full mt-5"
        onClick={() => onAnalyze(resumeText, jobRole)}
      >
        Analyze Resume
      </button>
    </div>
  );
}
