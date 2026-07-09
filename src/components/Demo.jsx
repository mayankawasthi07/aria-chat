import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

const SUGGESTED_PROMPTS = [
  'Write a tagline for my SaaS product',
  'Help me write a cold email to a client',
  'Explain what an API is in simple terms',
  'Give me 5 startup ideas for 2025',
  'Write a short bio for my portfolio',
  'How do I improve my website performance?',
];

const DUMMY_RESPONSES = {
  'Write a tagline for my SaaS product': `Here are a few options:\n\n- **"Ship faster. Break nothing. Sleep better."**\n- **"Your team's second brain — always on, never wrong."**\n- **"Less chaos. More shipping."**\n\nWant me to try more angles? Tell me what your product does and I'll make it specific.`,
  'Help me write a cold email to a client': `Here's a clean cold email template:\n\n**Subject:** Quick idea for [Company Name]\n\nHi [Name],\n\nI came across [Company Name] and noticed [specific observation]. I help companies with [what you do] — and I think there's a quick win here for you.\n\nWould you be open to a 15-minute call this week?\n\nBest,\n[Your name]`,
  'Explain what an API is in simple terms': `Think of an API like a **waiter at a restaurant**.\n\nYou (the app) sit at a table. The kitchen (the server) has the food (data). You don't walk into the kitchen yourself — the waiter (API) takes your order, goes to the kitchen, and brings back exactly what you asked for.\n\nAPIs let two different systems talk to each other without needing to know how the other one works internally.`,
  'Give me 5 startup ideas for 2025': `Here are 5 ideas worth exploring:\n\n1. **AI resume coach** — real-time feedback on resumes tailored to specific job descriptions.\n2. **Micro-SaaS marketplace** — a platform where indie developers sell small, focused tools.\n3. **AI meeting summariser** — joins your calls and sends structured summaries with action items.\n4. **Freelancer CRM** — a lightweight CRM built specifically for solo freelancers.\n5. **Local business AI assistant** — helps small shops respond to reviews and manage customer queries.`,
  'Write a short bio for my portfolio': `Here's a clean portfolio bio:\n\n> "I'm a frontend developer who turns ideas into fast, clean, and responsive web experiences. I specialise in React and Tailwind, and I love building products that are as enjoyable to use as they are to look at. Currently open to freelance projects."\n\nWant me to make it more personal? Tell me a bit about yourself!`,
  'How do I improve my website performance?': `Here are the highest-impact things you can do:\n\n1. **Optimise images** — use WebP format and lazy load images below the fold.\n2. **Reduce JavaScript** — audit your bundle size, remove unused packages.\n3. **Use a CDN** — serve assets from Vercel or Cloudflare.\n4. **Minimise render-blocking resources** — defer non-critical CSS and JS.\n5. **Enable caching** — set proper cache headers for static assets.\n\nRun your site through **Lighthouse** in Chrome DevTools to see exact scores and what to fix first.`,
};

const DEFAULT_RESPONSES = [
  `That's a great question! In a real implementation, I'd be powered by **Claude AI** to give you a detailed, accurate answer.\n\nThis demo is built to showcase the **UI and conversation flow** — the real version connects to an AI backend for live responses.`,
  `Great prompt! This is **demo mode** — responses here are illustrative.\n\nIn production, this interface uses **Claude** to generate real, helpful answers tailored to what you asked.`,
  `Interesting question! In demo mode I'm showing you the **conversation experience**.\n\nA production version would analyse your message and give you a genuinely useful, detailed response powered by AI.`,
];

