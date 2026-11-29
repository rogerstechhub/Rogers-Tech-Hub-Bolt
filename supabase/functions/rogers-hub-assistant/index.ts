Deno.serve(async (req: Request) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
  };

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const lastMessages = (messages || []).slice(-10);

    // Build a helpful, context-aware response from the latest user message
    const lastUser = [...lastMessages].reverse().find((m: any) => m.role === "user");
    const userText = (lastUser?.content || "").toLowerCase();

    const reply = generateReply(userText);

    return new Response(
      JSON.stringify({ reply }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ reply: "I'm having trouble right now. Please contact us via WhatsApp or email for help.", error: err.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

function generateReply(text: string): string {
  if (!text) return "How can I help you with Rogers Tech Hub today?";

  if (/price|cost|how much|pricing|quote|budget/.test(text)) {
    return "Our pricing starts at $150 (UGX 550,000) for a Starter Portfolio, $350 for a Business Website, $500 for E-commerce, and custom quotes for web applications. Visit our Pricing page for full details, or use the Project Planner for a tailored quote.";
  }
  if (/service|offer|do you/.test(text)) {
    return "We offer website design & development, business websites, landing pages, portfolios, school/organization sites, e-commerce, website redesign, UI/UX design, custom web applications, SEO, maintenance, and digital consulting. See our Services page for details.";
  }
  if (/portfolio|project|work|examples?/.test(text)) {
    return "Our portfolio includes Kasawo Programmers Club, BK Shop, and the Rogers Tech Hub platform itself. Visit the Portfolio page to see featured projects with live links and technologies.";
  }
  if (/contact|reach|email|whatsapp|phone|call/.test(text)) {
    return "You can reach us via email at rogerstechhub744@gmail.com or WhatsApp at +256 741 798579. Visit the Contact page for the full contact form.";
  }
  if (/blog|article|news|update/.test(text)) {
    return "We publish articles on web design, development, and SEO on our Blog page, and share announcements on the News page. Check them out!";
  }
  if (/community|member|join/.test(text)) {
    return "Our community is for programmers, learners, and creators. You can join by registering on the Register page — membership gives you access to resources, events, and discussions.";
  }
  if (/partner/.test(text)) {
    return "Our partners include CEO Jack Learning Hub (created by Gwase Jonathan) and PAN Civil Landscapers (created by Lukwago Dalton). See the Partners page for more.";
  }
  if (/faq|question/.test(text)) {
    return "You can find answers to common questions on our FAQ page. If you don't find what you need, feel free to contact us directly.";
  }
  if (/seo|search|google|rank/.test(text)) {
    return "We provide SEO services covering technical SEO, on-page optimization, metadata, sitemaps, and performance improvements. See the SEO service page for details.";
  }
  if (/ecommerce|shop|store|cart|sell/.test(text)) {
    return "We build complete e-commerce solutions with product catalogs, cart, secure checkout, and order management. Our E-commerce package starts at $500. Visit the Pricing page or start a project via the Project Planner.";
  }
  if (/login|sign in|register|sign up|account|password/.test(text)) {
    return "You can sign in or create an account from the Login and Register pages. If you forgot your password, use the Forgot Password page to receive a recovery link.";
  }
  if (/admin|dashboard/.test(text)) {
    return "Members get a personal dashboard with profile, saved projects, and activity. Admins get a full management dashboard. Sign in to access yours.";
  }
  if (/help|support|issue|problem|bug/.test(text)) {
    return "For help and support, visit our Help & Support page to submit a ticket, or message us on WhatsApp. We respond within 24 hours.";
  }
  if (/hello|hi|hey|greetings/.test(text)) {
    return "Hello! I'm the Rogers Hub Assistant. I can help with services, pricing, portfolio, contact, and more. What would you like to know?";
  }
  if (/thank/.test(text)) {
    return "You're welcome! Feel free to ask anything else, or reach out via WhatsApp for a direct conversation.";
  }
  return "I can help with our services, pricing, portfolio, blog, community, partners, and contact info. Try asking 'What services do you offer?' or 'How much does a website cost?'. For anything else, use our Contact page or WhatsApp.";
}
