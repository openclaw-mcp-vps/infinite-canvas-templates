export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium tracking-wide uppercase">
          Obsidian · Miro · Figma
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Pre-built Templates for{' '}
          <span className="text-[#58a6ff]">Infinite Canvas</span> Tools
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Stop starting from scratch. Get professionally designed canvas templates for brainstorming, project planning, research, and more — ready to use in seconds.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Access — $7/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Instant download after purchase.</p>

        {/* Category pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {['Brainstorming', 'Project Planning', 'Research', 'Mind Mapping', 'Retrospectives', 'OKRs', 'User Journey', 'Zettelkasten'].map((cat) => (
            <span key={cat} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#8b949e]">
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-sm text-[#58a6ff] font-medium uppercase tracking-wide mb-2">All Access</p>
          <div className="flex items-end justify-center gap-1 mb-1">
            <span className="text-5xl font-bold text-white">$7</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <p className="text-sm text-[#6e7681] mb-6">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              '50+ canvas templates',
              'Obsidian, Miro & Figma formats',
              'New templates every month',
              'One-click download',
              'Commercial use license',
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Start for $7/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Which tools are supported?',
              a: 'Templates are available for Obsidian Canvas (.canvas JSON), Miro (board export), and Figma (.fig). Each template page shows which formats are included.'
            },
            {
              q: 'How do I download templates after purchase?',
              a: 'After checkout you get instant access to the member library. Browse by category, click a template, and download the file directly — no extra steps.'
            },
            {
              q: 'Can I cancel my subscription?',
              a: 'Yes, cancel anytime from your Lemon Squeezy customer portal. You keep access until the end of your billing period.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Infinite Canvas Templates. All rights reserved.
      </footer>
    </main>
  )
}
