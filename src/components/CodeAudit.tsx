import { useState } from 'react';
import {
  Users,
  LayoutGrid,
  Zap,
  Compass,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  ClipboardCheck,
} from 'lucide-react';
import { codeQuestions, pillarConfig } from '@/data/codeAudit';
import RadarChart from '@/components/RadarChart';

type Pillar = 'Connect' | 'Organise' | 'Drive' | 'Explore';

const pillarIcons = {
  Connect: Users,
  Organise: LayoutGrid,
  Drive: Zap,
  Explore: Compass,
};

const scaleLabels = [
  { value: 1, label: 'Strongly Disagree' },
  { value: 2, label: 'Disagree' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'Agree' },
  { value: 5, label: 'Strongly Agree' },
];

export default function CodeAudit() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = codeQuestions[step];
  const totalSteps = codeQuestions.length;
  const progress = ((step + 1) / totalSteps) * 100;

  const pillarScores: Record<Pillar, number> = {
    Connect: 0,
    Organise: 0,
    Drive: 0,
    Explore: 0,
  };

  (Object.keys(pillarScores) as Pillar[]).forEach((pillar) => {
    const qs = codeQuestions.filter((q) => q.pillar === pillar);
    const total = qs.reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    pillarScores[pillar] = qs.length > 0 ? total / qs.length : 0;
  });

  const overallScore =
    (Object.values(pillarScores).reduce((a, b) => a + b, 0) / 4).toFixed(1);

  const handleAnswer = (value: number) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
    setTimeout(() => {
      if (step < totalSteps - 1) {
        setStep(step + 1);
      } else {
        setShowResults(true);
      }
    }, 250);
  };

  const goBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const radarData = (Object.keys(pillarScores) as Pillar[]).map((pillar) => ({
    label: pillar,
    value: pillarScores[pillar],
    color: pillarConfig[pillar].color,
  }));

  const getHealthLabel = (score: number) => {
    if (score >= 4.2) return { label: 'Excellent', color: 'text-teal-400', bg: 'bg-teal-500/15', border: 'border-teal-500/40' };
    if (score >= 3.5) return { label: 'Good', color: 'text-teal-300', bg: 'bg-teal-500/10', border: 'border-teal-500/30' };
    if (score >= 2.5) return { label: 'Fair', color: 'text-gold-400', bg: 'bg-gold-500/15', border: 'border-gold-500/40' };
    return { label: 'Needs Attention', color: 'text-red-400', bg: 'bg-red-500/15', border: 'border-red-500/40' };
  };

  const overallHealth = getHealthLabel(Number(overallScore));

  return (
    <section id="code-audit" className="py-20 sm:py-28 bg-navy-950 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-navy-400/5 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-400/10 border border-navy-400/30 mb-4">
            <ClipboardCheck className="w-4 h-4 text-navy-200" />
            <span className="text-navy-100 text-xs font-semibold tracking-wider uppercase">
              Tool 03 — Team Health Audit
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            The Team CODE Audit
          </h2>
          <p className="mt-4 text-navy-200 max-w-2xl mx-auto leading-relaxed">
            Score your organisation across four dimensions: Connect, Organise,
            Drive, and Explore. Get a custom radar chart of your team's health —
            because high-performing teams are built on trust, clarity, and curiosity.
          </p>
        </div>

        {/* Pillar overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {(Object.keys(pillarConfig) as Pillar[]).map((pillar) => {
            const Icon = pillarIcons[pillar];
            const cfg = pillarConfig[pillar];
            return (
              <div
                key={pillar}
                className="rounded-xl bg-navy-800/40 border border-navy-700 p-4 text-center hover:border-navy-600 transition-all"
              >
                <div
                  className="w-10 h-10 rounded-lg mx-auto mb-2 flex items-center justify-center"
                  style={{ backgroundColor: `${cfg.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: cfg.color }} />
                </div>
                <h4 className="font-display font-bold text-white text-sm mb-1">{pillar}</h4>
                <p className="text-xs text-navy-300 leading-relaxed">{cfg.description}</p>
              </div>
            );
          })}
        </div>

        {!showResults ? (
          <div className="max-w-2xl mx-auto">
            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-navy-200">
                  Question {step + 1} of {totalSteps}
                </span>
                <span className="text-sm font-semibold text-teal-300">
                  {Math.round(progress)}% Complete
                </span>
              </div>
              <div className="h-2 rounded-full bg-navy-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-teal-400 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Pillar indicator */}
            <div className="flex items-center gap-2 mb-4">
              {(() => {
                const Icon = pillarIcons[currentQuestion.pillar];
                const cfg = pillarConfig[currentQuestion.pillar];
                return (
                  <>
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${cfg.color}20` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: cfg.color }} />
                    </div>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: cfg.color }}
                    >
                      {currentQuestion.pillar}
                    </span>
                  </>
                );
              })()}
            </div>

            {/* Question */}
            <div
              key={currentQuestion.id}
              className="rounded-2xl bg-navy-800/50 border border-navy-700 p-6 sm:p-8 mb-6 animate-fade-in-up"
            >
              <p className="font-display text-lg sm:text-xl text-white leading-relaxed mb-6">
                {currentQuestion.question}
              </p>

              <div className="space-y-2">
                {scaleLabels.map((opt) => {
                  const selected = answers[currentQuestion.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleAnswer(opt.value)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center gap-3 group ${
                        selected
                          ? 'bg-teal-500/15 border-teal-500/50 ring-1 ring-teal-500/30'
                          : 'bg-navy-900/40 border-navy-700 hover:border-navy-600 hover:bg-navy-900/60'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all border-2 ${
                          selected
                            ? 'bg-teal-500 border-teal-500'
                            : 'border-navy-600 group-hover:border-navy-500'
                        }`}
                      >
                        {selected && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </div>
                      <span
                        className={`text-sm font-medium ${
                          selected ? 'text-white' : 'text-navy-100'
                        }`}
                      >
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={goBack}
                disabled={step === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm text-navy-200 hover:text-white disabled:text-navy-600 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <span className="text-xs text-navy-400">
                {Object.keys(answers).length} of {totalSteps} answered
              </span>
            </div>
          </div>
        ) : (
          <div className="animate-scale-in">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Radar Chart */}
              <div className="rounded-2xl bg-navy-800/50 border border-navy-700 p-6 sm:p-8 text-center">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display font-semibold text-white text-lg">
                    Team Health Radar
                  </h3>
                  <div className={`px-3 py-1.5 rounded-full border ${overallHealth.color} ${overallHealth.bg} ${overallHealth.border}`}>
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {overallHealth.label}
                    </span>
                  </div>
                </div>

                <div className="flex justify-center mb-6">
                  <RadarChart data={radarData} size={380} max={5} />
                </div>

                <div className="rounded-xl bg-navy-900/50 border border-navy-700 p-4">
                  <p className="text-xs text-navy-300 uppercase tracking-wider mb-1">
                    Overall CODE Score
                  </p>
                  <p className="font-display text-4xl font-bold text-teal-400">
                    {overallScore}
                    <span className="text-lg text-navy-300">/5.0</span>
                  </p>
                </div>
              </div>

              {/* Pillar breakdown */}
              <div className="space-y-3">
                <h3 className="font-display font-semibold text-white text-lg mb-4">
                  Dimension Breakdown
                </h3>
                {(Object.keys(pillarScores) as Pillar[]).map((pillar) => {
                  const score = pillarScores[pillar];
                  const health = getHealthLabel(score);
                  const cfg = pillarConfig[pillar];
                  const Icon = pillarIcons[pillar];
                  return (
                    <div
                      key={pillar}
                      className="rounded-xl bg-navy-800/50 border border-navy-700 p-5 animate-slide-in"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${cfg.color}20` }}
                          >
                            <Icon className="w-5 h-5" style={{ color: cfg.color }} />
                          </div>
                          <div>
                            <h4 className="font-display font-bold text-white text-sm">
                              {pillar}
                            </h4>
                            <span className={`text-xs font-semibold ${health.color}`}>
                              {health.label}
                            </span>
                          </div>
                        </div>
                        <span className="font-display text-2xl font-bold text-white tabular-nums">
                          {score.toFixed(1)}
                          <span className="text-sm text-navy-400">/5</span>
                        </span>
                      </div>
                      {/* Score bar */}
                      <div className="h-2 rounded-full bg-navy-700 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700 ease-out"
                          style={{
                            width: `${(score / 5) * 100}%`,
                            backgroundColor: cfg.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-teal-500 hover:bg-teal-400 text-white font-semibold rounded-xl transition-all shadow-lg shadow-teal-500/20"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Retake Audit
                  </button>
                  <a
                    href="#cta"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-navy-700 hover:bg-navy-600 text-white font-medium rounded-xl transition-all"
                  >
                    Discuss Your Results
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
