import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});



export default async function handler(req, res) {
if (req.method !== "POST") {
  return res.status(200).json({ status: "Calendar AI is running ✅" });
}


  const { events } = req.body;

  if (!events) {
    return res.status(400).json({ error: "No events provided" });
  }

  const prompt = `
Du bist ein KI-Assistent für mentale Gesundheit.
Analysiere diese Termine:
1. Ist der Tag überladen?
2. Wo sollten Pausen eingeplant werden?
3. Gib eine empathische Empfehlung.

Termine:
${JSON.stringify(events, null, 2)}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  res.status(200).json({
    result: response.choices[0].message.content,
  });
}
