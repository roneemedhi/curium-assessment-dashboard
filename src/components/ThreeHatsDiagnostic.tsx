import { useState, useMemo } from 'react';
import { HardHat, ClipboardList, GraduationCap, RotateCcw } from 'lucide-react';

interface HatConfig {
  key: 'doing' | 'managing' | 'coaching';
  label: string;
  icon: typeof HardHat;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

const hats: HatConfig[] = [
  {
    key: 'doing',
    label: 'Doing',
    icon: HardHat,
    color: 'text-gold-400',
    bgColor: 'bg-gold-500',
    borderColor: 'border-gold-500/40',
    description: 'Hands-on execution of individual contributor tasks',
  },
  {
    key: 'managing',
    label: 'Managing',
    icon: ClipboardList,
    color: 'text-navy-200',
    bgColor: 'bg-navy-400',
    borderColor: 'border-navy-400/40',
    description: 'Planning, coordinating, and overseeing operations',
  },
  {
    key: 'coaching',
    label: 'Coaching & Leading',
    icon: GraduationCap,
    color: 'text-teal-400',
    bgColor: 'bg-teal-500',
    borderColor: 'border-teal-500/40',
    description: 'Developing people, coaching, and strategic leadership',
  },
];

export default function ThreeHatsDiagnostic() {
  const [doing, setDoing] = useState(60);
  const [managing, setManaging] = useState(20);
  const coaching = useMemo(() => Math.max(0, 100 - doing - managing), [doing, managing]);

  const profile = useMemo(() => {
    if (doing >= 70)
      return {
        title: 'Hierarchical Hierarchy Bottleneck',
        diagnosis: 'You\u2019re trapped in the doing. Your team can\u2019t grow when you\u2019re the bottleneck — and ownership stays with you instead of spreading across the team.',
        recommendation:
          'Urgently delegate execution tasks. Begin shifting 20% of your doing time into coaching within the next 30 days. People-first leaders build capability, not just outputs.',
        status: 'critical',
      };
    if (doing <= 30 && coaching >= 50)
      return {
        title: 'Optimal Coaching Model',
        diagnosis: 'You\u2019ve achieved the ideal balance — your time is invested in growing people and shaping strategy, not doing the work for them.',
        recommendation:
          'Maintain this ratio. Focus on sustaining coaching quality and avoid slipping back into execution mode during busy periods. This is what people-first leadership looks like.',
        status: 'optimal',
      };
    if (doing <= 40 && coaching >= 40)
      return {
        title: 'Strong Coaching Tendency',
        diagnosis: 'You\u2019re trending towards the optimal model with a healthy emphasis on coaching and people development.',
        recommendation:
          'Push slightly more time into coaching to fully reach the Optimal Coaching Model (30/70 split). You\u2019re close — keep building ownership across your team.',
        status: 'good',
      };
    if (managing >= 40)
      return {
        title: 'Over-Management Risk',
        diagnosis: 'You spend too much time managing processes and not enough on coaching or execution. Your team\u2019s growth is being crowded out by coordination.',
        recommendation:
          'Streamline your management overhead. Convert management time into coaching time to develop your team\u2019s autonomy — ownership grows when people are trusted, not managed.',
        status: 'warning',
      };
    return {
      title: 'Transitional Phase',
      diagnosis: 'You\u2019re in a mixed state \u2014 neither fully stuck nor optimally balanced. This is a pivotal moment to choose direction.',
      recommendation:
        'Target a 30% doing, 20% managing, 50% coaching split. Identify your top three time-consuming tasks and delegate one this week. Ownership starts with letting go.',
      status: 'moderate',
    };
  }, [doing, managing, coaching]);

  const statusConfig = {
    critical: { color: 'text-red-400', bg: 'bg-red-500/15', border: 'border-red-500/40', label: 'Critical' },
    warning: { color: 'text-gold-400', bg: 'bg-gold-500/15', border: 'border-gold-500/40', label: 'Warning' },
    moderate: { color: 'text-navy-200', bg: 'bg-navy-400/15', border: 'border-navy-400/40', label: 'Moderate' },
    good: { color: 'text-teal-300', bg: 'bg-teal-500/15', border: 'border-teal-500/40', label: 'Good' },
    optimal: { color: 'text-teal-400', bg: 'bg-teal-500/15', border: 'border-teal-500/40', label: 'Optimal' },
  };

  const sc = statusConfig[profile.status as keyof typeof statusConfig];

  const handleDoing = (v: number) => {
    if (v + managing > 100) setManaging(100 - v);
    setDoing(v);
  };
  const handleManaging = (v: number) => {
    if (v + doing > 100) setDoing(100 - v);
    setManaging(v);
  };

  const reset = () => {
    setDoing(60);
    setManaging(20);
  };

  return (
    <section id="three-hats" className="py-20 sm:py-28 bg-gradient-to-b from-navy-900 to-navy-950 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/30 mb-4">
            <GraduationCap className="w-4 h-4 text-gold-400" />
            <span className="text-gold-300 text-xs font-semibold tracking-wider uppercase">
              Tool 02 — Leadership Diagnostic
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            The 3-Hats Diagnostic
          </h2>
          <p className="mt-4 text-navy-200 max-w-2xl mx-auto leading-relaxed">
            How do you actually split your time? Adjust the sliders to see whether
            you're stuck in the hierarchical bottleneck or living the optimal
            coaching model — because great leaders grow people, not just deliver tasks.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Sliders panel */}
          <div className="rounded-2xl bg-navy-800/50 border border-navy-700 p-6 sm:p-8">
            <h3 className="font-display font-semibold text-white mb-6 text-lg">
              Allocate Your Time
            </h3>

            <div className="space-y-8">
              {/* Doing */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <HardHat className="w-5 h-5 text-gold-400" />
                    <span className="font-medium text-white text-sm">Doing</span>
                  </div>
                  <span className="font-display font-bold text-gold-400 text-lg tabular-nums">
                    {doing}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={doing}
                  onChange={(e) => handleDoing(Number(e.target.value))}
                  className="gold-slider"
                />
                <p className="mt-2 text-xs text-navy-300">{hats[0].description}</p>
              </div>

              {/* Managing */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-navy-200" />
                    <span className="font-medium text-white text-sm">Managing</span>
                  </div>
                  <span className="font-display font-bold text-navy-200 text-lg tabular-nums">
                    {managing}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={managing}
                  onChange={(e) => handleManaging(Number(e.target.value))}
                  className="curium-slider"
                />
                <p className="mt-2 text-xs text-navy-300">{hats[1].description}</p>
              </div>

              {/* Coaching (computed) */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-teal-400" />
                    <span className="font-medium text-white text-sm">Coaching & Leading</span>
                  </div>
                  <span className="font-display font-bold text-teal-400 text-lg tabular-nums">
                    {coaching}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-navy-700 overflow-hidden">
                  <div
                    className="h-full bg-teal-500 rounded-full transition-all duration-300"
                    style={{ width: `${coaching}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-navy-300">
                  {hats[2].description}{' '}
                  <span className="text-teal-400/70">(auto-calculated)</span>
                </p>
              </div>
            </div>

            {/* Visual bar */}
            <div className="mt-8">
              <p className="text-xs text-navy-300 mb-2 font-medium">Visual Breakdown</p>
              <div className="flex h-8 rounded-lg overflow-hidden border border-navy-700">
                <div
                  className="bg-gold-500 flex items-center justify-center transition-all duration-300"
                  style={{ width: `${doing}%` }}
                >
                  {doing >= 15 && <span className="text-xs font-bold text-white">{doing}%</span>}
                </div>
                <div
                  className="bg-navy-400 flex items-center justify-center transition-all duration-300"
                  style={{ width: `${managing}%` }}
                >
                  {managing >= 15 && <span className="text-xs font-bold text-white">{managing}%</span>}
                </div>
                <div
                  className="bg-teal-500 flex items-center justify-center transition-all duration-300"
                  style={{ width: `${coaching}%` }}
                >
                  {coaching >= 15 && <span className="text-xs font-bold text-white">{coaching}%</span>}
                </div>
              </div>
            </div>

            <button
              onClick={reset}
              className="mt-6 inline-flex items-center gap-2 text-sm text-navy-300 hover:text-teal-300 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to defaults
            </button>
          </div>

          {/* Results panel */}
          <div className="rounded-2xl bg-navy-800/50 border border-navy-700 p-6 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-semibold text-white text-lg">Your Profile</h3>
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border ${sc.color} ${sc.bg} ${sc.border}`}
              >
                {sc.label}
              </span>
            </div>

            <div
              className={`rounded-xl p-5 mb-6 border ${sc.border} ${sc.bg} transition-all duration-300`}
            >
              <h4 className={`font-display font-bold text-xl mb-2 ${sc.color}`}>
                {profile.title}
              </h4>
              <p className="text-sm text-white leading-relaxed mb-3">
                {profile.diagnosis}
              </p>
              <div className="flex items-start gap-2 pt-3 border-t border-navy-700/50">
                <p className="text-sm text-navy-100 leading-relaxed">
                  <span className="font-semibold text-teal-300">Recommendation: </span>
                  {profile.recommendation}
                </p>
              </div>
            </div>

            {/* Benchmark reference */}
            <div className="mt-auto">
              <p className="text-xs text-navy-300 font-semibold uppercase tracking-wider mb-3">
                Benchmark Reference
              </p>
              <div className="space-y-2">
                <BenchmarkRow
                  label="Hierarchical Bottleneck"
                  values={[70, 20, 10]}
                  status="negative"
                />
                <BenchmarkRow
                  label="Optimal Coaching Model"
                  values={[30, 20, 50]}
                  status="positive"
                />
                <BenchmarkRow label="Your Current Split" values={[doing, managing, coaching]} status="current" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BenchmarkRow({
  label,
  values,
  status,
}: {
  label: string;
  values: [number, number, number];
  status: 'positive' | 'negative' | 'current';
}) {
  const labelColor =
    status === 'positive'
      ? 'text-teal-400'
      : status === 'negative'
        ? 'text-red-400'
        : 'text-white';

  return (
    <div className="flex items-center gap-3">
      <span className={`text-xs font-medium flex-shrink-0 w-44 ${labelColor}`}>
        {label}
      </span>
      <div className="flex h-5 rounded overflow-hidden border border-navy-700 flex-1">
        <div className="bg-gold-500/70" style={{ width: `${values[0]}%` }} />
        <div className="bg-navy-400/70" style={{ width: `${values[1]}%` }} />
        <div className="bg-teal-500/70" style={{ width: `${values[2]}%` }} />
      </div>
      <span className="text-xs text-navy-300 font-mono flex-shrink-0 w-20 text-right">
        {values[0]}/{values[1]}/{values[2]}
      </span>
    </div>
  );
}
