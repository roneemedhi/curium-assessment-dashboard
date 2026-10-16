import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  FileText,
  RefreshCw,
  CheckCircle2,
  Stethoscope,
  Activity,
} from 'lucide-react';
import { premortemRisks, type PremortemRisk } from '@/data/premortemRisks';

const severityConfig = {
  Critical: { color: 'text-red-400', bg: 'bg-red-500/15', border: 'border-red-500/40' },
  High: { color: 'text-gold-400', bg: 'bg-gold-500/15', border: 'border-gold-500/40' },
  Medium: { color: 'text-teal-400', bg: 'bg-teal-500/15', border: 'border-teal-500/40' },
};

export default function PremortemSimulator() {
  const [step, setStep] = useState<'select' | 'report'>('select');
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);

  const toggleRisk = (id: string) => {
    setSelectedRisks((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const reset = () => {
    setSelectedRisks([]);
    setStep('select');
  };

  const selectedData = premortemRisks.filter((r) => selectedRisks.includes(r.id));
  const criticalCount = selectedData.filter((r) => r.severity === 'Critical').length;
  const highCount = selectedData.filter((r) => r.severity === 'High').length;
  const mediumCount = selectedData.filter((r) => r.severity === 'Medium').length;

  const overallRisk =
    criticalCount > 0
      ? 'Severe'
      : highCount >= 2
        ? 'Elevated'
        : highCount >= 1 || mediumCount >= 2
          ? 'Moderate'
          : 'Low';

  const overallColor =
    overallRisk === 'Severe'
      ? 'text-red-400 bg-red-500/15 border-red-500/40'
      : overallRisk === 'Elevated'
        ? 'text-gold-400 bg-gold-500/15 border-gold-500/40'
        : 'text-teal-400 bg-teal-500/15 border-teal-500/40';

  return (
    <section id="premortem" className="py-20 sm:py-28 bg-navy-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 mb-4">
            <Stethoscope className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-xs font-semibold tracking-wider uppercase">
              Tool 01 — Risk Simulation
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            The ERP Premortem Simulator
          </h2>
          <p className="mt-4 text-navy-200 max-w-2xl mx-auto leading-relaxed">
            Select the risks threatening your ERP implementation. We'll generate a
            simulated autopsy report with Curium-aligned, people-first intervention
            strategies — before it's too late.
          </p>
        </div>

        {step === 'select' && (
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-navy-200">
                Select all risks you recognise in your current implementation
              </p>
              <span className="text-sm font-semibold text-teal-300">
                {selectedRisks.length} selected
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {premortemRisks.map((risk) => {
                const selected = selectedRisks.includes(risk.id);
                const sev = severityConfig[risk.severity];
                return (
                  <button
                    key={risk.id}
                    onClick={() => toggleRisk(risk.id)}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 group ${
                      selected
                        ? 'bg-navy-700/60 border-teal-500/50 ring-1 ring-teal-500/30'
                        : 'bg-navy-800/40 border-navy-700 hover:border-navy-600 hover:bg-navy-800/60'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all ${
                          selected
                            ? 'bg-teal-500 border-teal-500'
                            : 'border-2 border-navy-600'
                        }`}
                      >
                        {selected && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3
                            className={`font-display font-semibold text-sm transition-colors ${
                              selected ? 'text-white' : 'text-navy-100'
                            }`}
                          >
                            {risk.label}
                          </h3>
                          <span
                            className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${sev.color} ${sev.bg} ${sev.border}`}
                          >
                            {risk.severity}
                          </span>
                        </div>
                        <p className="text-xs text-navy-300 leading-relaxed">
                          {risk.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-between p-5 rounded-xl bg-navy-800/50 border border-navy-700">
              <p className="text-sm text-navy-200 text-center sm:text-left">
                {selectedRisks.length === 0
                  ? 'Select one or more risks to generate your autopsy report.'
                  : `${selectedRisks.length} risk${selectedRisks.length > 1 ? 's' : ''} selected — ready to simulate.`}
              </p>
              <button
                onClick={() => setStep('report')}
                disabled={selectedRisks.length === 0}
                className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 disabled:bg-navy-700 disabled:text-navy-400 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-teal-500/20 disabled:shadow-none disabled:cursor-not-allowed"
              >
                Generate Autopsy Report
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 'report' && (
          <div className="animate-scale-in">
            {/* Report header */}
            <div className="rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 border border-navy-700 p-6 sm:p-8 mb-6">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white">
                      Simulated Autopsy Report
                    </h3>
                    <p className="text-xs text-navy-300">
                      Curium Solutions — People-First ERP Post-Mortem Analysis
                    </p>
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-lg border ${overallColor}`}>
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Overall Risk: {overallRisk}
                  </span>
                </div>
              </div>

              {/* Risk summary bars */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: 'Critical', count: criticalCount, color: 'bg-red-500' },
                  { label: 'High', count: highCount, color: 'bg-gold-500' },
                  { label: 'Medium', count: mediumCount, color: 'bg-teal-500' },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl bg-navy-900/50 border border-navy-700 p-4 text-center"
                  >
                    <div className={`text-3xl font-display font-bold text-white mb-1`}>
                      {s.count}
                    </div>
                    <div className="text-xs text-navy-300 uppercase tracking-wider">
                      {s.label} Risk{s.count !== 1 ? 's' : ''}
                    </div>
                    <div className={`mt-2 h-1.5 rounded-full ${s.color} opacity-60`} />
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-navy-300">
                <Activity className="w-3.5 h-3.5 text-teal-400" />
                Report generated from {selectedData.length} selected risk factor
                {selectedData.length > 1 ? 's' : ''}
              </div>
            </div>

            {/* Detailed interventions */}
            <div className="space-y-4 mb-8">
              {selectedData.map((risk: PremortemRisk, idx: number) => {
                const sev = severityConfig[risk.severity];
                return (
                  <div
                    key={risk.id}
                    className="rounded-xl bg-navy-800/50 border border-navy-700 p-5 hover:border-navy-600 transition-all animate-slide-in"
                    style={{ animationDelay: `${idx * 80}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-navy-700 border border-navy-600 flex items-center justify-center font-display font-bold text-teal-400">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h4 className="font-display font-semibold text-white">
                            {risk.label}
                          </h4>
                          <span
                            className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${sev.color} ${sev.bg} ${sev.border}`}
                          >
                            {risk.severity}
                          </span>
                        </div>
                        <div className="rounded-lg bg-teal-500/10 border border-teal-500/20 px-4 py-2.5 mb-3">
                          <p className="text-xs text-teal-300 font-semibold mb-0.5">
                            Recommended People-First Intervention
                          </p>
                          <p className="text-sm text-white">{risk.intervention}</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-navy-200 leading-relaxed">
                            {risk.curiumStrategy}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-4 justify-center">
              <button
                onClick={() => setStep('select')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-navy-700 hover:bg-navy-600 text-white font-medium rounded-xl transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Modify Selections
              </button>
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 px-5 py-3 bg-teal-500 hover:bg-teal-400 text-white font-semibold rounded-xl transition-all shadow-lg shadow-teal-500/20"
              >
                <RefreshCw className="w-4 h-4" />
                Start Over
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
