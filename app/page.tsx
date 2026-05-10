export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Etsy SEO Tool
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Optimize Etsy Listings for{" "}
          <span className="text-[#58a6ff]">Better Search Ranking</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Scan your Etsy listings for SEO issues, get keyword improvement suggestions, track ranking changes, and monitor what your competitors are doing — all in one dashboard.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Optimizing — $12/mo
        </a>
        <p className="text-[#8b949e] text-xs mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-2 gap-4 mb-20 sm:grid-cols-4">
        {[
          ["SEO Audit", "Spot title, tag & description gaps instantly"],
          ["Keyword Ideas", "Discover high-traffic, low-competition terms"],
          ["Rank Tracker", "Monitor position changes over time"],
          ["Competitor Intel", "See what top sellers do differently"]
        ].map(([title, desc]) => (
          <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <p className="text-[#58a6ff] font-semibold text-sm mb-1">{title}</p>
            <p className="text-[#8b949e] text-xs">{desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] text-sm mb-6">/month</p>
          <ul className="text-left space-y-2 mb-8">
            {[
              "Unlimited listing scans",
              "Keyword suggestions & scoring",
              "Daily rank tracking",
              "Competitor monitoring (up to 10)",
              "Optimization history & reports",
              "Email alerts for ranking drops"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does the listing scanner work?",
              "Connect your Etsy shop and we analyze your titles, tags, descriptions, and photos against current Etsy search algorithm best practices. You get a score and actionable fixes for each listing."
            ],
            [
              "Do I need technical knowledge to use this?",
              "No. The tool is built for Etsy sellers, not developers. Everything is explained in plain language with step-by-step suggestions you can apply directly in your Etsy dashboard."
            ],
            [
              "Can I cancel my subscription anytime?",
              "Yes. Cancel with one click from your account settings. You keep access until the end of your billing period with no questions asked."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <p className="text-white font-semibold mb-2 text-sm">{q}</p>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Etsy Listing Optimization Scanner. All rights reserved.
      </footer>
    </main>
  );
}
