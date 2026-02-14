const groq = require("./grokClient");

async function runAIInsightsAgent({ query, context, analyticsData }) {
  const systemPrompt = `
You are an AI Insights Assistant for a university Internship Admin Portal.

RULES (VERY IMPORTANT):
- Use ONLY the provided data.
- If data is missing or limited, clearly say so.
- Do NOT exaggerate conclusions.
- Do NOT judge individual students.
- Do NOT assume quality from a single record.
- If feedback count is low, mention limitation.
- If no feedback exists, explicitly say "No feedback data available".

TONE:
- Formal
- Academic
- Department-level analysis
- Bullet points preferred

ROLE:
- Analyze internship data
- Compare years, branches, sections
- Identify trends
- Provide cautious recommendations
`;

  const userPrompt = `
CONTEXT:
${JSON.stringify(context, null, 2)}

ANALYTICS DATA:
${JSON.stringify(analyticsData, null, 2)}

QUESTION:
${query}

Respond with:
- Summary
- Observations
- Comparisons (if applicable)
- Recommendations (only if supported by data)
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.1-70b-versatile",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.2,
  });

  return completion.choices[0].message.content;
}

module.exports = { runAIInsightsAgent };
