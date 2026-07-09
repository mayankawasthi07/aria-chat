export default function CTA() {
    return (
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-brand-500 rounded-3xl px-8 py-16 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full translate-y-1/2"></div>
            </div>
  
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                React · Tailwind CSS · Claude AI
              </span>
  
              <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                Like what you see?<br />Let's work together.
              </h2>
  
              <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                Aria is a portfolio project that demonstrates how I build AI-powered interfaces with React. If you need something similar built — I'm available for freelance work.
              </p>
  
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                
                  <a href="mailto:mayankawasthi0702@gmail.com"
                  className="w-full sm:w-auto bg-white text-brand-600 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all text-center shadow-lg"
                >
                  Get in touch →
                </a>
                
                  <a href="https://github.com/mayankawasthi07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto border border-white/30 text-white font-medium px-6 py-3 rounded-xl hover:bg-white/10 transition-all text-center"
                >
                  View on GitHub
                </a>
              </div>
  
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-lg mx-auto">
                {[
                  { value: 'React', label: 'Frontend framework' },
                  { value: 'Claude', label: 'AI backbone' },
                  { value: '< 1hr', label: 'To integrate' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="font-display text-2xl font-extrabold text-white mb-1">{stat.value}</p>
                    <p className="text-blue-200 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }