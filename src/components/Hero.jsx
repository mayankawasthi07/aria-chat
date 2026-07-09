export default function Hero() {
    return (
      <section className="pt-32 pb-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-brand-100">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse"></span>
              Interactive demo — no sign up needed
            </span>
          </div>
  
          {/* Headline */}
          <h1 className="font-display text-5xl md:text-6xl font-extrabold text-slate-950 text-center leading-tight max-w-4xl mx-auto mb-6">
            Meet Aria — your{' '}
            <span className="text-brand-500">AI chat assistant</span>
          </h1>
  
          <p className="text-lg text-slate-500 text-center max-w-xl mx-auto mb-10 leading-relaxed">
            A clean, minimal AI chat interface built with React and Tailwind. Designed to drop into any product — customer support, developer tools, or internal assistants.
          </p>
  
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
            
            <a href="#demo"
              className="w-full sm:w-auto bg-brand-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-brand-600 transition-all shadow-lg shadow-brand-500/25 text-center"
            >
              Try the demo →
            </a>
            
            <a href="#features"
              className="w-full sm:w-auto border border-slate-200 text-slate-700 font-medium px-6 py-3 rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-all text-center"
            >
              See features
            </a>
          </div>
  
          {/* Chat UI mockup */}
          <div className="relative max-w-3xl mx-auto">
            <div
              className="absolute inset-0 bg-gradient-to-b from-transparent to-white/60 rounded-2xl z-10 pointer-events-none"
              style={{ top: '60%' }}
            ></div>
            <div className="rounded-2xl border border-slate-200 shadow-2xl shadow-slate-200/60 overflow-hidden">
              {/* Browser bar */}
              <div className="bg-slate-100 px-4 py-3 flex items-center gap-2 border-b border-slate-200">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <div className="flex-1 ml-3 bg-white rounded-md px-3 py-1 text-xs text-slate-400">
                  app.aria.ai/chat
                </div>
              </div>
  
              {/* Chat UI */}
              <div className="bg-white p-6 flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8a5 5 0 1 1 10 0A5 5 0 0 1 3 8z" stroke="white" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Aria</p>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse"></div>
                      <p className="text-xs text-slate-400">Online · Demo mode</p>
                    </div>
                  </div>
                </div>
  
                {/* Messages */}
                <div className="flex flex-col gap-3">
                  <div className="flex gap-3 items-start">
                    <div className="w-7 h-7 rounded-full bg-brand-500 flex items-center justify-center shrink-0">
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8a5 5 0 1 1 10 0A5 5 0 0 1 3 8z" stroke="white" strokeWidth="1.5"/>
                      </svg>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 max-w-sm">
                      <p className="text-sm text-slate-700">Hi! I'm Aria. How can I help you today?</p>
                    </div>
                  </div>
  
                  <div className="flex gap-3 items-start flex-row-reverse">
                    <div className="w-7 h-7 rounded-full bg-violet-400 shrink-0"></div>
                    <div className="bg-brand-500 rounded-2xl rounded-tr-none px-4 py-3 max-w-sm">
                      <p className="text-sm text-white">Write a tagline for my SaaS product.</p>
                    </div>
                  </div>
  
                  <div className="flex gap-3 items-start">
                    <div className="w-7 h-7 rounded-full bg-brand-500 flex items-center justify-center shrink-0">
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8a5 5 0 1 1 10 0A5 5 0 0 1 3 8z" stroke="white" strokeWidth="1.5"/>
                      </svg>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 max-w-sm">
                      <p className="text-sm text-slate-700">"Ship faster. Break nothing. Sleep better." — want me to try a few more angles?</p>
                    </div>
                  </div>
                </div>
  
                {/* Input bar */}
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 mt-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 bg-transparent text-sm text-slate-700 placeholder-slate-300 outline-none"
                    readOnly
                  />
                  <button className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shrink-0">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M12 7H2M8 3l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }