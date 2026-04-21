import { Zap, Activity, AlertCircle, TrendingDown, Cable, Shield } from 'lucide-react';
import { fmt } from '../utils/calculations';

function MetricCard({ label, value, unit, icon: Icon, accent = false, subtext }) {
  return (
    <div className={`glass-card-light p-4 flex flex-col gap-1 transition-all duration-200 hover:border-nokia-blue/40
                    ${accent ? 'border-nokia-blue/40 bg-nokia-blue/10' : ''}`}>
      <div className="flex items-center justify-between mb-1">
        <span className="result-label text-xs uppercase tracking-wide">{label}</span>
        {Icon && <Icon size={14} className={accent ? 'text-nokia-cyan' : 'text-slate-500'} />}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className={`text-xl font-bold ${accent ? 'text-nokia-cyan' : 'text-white'}`}>
          {value}
        </span>
        {unit && <span className="text-xs text-slate-500 font-medium">{unit}</span>}
      </div>
      {subtext && <span className="text-xs text-slate-500 mt-0.5">{subtext}</span>}
    </div>
  );
}

export default function SummaryCard({ calcResults }) {
  if (!calcResults) return null;
  const { inputs, results: r, minSectionRow } = calcResults;
  const hasSnorm = inputs.Snorm && inputs.Snorm > 0;

  const baseMetrics = [
    { label: 'Calculated Current (I)', value: fmt(r.I, 3), unit: 'A', icon: Zap },
    { label: 'Max Resistance — No Losses (Rmax)', value: fmt(r.Rmax, 4), unit: 'Ω', icon: Activity },
    { label: 'Power Loss (Ploss)', value: fmt(r.Ploss, 3), unit: 'W', icon: AlertCircle },
    { label: 'Current with Losses (Iloss)', value: fmt(r.Iloss, 3), unit: 'A', icon: Zap, accent: true },
    { label: 'Max Resistance — With Losses (Rloss)', value: fmt(r.Rloss, 3), unit: 'mΩ', icon: Activity },
    { label: 'Wire Section for ΔV (SΔV)', value: fmt(r.SdV, 3), unit: 'mm²', icon: Cable },
    { label: 'Min. Breaker Curve B/C', value: minSectionRow.breaker, unit: 'A', icon: Shield },
  ];

  const snormMetrics = hasSnorm ? [
    { label: 'Wire Resistance (Rwire)', value: fmt(r.Rwire, 3), unit: 'mΩ', icon: Activity },
    { label: 'Calculated Voltage Drop (ΔVcalc)', value: fmt(r.dVcalc, 3), unit: 'V', icon: TrendingDown, accent: true },
    { label: 'Real Cable Power Loss (Pcable)', value: fmt(r.Pcable, 3), unit: 'W', icon: Zap },
  ] : [];

  const allMetrics = [...baseMetrics, ...snormMetrics];

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-5 rounded-full bg-nokia-cyan" />
        <h3 className="section-title">Calculation Results — {inputs.material}</h3>
        <span className="ml-auto text-xs text-slate-500 font-medium">
          {inputs.projectName}
        </span>
      </div>

      {/* Input summary chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {[
          { label: 'P', val: `${inputs.P} W` },
          { label: 'Vsource', val: `${inputs.Vsource} V` },
          { label: 'ΔVmax', val: `${inputs.dVmax} V` },
          { label: 'T', val: `${inputs.T} °C` },
          { label: 'L', val: `${inputs.L} m` },
          inputs.Snorm ? { label: 'Snorm', val: `${inputs.Snorm} mm²` } : null,
        ].filter(Boolean).map(chip => (
          <span key={chip.label}
            className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800/80 border border-slate-700/60 text-slate-300">
            <span className="text-slate-500 mr-1">{chip.label}:</span>{chip.val}
          </span>
        ))}
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {allMetrics.map((m, i) => (
          <MetricCard key={i} {...m} />
        ))}
      </div>

      {/* Min Wire Section highlight */}
      <div className="mt-5 highlight-section flex items-center gap-4 flex-wrap">
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-1">Minimum Wire Section</p>
          <p className="text-4xl font-black text-white">
            {minSectionRow.minSection}
            <span className="text-lg font-medium text-nokia-cyan ml-1">mm²</span>
          </p>
        </div>
        <div className="w-px h-12 bg-slate-700/60 hidden sm:block" />
        <div className="flex gap-6">
          <div>
            <p className="text-xs text-slate-500 mb-0.5">Breaker Curve B/C</p>
            <p className="text-lg font-bold text-white">{minSectionRow.breaker} <span className="text-sm text-slate-400">A</span></p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-0.5">Iloss</p>
            <p className="text-lg font-bold text-nokia-cyan">{fmt(r.Iloss, 2)} <span className="text-sm text-slate-400">A</span></p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-0.5">Material</p>
            <p className="text-lg font-bold text-white">{inputs.material}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
