import { useEffect, useRef, useState } from 'react';
import { Bot, X, Send, Sparkles, Trash2, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE, whatsappText } from '@/lib/site';
import { cn } from '@/lib/utils';

type Msg = { role: 'user' | 'assistant'; content: string };

const SUGGESTIONS = [
  'What services do you offer?',
  'How much does a website cost?',
  'Can I see your portfolio?',
  'How do I contact you?',
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'assistant', content: "Hi! I'm the Rogers Tech Hub Assistant. Ask me about our services, pricing, portfolio, or anything about Rogers Tech Hub." },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    setInput('');
    const next: Msg[] = [...messages, { role: 'user', content }];
    setMessages(next);
    setBusy(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/rogers-hub-assistant`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`, apikey: import.meta.env.VITE_SUPABASE_ANON_KEY },
        body: JSON.stringify({ messages: next.slice(-10) }),
      });
      if (!res.ok) { const failure = await res.json().catch(() => ({})); throw new Error(failure.reply || 'The assistant is temporarily unavailable. Please try again.'); }
      const data = await res.json();
      const reply = data.reply || data.message || "I'm sorry, I couldn't generate a response right now. Please try again or contact us via WhatsApp.";
      setMessages(m => [...m, { role: 'assistant', content: reply }]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "I'm having trouble connecting right now. Please try again.";
      setMessages(m => [...m, { role: 'assistant', content: message }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(v => !v)}
        aria-label="Open Rogers Tech Hub Assistant"
        className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-5 z-40 btn-secondary h-14 w-14 rounded-full shadow-card"
      >
        {open ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </button>

      {open && (
        <div className="fixed bottom-[calc(10rem+env(safe-area-inset-bottom))] left-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm max-h-[calc(100dvh-11rem-env(safe-area-inset-bottom))] card overflow-hidden flex flex-col animate-fade-up">
          <div className="bg-navy-900 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-accent-600 grid place-items-center"><Sparkles className="h-5 w-5" /></div>
              <div>
                <p className="text-sm font-semibold">Rogers Tech Hub Assistant</p>
                <p className="text-xs text-navy-200">Website assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setMessages([{ role: 'assistant', content: "Hi! I'm the Rogers Tech Hub Assistant. How can I help?" }])} aria-label="Clear chat" className="p-1.5 rounded-lg hover:bg-white/10"><Trash2 className="h-4 w-4" /></button>
              <button onClick={() => setOpen(false)} aria-label="Close" className="p-1.5 rounded-lg hover:bg-white/10"><X className="h-4 w-4" /></button>
            </div>
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto p-3 space-y-3 bg-bg-soft">
            {messages.map((m, i) => (
              <div key={i} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div className={cn('max-w-[85%] rounded-2xl px-3 py-2 text-sm', m.role === 'user' ? 'bg-accent-600 text-white rounded-br-sm' : 'bg-white dark:bg-navy-800 text-fg rounded-bl-sm border border-border')}>
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-navy-800 border border-border rounded-2xl px-3 py-2.5 flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-fg-soft animate-pulse-soft" />
                  <span className="h-2 w-2 rounded-full bg-fg-soft animate-pulse-soft" style={{ animationDelay: '0.2s' }} />
                  <span className="h-2 w-2 rounded-full bg-fg-soft animate-pulse-soft" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
          </div>

          {messages.length <= 2 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => send(s)} className="badge bg-bg-soft border border-border text-fg-soft hover:text-fg hover:border-accent-500">{s}</button>
              ))}
            </div>
          )}

          <div className="p-2 border-t border-border bg-bg flex items-end gap-2">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
              rows={1}
              placeholder="Type your message..."
              className="input resize-none max-h-24 py-2"
            />
            <button onClick={() => send(input)} disabled={busy || !input.trim()} className="btn-primary p-2.5 rounded-xl" aria-label="Send"><Send className="h-4 w-4" /></button>
          </div>
          <div className="px-3 pb-2 flex items-center justify-between text-xs">
            <Link to="/contact" className="link" onClick={() => setOpen(false)}>Contact page</Link>
            <a href={whatsappText('Hello, I was chatting with the Rogers Tech Hub Assistant and need more help.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-success-600 hover:underline">
              <MessageCircle className="h-3 w-3" /> WhatsApp handoff
            </a>
          </div>
        </div>
      )}
    </>
  );
}
