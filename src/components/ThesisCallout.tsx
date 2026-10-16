import { Heart, Users, ArrowRight } from 'lucide-react';

export default function ThesisCallout() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-navy-900">
      {/* Subtle background accents */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-teal-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-teal-400 rounded-full blur-3xl" />
      </div>

      {/* Top divider with accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-transparent via-teal-500 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Label */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 mb-8">
          <Heart className="w-4 h-4 text-teal-400" />
          <span className="text-teal-300 text-xs font-semibold tracking-wider uppercase">
            The Curium Philosophy
          </span>
        </div>

        {/* Thesis statement */}
        <blockquote className="relative">
          {/* Large quotation mark */}
          <span className="absolute -top-8 -left-2 sm:-left-6 font-display text-7xl sm:text-8xl text-teal-500/20 leading-none select-none">
            &ldquo;
          </span>

          <p className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.25] tracking-tight text-balance">
            Our approach creates{' '}
            <span className="text-teal-400">business ownership</span> by putting{' '}
            <span className="text-teal-400">people first</span> throughout the
            delivery.
          </p>

          <span className="absolute -bottom-8 -right-2 sm:-right-6 font-display text-7xl sm:text-8xl text-teal-500/20 leading-none select-none rotate-180">
            &ldquo;
          </span>
        </blockquote>

        {/* Supporting line */}
        <p className="mt-10 text-base sm:text-lg text-navy-200 leading-relaxed max-w-2xl mx-auto">
          We don't just deliver change — we build the capability, confidence, and
          ownership that makes change stick. Every engagement is designed around
          the people who will live with the outcome long after we've gone.
        </p>

        {/* Pillars */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          {[
            { label: 'People-Led', desc: 'Change owned by those who live it' },
            { label: 'Business-Owned', desc: 'Outcomes sustained by your teams' },
            { label: 'Delivery-Focused', desc: 'Results that stick beyond go-live' },
          ].map((pillar, i) => (
            <div key={pillar.label} className="flex items-center gap-4">
              {i > 0 && (
                <div className="hidden sm:block w-8 h-px bg-navy-600" />
              )}
              <div className="text-center sm:text-left">
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                  <span className="font-display font-bold text-white text-sm">
                    {pillar.label}
                  </span>
                </div>
                <p className="text-xs text-navy-300 mt-1">{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#premortem"
          className="group mt-12 inline-flex items-center gap-2 px-6 py-3 bg-navy-700/50 hover:bg-navy-700 border border-navy-600 text-white font-medium rounded-xl transition-all duration-200 backdrop-blur-sm"
        >
          Explore Our Diagnostic Tools
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-teal-400" />
        </a>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-navy-600 to-transparent" />
    </section>
  );
}
