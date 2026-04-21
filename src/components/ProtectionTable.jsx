import { Shield, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { fmt } from '../utils/calculations';

export default function ProtectionTable({ calcResults }) {
  const [collapsed, setCollapsed] = useState(false);
  if (!calcResults) return null;

  const { filteredProtection, results: r, inputs } = calcResults;

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <button
        className="flex items-center justify-between w-full mb-3 group"
        onClick={() => setCollapsed(c => !c)}
      >
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 rounded-full bg-amber-400" />
          <h3 className="section-title">Cable Protection Table</h3>
          <span className="text-xs text-slate-500 ml-1">
            (IEC 60364-5-52 · DIN 57100 · NBN C15-364-523)
          </span>
        </div>
        <span className="text-slate-500 group-hover:text-slate-300 transition-colors">
          {collapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </span>
      </button>

      {!collapsed && (
        <>
          {/* Context info */}
          <div className="flex flex-wrap gap-3 mb-3">
            <span className="badge-warning">
              <Shield size={10} />
              Iloss = {fmt(r.Iloss, 2)} A — rows where Breaker &amp; Fuse &gt; Iloss shown
            </span>
            <span className="text-xs text-slate-500 self-center">
              {filteredProtection.length} eligible section{filteredProtection.length !== 1 ? 's' : ''} for {inputs.material}
            </span>
          </div>

          <div className="table-scroll rounded-xl border border-slate-700/50">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="table-header-left sticky left-0 bg-slate-900/90 backdrop-blur-sm z-10 min-w-[120px]">
                    Section (mm²)
                  </th>
                  <th className="table-header whitespace-nowrap">Max Current +90°C ERP (A)</th>
                  <th className="table-header whitespace-nowrap">Max Current +70°C PVC (A)</th>
                  <th className="table-header whitespace-nowrap">Melting Fuse gG/gL (A)</th>
                  <th className="table-header whitespace-nowrap">Breaker Curve B/C (A)</th>
                </tr>
              </thead>
              <tbody>
                {filteredProtection.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-slate-500 text-sm">
                      No eligible cable sections for current Iloss ({fmt(r.Iloss, 2)} A)
                    </td>
                  </tr>
                ) : (
                  filteredProtection.map((row, i) => (
                    <tr
                      key={row.section}
                      className={`tr-hover ${i % 2 === 0 ? 'bg-slate-900/30' : 'bg-slate-900/10'}`}
                    >
                      <td className="table-cell-left sticky left-0 bg-slate-900/90 backdrop-blur-sm font-bold text-nokia-cyan">
                        {row.section} mm²
                      </td>
                      <td className="table-cell font-medium text-green-400">{row.erp90}</td>
                      <td className="table-cell font-medium text-blue-400">{row.pvc70}</td>
                      <td className="table-cell">{row.fuse}</td>
                      <td className="table-cell">
                        <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md
                                         bg-nokia-blue/20 text-nokia-cyan font-bold text-xs border border-nokia-blue/30">
                          {row.breaker}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
