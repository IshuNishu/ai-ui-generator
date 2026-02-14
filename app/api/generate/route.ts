
import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});


const allowed = ["Button", "Card", "Input", "Modal", "Navbar"];

function validate(node: any): boolean {
  if (!node) return false;
  if (!allowed.includes(node.type)) return false;
  if (node.children) {
    return node.children.every(validate);
  }
  return true;
}

export async function POST(req: Request) {
  const { prompt, currentUI } = await req.json();

  try {
    // ------------------
    // 1. PLANNER
    // ------------------
    const plannerPrompt = `
You are a deterministic UI planner.

Allowed components:
Button, Card, Input, Modal, Navbar

Rules:
- Use only allowed components.
- Return valid JSON only.
- No markdown.
- No explanation.
- Do not remove existing components unless asked.
- Modify the existing UI instead of replacing it.

Current UI:
${JSON.stringify(currentUI)}

User request:
${prompt}

Return a single JSON UI tree.
`;

    const plannerRes = await openai.chat.completions.create({
      model: "llama-3.1-8b-instant",

      messages: [
        { role: "system", content: "You are a deterministic UI planner." },
        { role: "user", content: plannerPrompt },
      ],
      temperature: 0,
    });

    let planText = plannerRes.choices[0].message.content || "{}";

    planText = planText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const plan = JSON.parse(planText);

    // ------------------
    // 2. VALIDATION
    // ------------------
    if (!validate(plan)) {
  console.log("Invalid plan from AI:", plan);

  // Fallback safe UI
  const safeUI = {
    type: "Card",
    children: [
      { type: "Input", props: { placeholder: "Email" } },
      { type: "Input", props: { placeholder: "Password" } },
      { type: "Button", props: { label: "Submit" } }
    ]
  };

  return NextResponse.json({
    ui: safeUI,
    explanation:
      "The AI generated an invalid component, so a safe fallback UI was used.",
  });
}

    // ------------------
    // 3. EXPLAINER
    // ------------------
    const explainerPrompt = `
Explain in simple English why this UI structure was chosen.

UI JSON:
${JSON.stringify(plan)}
`;

    const explainRes = await openai.chat.completions.create({
      model: "llama-3.1-8b-instant",
      

      messages: [
        { role: "system", content: "You explain UI decisions clearly." },
        { role: "user", content: explainerPrompt },
      ],
      temperature: 0.3,
    });

    const explanation = explainRes.choices[0].message.content;

    return NextResponse.json({
      ui: plan,
      explanation,
    });
  } catch (err: any) {
    return NextResponse.json({
      error: err.message,
    });
  }
}
