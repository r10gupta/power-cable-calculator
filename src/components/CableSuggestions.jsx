import { useState } from 'react';
import { Cable, ExternalLink, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

export default function CableSuggestions({ calcResults }) {
  const [collapsed, setCollapsed] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);

  if (!calcResults) return null;
  const { suggestions, minSectionRow, inputs } = calcResults;

  const handleCableClick = (cable) => {
    // Simulate catalog link — in production this would navigate to Nokia SI catalog
    alert(`Opening Nokia SI Catalog for: ${cable.siCode}\n${cable.description}`);
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <button
        className="flex items-center justify-between w-full mb-3 group"
        onClick={() => setCollapsed(c => !c)}
      >
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 rounded-full bg-green-400" />
          <h3 className="section-title">Cable Suggestions</h3>
          <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-bold
                          bg-green-500/15 text-green-400 border border-green-500/20">
            {suggestions.length} cables
          </span>
        </div>
        <span className="text-slate-500 group-hover:text-slate-300 transition-colors">
          {collapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </span>
      </button>

      {!collapsed && (
        <>
          {/* Filter summary */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="badge-success">
              <CheckCircle2 size={10} />
              Min Section: {minSectionRow.minSection} mm²
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold
                            bg-slate-700/50 text-slate-300 border border-slate-700/60">
              Material: {inputs.material}
            </span>
            {inputs.cores && inputs.cores !== 'Any' && (
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold
                              bg-slate-700/50 text-slate-300 border border-slate-700/60">
                Cores: {inputs.cores}
              </span>
            )}
            <span className="text-xs text-slate-500 self-center">
              Click any row to open catalog
            </span>
          </div>

          <div className="table-scroll rounded-xl border border-slate-700/50">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="table-header-left whitespace-nowrap">SI Code</th>
                  <th className="table-header-left whitespace-nowrap">Description</th>
                  <th className="table-header whitespace-nowrap">Section (mm²)</th>
                  <th className="table-header whitespace-nowrap">Cores</th>
                  <th className="table-header whitespace-nowrap">Catalog</th>
                </tr>
              </thead>
              <tbody>
                {suggestions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-slate-500">
                      No cables found matching the current filters.
                    </td>
                  </tr>
                ) : (
                  suggestions.map((cable, i) => (
                    <tr
                      key={cable.siCode}
                      className={`tr-hover ${i % 2 === 0 ? 'bg-slate-900/30' : 'bg-slate-900/10'}
                                  ${hoveredRow === cable.siCode ? 'bg-nokia-blue/15' : ''}`}
                      onMouseEnter={() => setHoveredRow(cable.siCode)}
                      onMouseLeave={() => setHoveredRow(null)}
                      onClick={() => handleCableClick(cable)}
                    >
                      <td className="table-cell-left">
                        <span className="font-mono text-nokia-cyan text-xs font-bold
                                        px-2 py-0.5 rounded bg-nokia-blue/15 border border-nokia-blue/20">
                          {cable.siCode}
                        </span>
                      </td>
                      <td className="table-cell-left">
                        <div className="flex items-center gap-2">
                          <Cable size={13} className="text-slate-500 flex-shrink-0" />
                          <span className="text-slate-200 text-xs">{cable.description}</span>
                        </div>
                      </td>
                      <td className="table-cell">
                        <span className="font-bold text-white">{cable.section}</span>
                        <span className="text-slate-500 text-xs ml-1">mm²</span>
                      </td>
                      <td className="table-cell">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full
                                        bg-slate-700/50 text-slate-300 text-xs font-bold border border-slate-600/50">
                          {cable.cores}
                        </span>
                      </td>
                      <td className="table-cell">
                        <span className="inline-flex items-center gap-1 text-nokia-cyan hover:text-white
                                        text-xs font-medium transition-colors">
                          <ExternalLink size={12} />
                          View
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {suggestions.length > 0 && (
            <p className="text-xs text-slate-500 mt-2">
              * Mock catalog data. In production, rows link to the Nokia SI cable catalog.
            </p>
          )}
        </>
      )}
    </div>
  );
}
