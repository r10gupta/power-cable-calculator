import { useState, useRef } from 'react';
import {
  FileDown, LogOut, Crosshair, Zap, Settings2, LayoutDashboard,
  CheckCircle, AlertCircle
} from 'lucide-react';
import InputPanel from './components/InputPanel';
import SummaryCard from './components/SummaryCard';
import ProtectionTable from './components/ProtectionTable';
import VoltageDropTable from './components/VoltageDropTable';
import CableSuggestions from './components/CableSuggestions';
import ConfirmDialog from './components/ConfirmDialog';
import { calculate } from './utils/calculations';
import { exportToPDF } from './utils/pdfExport';

function NokiaLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex items-center justify-center w-8 h-8 rounded-lg nokia-gradient">
        <Zap size={16} className="text-white" />
      </div>
      <div>
        <span className="font-black text-lg text-white tracking-tight">NOKIA</span>
        <span className="text-nokia-cyan font-light text-xs ml-2 hidden sm:inline">
          DC Power Cable Calculator
        </span>
      </div>
    </div>
  );
}

function EmptyState({ onStart }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 py-20 animate-fade-in text-center px-4">
      {/* Animated icon */}
      <div className="relative mb-8">
        <div className="w-28 h-28 rounded-full nokia-gradient opacity-20 animate-pulse-soft absolute inset-0" />
        <div className="w-28 h-28 rounded-full flex items-center justify-center relative">
          <div className="w-20 h-20 rounded-2xl nokia-gradient flex items-center justify-center
                          shadow-nokia-lg">
            <Zap size={36} className="text-white" />
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-3">
        Ready to calculate
      </h2>
      <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
        Fill in the project parameters on the left panel and click{' '}
        <strong className="text-white">Calculate</strong> to generate cable recommendations,
        voltage drop analysis, and protection tables.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full">
        {[
          { icon: Settings2, label: 'Configure Inputs', desc: 'Set power, voltage, temperature & cable length' },
          { icon: LayoutDashboard, label: 'View Results', desc: 'Calculated current, resistance & section sizes' },
          { icon: CheckCircle, label: 'Export PDF', desc: 'Download a formatted Nokia-branded report' },
        ].map(({ icon: Icon, label, desc }) => (
          <div key={label} className="glass-card-light p-4 text-left">
            <Icon size={18} className="text-nokia-cyan mb-2" />
            <p className="text-sm font-semibold text-white mb-1">{label}</p>
            <p className="text-xs text-slate-500">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [calcResults, setCalcResults] = useState(null);
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [notification, setNotification] = useState(null);

  const voltageTableRef = useRef(null);

  const showNotify = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const handleCalculate = (inputs) => {
    try {
      const results = calculate(inputs);
      setCalcResults(results);
      showNotify('Calculation complete!', 'success');
    } catch (err) {
      showNotify(`Calculation error: ${err.message}`, 'error');
    }
  };

  const handleReset = () => {
    if (calcResults) {
      setShowConfirm(true);
    }
  };

  const handleConfirmExit = () => {
    setCalcResults(null);
    setShowConfirm(false);
    showNotify('Calculation cleared.', 'info');
  };

  const handleExportPDF = () => {
    if (!calcResults) return;
    try {
      exportToPDF(calcResults);
      showNotify('PDF exported successfully!', 'success');
    } catch (err) {
      showNotify('PDF export failed. Please try again.', 'error');
    }
  };

  const scrollToVoltageTable = () => {
    if (voltageTableRef.current) {
      voltageTableRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Top Nav ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-slate-700/50"
              style={{ background: 'rgba(10,15,30,0.85)', backdropFilter: 'blur(20px)' }}>
        <div className="flex items-center justify-between px-4 md:px-6 h-14">
          <NokiaLogo />

          {/* Actions */}
          <div className="flex items-center gap-2">
            {calcResults && (
              <>
                <button
                  onClick={scrollToVoltageTable}
                  className="nokia-btn-ghost hidden sm:inline-flex"
                  id="btn-center-view"
                  title="Jump to Voltage Drop Table"
                >
                  <Crosshair size={15} />
                  <span className="hidden md:inline">Center View</span>
                </button>

                <button
                  onClick={handleExportPDF}
                  className="nokia-btn"
                  id="btn-export-pdf"
                >
                  <FileDown size={15} />
                  <span className="hidden sm:inline">Export PDF</span>
                </button>

                <button
                  onClick={() => setShowConfirm(true)}
                  className="nokia-btn-danger"
                  id="btn-exit"
                  title="Exit calculation"
                >
                  <LogOut size={15} />
                  <span className="hidden sm:inline">Exit</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Project name sub-bar (when results shown) */}
        {calcResults && (
          <div className="px-4 md:px-6 py-1.5 border-t border-slate-800/60 flex items-center gap-3"
               style={{ background: 'rgba(18,65,145,0.1)' }}>
            <span className="text-xs text-slate-500">Project:</span>
            <span className="text-xs font-semibold text-white">{calcResults.inputs.projectName}</span>
            <span className="w-px h-3 bg-slate-700" />
            <span className="text-xs text-slate-500">Material:</span>
            <span className="text-xs font-semibold text-white">{calcResults.inputs.material}</span>
            <span className="w-px h-3 bg-slate-700" />
            <span className="text-xs text-slate-500">Min Section:</span>
            <span className="text-xs font-bold text-nokia-cyan">{calcResults.minSectionRow.minSection} mm²</span>
          </div>
        )}
      </header>

      {/* ── Main layout ─────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Input Panel */}
        <InputPanel
          onCalculate={handleCalculate}
          onReset={calcResults ? handleReset : null}
          collapsed={panelCollapsed}
          onToggle={() => setPanelCollapsed(c => !c)}
        />

        {/* Results Area */}
        <main className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-8 min-w-0">
          {!calcResults ? (
            <EmptyState />
          ) : (
            <>
              {/* Summary Card */}
              <section id="summary" className="glass-card p-5">
                <SummaryCard calcResults={calcResults} />
              </section>

              {/* Protection Table */}
              <section id="protection" className="glass-card p-5">
                <ProtectionTable calcResults={calcResults} />
              </section>

              {/* Voltage Drop Table */}
              <section id="voltage-drop" className="glass-card p-5">
                <VoltageDropTable
                  calcResults={calcResults}
                  tableRef={voltageTableRef}
                />
              </section>

              {/* Cable Suggestions */}
              <section id="suggestions" className="glass-card p-5">
                <CableSuggestions calcResults={calcResults} />
              </section>

              {/* Footer spacer */}
              <div className="h-8" />
            </>
          )}
        </main>
      </div>

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-800/60 px-6 py-3 flex items-center justify-between
                         text-xs text-slate-600"
              style={{ background: 'rgba(10,15,30,0.6)' }}>
        <span>© {new Date().getFullYear()} Nokia Corporation — Internal Tool</span>
        <span>IEC 60364-5-52 · DIN 57100 · NBN C15-364-523</span>
      </footer>

      {/* ── Confirmation Dialog ──────────────────────────────────────────────── */}
      <ConfirmDialog
        isOpen={showConfirm}
        onConfirm={handleConfirmExit}
        onCancel={() => setShowConfirm(false)}
      />

      {/* ── Toast Notification ───────────────────────────────────────────────── */}
      {notification && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5
                        rounded-xl shadow-nokia-lg text-sm font-medium animate-fade-in border
                        ${notification.type === 'success'
                          ? 'bg-green-900/80 border-green-500/30 text-green-300'
                          : notification.type === 'error'
                          ? 'bg-red-900/80 border-red-500/30 text-red-300'
                          : 'bg-slate-800/90 border-slate-600/40 text-slate-300'}`}
             style={{ backdropFilter: 'blur(12px)' }}>
          {notification.type === 'success'
            ? <CheckCircle size={16} className="text-green-400" />
            : <AlertCircle size={16} className="text-red-400" />}
          {notification.msg}
        </div>
      )}
    </div>
  );
}
