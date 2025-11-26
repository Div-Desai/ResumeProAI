export async function analyzeResume(resumeText, jobRole) {
  const apiKey = import.meta.env.VITE_OPENAI_KEY;

  if (!apiKey) {
    throw new Error(
      "❌ OpenAI API Key missing! Make sure .env is set correctly."
    );
  }

  const prompt = `
  You are an ATS resume evaluator. You MUST respond ONLY in valid JSON.
  Do NOT include explanations, markdown, or code fences.
  
  Analyze this resume for the job role: "${jobRole}"

  Return JSON in this EXACT format:
  {
    "score": number,
    "improvements": ["point1", "point2"],
    "rewrittenResume": "full improved resume here"
  }

  Resume:
  ${resumeText}
  `;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
    }),
  });

  const data = await response.json();
  const message = data.choices?.[0]?.message?.content?.trim();

  try {
    return JSON.parse(message);
  } catch (err) {
    console.error("❌ JSON Parse Failed! Raw response:", message);
    throw new Error("API returned invalid JSON. Check console.");
  }
}
