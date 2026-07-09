const features = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2a9 9 0 1 1 0 18A9 9 0 0 1 11 2z" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M11 7v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Instant AI responses',
      desc: 'Aria responds in real time with natural, conversational replies — no delays, no loading screens, no friction.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 6h14M4 11h10M4 16h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Full conversation memory',
      desc: 'Aria remembers everything said in the conversation — follow-up questions feel natural and responses stay in context.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="2" y="2" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="12" y="2" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="2" y="12" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="12" y="12" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
      title: 'No backend required',
      desc: 'Built entirely in React — no servers, no database, no DevOps. Just a clean frontend component ready to drop in.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2l2.5 5.5L19 8.5l-4 4 1 5.5L11 15.5 6 18l1-5.5-4-4 5.5-1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Custom AI personality',
      desc: 'Set a system prompt to give Aria a custom tone — a friendly support agent, a strict coding assistant, or a creative partner.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M8 11l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Suggested prompts',
      desc: 'Pre-built prompt suggestions help users get started instantly — reducing drop-off and making the experience feel guided.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Fully responsive UI',
      desc: 'Aria looks and works great on every screen size — desktop, tablet, and mobile — right out of the box.',
    },
  ];
  
  export default function Features() {
    return (
      <section id="features" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-xs font-semibold text-brand-500 uppercase tracking-widest">Features</span>
            <h2 className="font-display text-4xl font-extrabold text-slate-950 mt-2 mb-4">
              Everything you need in an AI assistant
            </h2>
            <p className="text-slate-500 text-lg max-w-lg mx-auto">
              Aria is designed to be simple to use and powerful enough to handle real conversations.
            </p>
          </div>
  
          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-brand-100 hover:bg-brand-50/30 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-display font-bold text-slate-900 mb-2 text-base">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }