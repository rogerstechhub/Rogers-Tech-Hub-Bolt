// Rogers Tech Hub Assistant — server-side Groq integration
Deno.serve(async (req: Request) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
  };
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    // Prefer Groq; OpenAI can remain as an optional fallback.
    const groqKey = Deno.env.get("GROQ_API_KEY");
    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    const apiKey = groqKey || openaiKey;
    const endpoint = groqKey
      ? "https://api.groq.com/openai/v1/chat/completions"
      : "https://api.openai.com/v1/chat/completions";
    const model = groqKey
      ? (Deno.env.get("GROQ_MODEL") || "openai/gpt-oss-20b")
      : (Deno.env.get("OPENAI_MODEL") || "gpt-4o-mini");

    if (!apiKey) {
      return new Response(JSON.stringify({ reply: "The AI service is not configured yet. Please contact Rogers via WhatsApp at +256 741 798579 or rogerstechhub744@gmail.com." }), { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const body = await req.json();
    const messages = Array.isArray(body?.messages) ? body.messages.slice(-10) : [];
    const safeMessages = messages.filter((m: any) => ["user", "assistant"].includes(m?.role) && typeof m?.content === "string").map((m: any) => ({ role: m.role, content: m.content.slice(0, 4000) }));
    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
      return new Response(JSON.stringify({ reply: "Please enter a question to get started." }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const system = `You are Rogers Tech Hub Assistant, a helpful and honest website assistant for Rogers Tech Hub in Uganda. Brand: Rogers Tech Hub. Developer: Rogers. Website: https://rogerstechhub.vercel.app. Email: rogerstechhub744@gmail.com. WhatsApp: +256 741 798579. Services include web design/development, business sites, portfolios, e-commerce, custom web apps, redesign, UI/UX, SEO and maintenance. Discuss pricing as indicative only and direct users to the site's pricing page or project planner for current details. Do not claim to perform bookings, payments, account changes, or backend actions. Keep answers friendly, clear and reasonably concise. If you are unsure, say so and provide the contact details. Do not invent site content or claim you have inspected live data.`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model, messages: [{ role: "system", content: system }, ...safeMessages], max_tokens: 500, temperature: 0.5 }),
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error("AI provider status:", response.status, "provider:", groqKey ? "Groq" : "OpenAI", "detail:", detail.slice(0, 500));
      return new Response(JSON.stringify({ reply: "The AI assistant is temporarily unavailable. Please try again shortly or contact Rogers via WhatsApp at +256 741 798579.", error: "AI provider unavailable" }), { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error("Empty AI response");
    return new Response(JSON.stringify({ reply }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (err) {
    console.error("Assistant function error:", err instanceof Error ? err.message : "Unknown error");
    return new Response(JSON.stringify({ reply: "I'm temporarily having trouble connecting. Please try again or contact Rogers via WhatsApp at +256 741 798579." , error: "Assistant request failed" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});