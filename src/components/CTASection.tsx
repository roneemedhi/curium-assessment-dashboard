import { CalendarCheck, Mail, Phone, ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section id="cta" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-700 to-navy-800" />
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 40%)',
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 mb-6">
            <CalendarCheck className="w-4 h-4 text-white" />
            <span className="text-white text-xs font-semibold tracking-wider uppercase">
              Strategy Validation Session
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight text-balance">
            Schedule a Strategy Validation Session
            <br />
            <span className="text-teal-200">with James &amp; Andy Farrow</span>
          </h2>

          <p className="mt-6 text-lg text-teal-50/90 max-w-2xl mx-auto leading-relaxed">
            Bring your assessment results and your toughest organisational
            challenges. James and Andy will validate your findings, pressure-test
            your strategy, and help you build a people-first plan that your team
            will actually own — together.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:hello@curiumsolutions.com"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-teal-50 text-teal-700 font-bold rounded-xl transition-all duration-200 shadow-xl hover:scale-105"
            >
              Book Your Session
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://curiumsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-teal-800/40 hover:bg-teal-800/60 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl transition-all duration-200"
            >
              Learn More About Curium
            </a>
          </div>

          {/* Contact info */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-teal-50/80">
            <a
              href="mailto:hello@curiumsolutions.com"
              className="flex items-center gap-2 text-sm hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
              hello@curiumsolutions.com
            </a>
            <span className="w-1 h-1 rounded-full bg-teal-50/40" />
            <a
              href="tel:+441937880000"
              className="flex items-center gap-2 text-sm hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              +44 (0)1937 880 000
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