function Message({ role, content }) {
  return (
    <div className={`flex gap-3 items-start ${role === 'user' ? 'flex-row-reverse' : ''}`}>
      <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-white text-xs font-bold ${role === 'user' ? 'bg-violet-400' : 'bg-brand-500'}`}>
        {role === 'user' ? 'U' : 'A'}
      </div>

      <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
        role === 'user'
          ? 'bg-brand-500 text-white rounded-tr-none'
          : 'bg-slate-50 border border-slate-100 text-slate-700 rounded-tl-none'
      }`}>
        {role === 'user' ? (
          content
        ) : (
          <ReactMarkdown
            components={{
              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
              strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
              ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-2">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 mb-2">{children}</ol>,
              li: ({ children }) => <li className="text-slate-700">{children}</li>,
              blockquote: ({ children }) => (
                <blockquote className="border-l-2 border-brand-300 pl-3 text-slate-500 italic my-2">{children}</blockquote>
              ),
              code: ({ children }) => (
                <code className="bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded text-xs font-mono">{children}</code>
              ),
              h1: ({ children }) => <h1 className="font-bold text-slate-900 text-base mb-1">{children}</h1>,
              h2: ({ children }) => <h2 className="font-bold text-slate-900 text-sm mb-1">{children}</h2>,
              h3: ({ children }) => <h3 className="font-semibold text-slate-900 mb-1">{children}</h3>,
            }}
          >
            {content}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-3 items-start">
      <div className="w-8 h-8 rounded-full bg-brand-500 shrink-0 flex items-center justify-center text-white text-xs font-bold">
        A
      </div>
      <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3">
        <div className="flex gap-1 items-center h-4">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hi! I'm **Aria** — an AI chat interface built as a portfolio project.\n\nThis is a **demo mode**, so responses are pre-written to showcase the UI and conversation experience. Try one of the prompts below or type your own!`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [usedPrompts, setUsedPrompts] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const getResponse = (text) => {
    const matched = Object.keys(DUMMY_RESPONSES).find(
      key => key.toLowerCase() === text.toLowerCase()
    );
    if (matched) return DUMMY_RESPONSES[matched];
    return DEFAULT_RESPONSES[Math.floor(Math.random() * DEFAULT_RESPONSES.length)];
  };

  const sendMessage = (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;

    setInput('');
    if (SUGGESTED_PROMPTS.includes(userText)) {
      setUsedPrompts(prev => [...prev, userText]);
    }

    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setLoading(true);

    setTimeout(() => {
      const reply = getResponse(userText);
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
      setLoading(false);
    }, 1000 + Math.random() * 800);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{
      role: 'assistant',
      content: `Hi! I'm **Aria** — an AI chat interface built as a portfolio project.\n\nThis is a **demo mode**, so responses are pre-written to showcase the UI and conversation experience. Try one of the prompts below or type your own!`,
    }]);
    setUsedPrompts([]);
    setInput('');
  };

  const availablePrompts = SUGGESTED_PROMPTS.filter(p => !usedPrompts.includes(p));

  return (
    <section id="demo" className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-brand-500 uppercase tracking-widest">Live Demo</span>
          <h2 className="font-display text-4xl font-extrabold text-slate-950 mt-2 mb-4">
            Try Aria right now
          </h2>
          <p className="text-slate-500 text-lg max-w-lg mx-auto">
            No sign up needed. This demo showcases the UI and conversation experience I built — responses are pre-written examples.
          </p>
        </div>

        {/* Demo notice */}
        <div className="flex items-center gap-3 bg-brand-50 border border-brand-100 rounded-xl px-4 py-3 mb-6 max-w-2xl mx-auto">
          <div className="w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center shrink-0">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 1v4M5 7v1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <p className="text-xs text-brand-700 font-medium">
            <strong>Portfolio project:</strong> Responses are pre-written to demonstrate the UI. In a real implementation this connects to Claude AI for live answers.
          </p>
        </div>

        {/* Chat window */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
          {/* Chat header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-500 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8a5 5 0 1 1 10 0A5 5 0 0 1 3 8z" stroke="white" strokeWidth="1.5"/>
                  <path d="M8 5v3l2 2" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className="font-display font-semibold text-slate-900 text-sm">Aria</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse"></div>
                  <p className="text-xs text-slate-400">Portfolio demo · Pre-written responses</p>
                </div>
              </div>
            </div>
            <button
              onClick={clearChat}
              className="text-xs text-slate-400 hover:text-slate-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-100"
            >
              Clear chat
            </button>
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-4 p-6 h-96 overflow-y-auto">
            {messages.map((m, i) => (
              <Message key={i} role={m.role} content={m.content} />
            ))}
            {loading && <TypingIndicator />}
            <div ref={bottomRef}></div>
          </div>

          {/* Suggested prompts */}
          {availablePrompts.length > 0 && messages.length < 4 && (
            <div className="px-6 pb-4">
              <p className="text-xs text-slate-400 mb-2 font-medium">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {availablePrompts.slice(0, 4).map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(prompt)}
                    disabled={loading}
                    className="text-xs bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-full hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50 transition-all disabled:opacity-40"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="px-6 pb-6">
            <div className="flex items-end gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-transparent transition-all">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message... (Enter to send)"
                rows={1}
                className="flex-1 bg-transparent text-sm text-slate-700 placeholder-slate-300 outline-none resize-none"
                style={{ maxHeight: '120px' }}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shrink-0 hover:bg-brand-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M12 7H2M8 3l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-2 text-center">
              Press Enter to send · Shift+Enter for new line
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}