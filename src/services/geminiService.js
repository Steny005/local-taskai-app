const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent`;

function buildPrompt(transcript) {
  const now = new Date();
  const currentTime = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return `You are a scheduling assistant. The current time is ${currentTime}.

The user will describe their tasks for the day, in any order, sometimes with explicit times ("1 PM do X") and sometimes with no time at all.

Your job:
1. Treat any task with an explicit time as a FIXED anchor — it must keep that exact time.
2. For tasks with no time mentioned, estimate a realistic duration (e.g. quick errands ~15-20 min, calls ~10-15 min, focused work like assignments ~30-60 min, walks ~20-30 min) and slot them in a sensible order around the fixed anchors — starting from the current time if nothing else fixes the start.
3. Reorder tasks if needed so the whole day flows logically (e.g. don't schedule someone across town then back for no reason) — but respect the user's explicit sequencing hints ("come back and do X" implies X happens after the previous task).
4. EVERY task must have a real, specific time — never null, never "unscheduled".
5. Return ONLY a JSON array, no explanation, no markdown fences. Each item:
{"title": string, "time": "H:MM AM/PM", "priority": "High" | "Medium" | "Low"}

Order the array chronologically by time.

Transcript:
${transcript}`;
}

export async function parseTranscriptToTasks(transcript) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": API_KEY,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: buildPrompt(transcript) }] }],
    }),
  });

  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(`Gemini request failed: ${response.status}`);
  }

  const data = JSON.parse(responseText);
  let rawText = data.candidates[0].content.parts[0].text;
  rawText = rawText.replace(/```json|```/g, "").trim();
  return JSON.parse(rawText);
}