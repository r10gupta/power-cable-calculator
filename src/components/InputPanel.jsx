import { useState, useEffect } from 'react';
import {
  ChevronLeft, ChevronRight, Calculator, AlertTriangle, Info,
  Zap, Thermometer, Ruler, Cable
} from 'lucide-react';
import { VSOURCE_OPTIONS, TEMP_OPTIONS } from '../data/constants';

const MATERIAL_OPTIONS = ['Copper', 'Aluminum'];
const CORES_OPTIONS = ['Any', '1', '2', '3', '4', '5', '6'];

function FieldGroup({ label, icon: Icon, children, error, hint }) {
  return (
    <div className="mb-4">
      <label className="form-label flex items-center gap-1.5">
        {Icon && <Icon size={11} className="text-nokia-cyan" />}
        {label}
      </label>
      {children}
      {error && (
        <p className="form-error">
          <AlertTriangle size={11} /> {error}
        </p>
      )}
      {hint && !error && (
        <p className="text-slate-500 text-xs mt-1 flex items-center gap-1">
          <Info size={10} /> {hint}
        </p>
      )}
    </div>
  );
}

export default function InputPanel({ onCalculate, onReset, collapsed, onToggle }) {
  const [form, setForm] = useState({
    projectName: '',
    material: 'Copper',
    cores: 'Any',
    P: '',
    Vsource: 48,
    dVmax: '',
    T: 45,
    L: '',
    Snorm: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Validation
  const validate = (f) => {
    const e = {};
    if (!f.projectName?.trim()) e.projectName = 'Project name is required';
    if (!f.P || isNaN(f.P) || Number(f.P) <= 0) e.P = 'Must be a positive number';
    if (!f.dVmax || isNaN(f.dVmax) || Number(f.dVmax) <= 0) e.dVmax = 'Must be a positive number';
    else if ((Number(f.Vsource) - Number(f.dVmax)) < 36) {
      e.dVmax = `ΔVmax too high — Vsource(${f.Vsource}) − ΔVmax must be ≥ 36 V (currently ${(Number(f.Vsource) - Number(f.dVmax)).toFixed(1)} V)`;
    }
    if (!f.L || isNaN(f.L) || Number(f.L) <= 0) e.L = 'Must be a positive number';
    if (f.Snorm && (isNaN(f.Snorm) || Number(f.Snorm) <= 0)) e.Snorm = 'Must be a positive number if provided';
    return e;
  };

  useEffect(() => {
    const e = validate(form);
    setErrors(e);
  }, [form]);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const isValid = Object.keys(validate(form)).length === 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Touch all fields
    const allTouched = {};
    Object.keys(form).forEach(k => (allTouched[k] = true));
    setTouched(allTouched);
    if (!isValid) return;

    onCalculate({
      ...form,
      P: Number(form.P),
      Vsource: Number(form.Vsource),
      dVmax: Number(form.dVmax),
      T: Number(form.T),
      L: Number(form.L),
      Snorm: form.Snorm ? Number(form.Snorm) : null,
    });
  };

  const fieldError = (field) => touched[field] ? errors[field] : undefined;

  const vsourceInfo = form.dVmax
    ? `Min radio voltage = ${(Number(form.Vsource) - Number(form.dVmax)).toFixed(1)} V`
    : null;

  if (collapsed) {
    return (
      <div className="w-12 glass-card flex flex-col items-center py-4 gap-4 transition-all duration-300">
        <button
          onClick={onToggle}
          className="w-8 h-8 rounded-lg bg-nokia-blue/20 hover:bg-nokia-blue/40 flex items-center justify-center
                     text-nokia-cyan transition-all duration-200"
          title="Expand input panel"
        >
          <ChevronRight size={16} />
        </button>
        <div className="flex flex-col gap-3 mt-4">
          {[Calculator, Zap, Thermometer, Ruler].map((Icon, i) => (
            <Icon key={i} size={16} className="text-slate-500" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside className="w-80 glass-card flex flex-col transition-all duration-300 animate-slide-in overflow-hidden">
      {/* Panel header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700/50"
           style={{ background: 'linear-gradient(135deg, rgba(18,65,145,0.4), rgba(0,184,241,0.08))' }}>
        <div>
          <h2 className="font-bold text-white text-sm">Input Parameters</h2>
          <p className="text-slate-400 text-xs mt-0.5">Configure cable calculation</p>
        </div>
        <button
          onClick={onToggle}
          className="w-8 h-8 rounded-lg bg-nokia-blue/20 hover:bg-nokia-blue/40 flex items-center justify-center
                     text-nokia-cyan transition-all duration-200"
          title="Collapse panel"
        >
          <ChevronLeft size={16} />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 py-5">

        {/* Project Name */}
        <FieldGroup label="Project Name" error={fieldError('projectName')}>
          <input
            id="projectName"
            type="text"
            className={`form-input ${fieldError('projectName') ? 'error' : ''}`}
            placeholder="e.g. Site-NKL-2025-A"
            value={form.projectName}
            onChange={e => handleChange('projectName', e.target.value)}
            onBlur={() => handleBlur('projectName')}
          />
        </FieldGroup>

        <hr className="divider" />

        {/* Material */}
        <FieldGroup label="Material" icon={Cable}>
          <select
            id="material"
            className="form-select"
            value={form.material}
            onChange={e => handleChange('material', e.target.value)}
          >
            {MATERIAL_OPTIONS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </FieldGroup>

        {/* No. of Cores */}
        <FieldGroup label="No. of Cores" hint="Optional filter for cable suggestions">
          <select
            id="cores"
            className="form-select"
            value={form.cores}
            onChange={e => handleChange('cores', e.target.value)}
          >
            {CORES_OPTIONS.map(c => <option key={c} value={c}>{c === 'Any' ? 'Any (no filter)' : `${c} Core${c > 1 ? 's' : ''}`}</option>)}
          </select>
        </FieldGroup>

        <hr className="divider" />

        {/* Power Consumption */}
        <FieldGroup label="Power Consumption at Radio (P)" icon={Zap} error={fieldError('P')}>
          <div className="relative">
            <input
              id="P"
              type="number"
              step="any"
              min="0"
              className={`form-input pr-10 ${fieldError('P') ? 'error' : ''}`}
              placeholder="e.g. 500"
              value={form.P}
              onChange={e => handleChange('P', e.target.value)}
              onBlur={() => handleBlur('P')}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-medium">W</span>
          </div>
        </FieldGroup>

        {/* DC Voltage Source */}
        <FieldGroup label="DC Voltage on Source Side (Vsource)" icon={Zap}>
          <select
            id="Vsource"
            className="form-select"
            value={form.Vsource}
            onChange={e => handleChange('Vsource', e.target.value)}
          >
            {VSOURCE_OPTIONS.map(v => <option key={v} value={v}>{v} V</option>)}
          </select>
          {vsourceInfo && (
            <p className="text-slate-500 text-xs mt-1 flex items-center gap-1">
              <Info size={10} /> {vsourceInfo}
            </p>
          )}
        </FieldGroup>

        {/* Max Allowed Voltage Drop */}
        <FieldGroup
          label="Maximum Allowed Voltage Drop (ΔVmax)"
          error={fieldError('dVmax')}
          hint={!fieldError('dVmax') && form.Vsource ? `Vsource − ΔVmax must be ≥ 36 V` : undefined}
        >
          <div className="relative">
            <input
              id="dVmax"
              type="number"
              step="any"
              min="0"
              className={`form-input pr-8 ${fieldError('dVmax') ? 'error' : ''}`}
              placeholder="e.g. 5"
              value={form.dVmax}
              onChange={e => handleChange('dVmax', e.target.value)}
              onBlur={() => handleBlur('dVmax')}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-medium">V</span>
          </div>
        </FieldGroup>

        <hr className="divider" />

        {/* Temperature */}
        <FieldGroup label="Temperature (T)" icon={Thermometer}>
          <select
            id="T"
            className="form-select"
            value={form.T}
            onChange={e => handleChange('T', e.target.value)}
          >
            {TEMP_OPTIONS.map(t => <option key={t} value={t}>{t} °C</option>)}
          </select>
        </FieldGroup>

        {/* Cable Length */}
        <FieldGroup label="Single Cable Length (L)" icon={Ruler} error={fieldError('L')}>
          <div className="relative">
            <input
              id="L"
              type="number"
              step="any"
              min="0"
              className={`form-input pr-8 ${fieldError('L') ? 'error' : ''}`}
              placeholder="e.g. 50"
              value={form.L}
              onChange={e => handleChange('L', e.target.value)}
              onBlur={() => handleBlur('L')}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-medium">m</span>
          </div>
        </FieldGroup>

        <hr className="divider" />

        {/* Normalized Wire Section */}
        <FieldGroup
          label="Normalized Wire Section (Snorm)"
          error={fieldError('Snorm')}
          hint="Optional — enables Rwire, ΔVcalc & Pcable"
        >
          <div className="relative">
            <input
              id="Snorm"
              type="number"
              step="any"
              min="0"
              className={`form-input pr-12 ${fieldError('Snorm') ? 'error' : ''}`}
              placeholder="e.g. 10"
              value={form.Snorm}
              onChange={e => handleChange('Snorm', e.target.value)}
              onBlur={() => handleBlur('Snorm')}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-medium">mm²</span>
          </div>
        </FieldGroup>

      </form>

      {/* Action buttons */}
      <div className="px-5 py-4 border-t border-slate-700/50 space-y-2.5">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!isValid}
          className="nokia-btn w-full"
          id="btn-calculate"
        >
          <Calculator size={15} />
          Calculate
        </button>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="nokia-btn-ghost w-full"
            id="btn-reset"
          >
            Reset All
          </button>
        )}
      </div>
    </aside>
  );
}
