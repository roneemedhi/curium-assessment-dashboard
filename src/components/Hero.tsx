import { ArrowRight, ShieldCheck, TrendingUp, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-10 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-navy-400/20 rounded-full blur-3xl" />
      </div>
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 mb-6">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-teal-300 text-xs font-semibold tracking-wider uppercase">
                People-First Change Intelligence
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight text-balance">
              Change That{' '}
              <span className="text-teal-400">Sticks</span> Starts With
              Understanding Your People
            </h1>

            <p className="mt-6 text-lg text-navy-100 leading-relaxed max-w-xl">
              Three interactive diagnostic tools from Curium Solutions.
              Pressure-test your ERP implementation, examine how your leaders
              spend their time, and audit your team's health — because
              transformation succeeds when people own the outcome.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#premortem"
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-teal-500 hover:bg-teal-400 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-teal-500/25 hover:shadow-teal-400/40 hover:scale-105"
              >
                Begin Your Diagnostic
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#cta"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-navy-700/50 hover:bg-navy-700 border border-navy-600 text-white font-semibold rounded-xl transition-all duration-200 backdrop-blur-sm"
              >
                Talk to James & Andy
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {[
                { icon: ShieldCheck, value: '15+', label: 'Years of Change' },
                { icon: TrendingUp, value: '200+', label: 'People Empowered' },
                { icon: Users, value: '98%', label: 'Client Retention' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <stat.icon className="w-5 h-5 text-teal-400 mb-1" />
                  <span className="font-display text-2xl font-bold text-white">
                    {stat.value}
                  </span>
                  <span className="text-xs text-navy-200">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — preview cards */}
          <div className="hidden lg:flex flex-col gap-4 animate-fade-in-up [animation-delay:200ms]">
            <PreviewCard
              title="The ERP Premortem Simulator"
              desc="Select your implementation risks and generate a simulated autopsy report with people-first interventions."
              tag="Risk Assessment"
              accent="teal"
            />
            <PreviewCard
              title="The 3-Hats Diagnostic"
              desc="Are you doing, managing, or coaching? Find the balance that grows your people."
              tag="Leadership"
              accent="gold"
              offset
            />
            <PreviewCard
              title="The Team CODE Audit"
              desc="Score your team on Connect, Organise, Drive, and Explore — the CODE of healthy teams."
              tag="Team Health"
              accent="navy"
              offset
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PreviewCard({
  title,
  desc,
  tag,
  accent,
  offset,
}: {
  title: string;
  desc: string;
  tag: string;
  accent: 'teal' | 'gold' | 'navy';
  offset?: boolean;
}) {
  const accentColors = {
    teal: 'border-teal-500/30 bg-teal-500/10 text-teal-300',
    gold: 'border-gold-500/30 bg-gold-500/10 text-gold-300',
    navy: 'border-navy-400/30 bg-navy-400/10 text-navy-200',
  };
  const barColors = {
    teal: 'bg-teal-500',
    gold: 'bg-gold-500',
    navy: 'bg-navy-400',
  };

  return (
    <div
      className={`p-5 rounded-2xl bg-navy-800/60 backdrop-blur-sm border border-navy-700 hover:border-navy-600 transition-all duration-300 hover:translate-x-2 ${
        offset ? 'ml-8' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className={`text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full border ${accentColors[accent]}`}
        >
          {tag}
        </span>
        <div className={`w-12 h-1 rounded-full ${barColors[accent]}`} />
      </div>
      <h3 className="font-display font-bold text-white text-lg mb-1">{title}</h3>
      <p className="text-sm text-navy-200 leading-relaxed">{desc}</p>
    </div>
  );
}
