import { useRef, useState } from 'react';
import { Crosshair, ChevronDown, ChevronUp, CheckCircle2, XCircle } from 'lucide-react';
import { LENGTH_COLUMNS } from '../data/constants';
import { fmt } from '../utils/calculations';

export default function VoltageDropTable({ calcResults, tableRef }) {
  const [collapsed, setCollapsed] = useState(false);
  if (!calcResults) return null;

  const { voltageDropTable, inputs } = calcResults;

  const passCount = voltageDropTable.reduce(
    (acc, row) => acc + row.lengths.filter(c => c.pass).length, 0
  );
  const totalCells = voltageDropTable.reduce((acc, row) => acc + row.lengths.length, 0);

  return (
    <div className="animate-fade-in" ref={tableRef}>
      {/* Header */}
      <button
        className="flex items-center justify-between w-full mb-3 group"
        onClick={() => setCollapsed(c => !c)}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <div className="w-1 h-5 rounded-full bg-nokia-cyan" />
          <h3 className="section-title">Voltage Drop @ Temperature Table</h3>
          <span className="text-xs text-slate-500">T = {inputs.T}°C · {inputs.material}</span>
        </div>
        <span className="text-slate-500 group-hover:text-slate-300 transition-colors">
          {collapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </span>
      </button>

      {!collapsed && (
        <>
          {/* Stats bar */}
          <div className="flex flex-wrap gap-3 mb-3">
            <span className="badge-success">
              <CheckCircle2 size={10} />
              {passCount} cells pass (ΔV &lt; {inputs.dVmax} V)
            </span>
            <span className="badge-danger">
              <XCircle size={10} />
              {totalCells - passCount} cells exceed ΔVmax
            </span>
            <span className="text-xs text-slate-500 self-center">
              {voltageDropTable.length} wire section{voltageDropTable.length !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mb-3 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-green-500/20 border border-green-500/30" />
              ΔV &lt; ΔVmax ✅
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-red-500/20 border border-red-500/30" />
              ΔV ≥ ΔVmax ❎
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-nokia-blue/20 border border-nokia-blue/30" />
              Lmax column
            </span>
          </div>

          <div className="table-scroll rounded-xl border border-slate-700/50">
            <table className="text-xs border-collapse" style={{ minWidth: 'max-content' }}>
              <thead>
                <tr>
                  <th className="table-header-left sticky left-0 bg-slate-900/95 backdrop-blur-sm z-10 min-w-[90px] whitespace-nowrap">
                    Section (mm²)
                  </th>
                  {LENGTH_COLUMNS.map(L => (
                    <th key={L} className="table-header whitespace-nowrap min-w-[72px]">
                      {L} m
                    </th>
                  ))}
                  <th className="table-header whitespace-nowrap min-w-[80px] bg-nokia-blue/30 text-nokia-cyan">
                    Lmax (m)
                  </th>
                </tr>
              </thead>
              <tbody>
                {voltageDropTable.length === 0 ? (
                  <tr>
                    <td colSpan={LENGTH_COLUMNS.length + 2}
                        className="text-center py-8 text-slate-500">
                      No data — run calculation first
                    </td>
                  </tr>
                ) : (
                  voltageDropTable.map((row, ri) => (
                    <tr
                      key={row.section}
                      className={ri % 2 === 0 ? 'bg-slate-900/30' : 'bg-slate-900/10'}
                    >
                      {/* Section label */}
                      <td className="table-cell-left sticky left-0 bg-slate-900/95 backdrop-blur-sm font-bold text-nokia-cyan whitespace-nowrap z-10">
                        {row.section} mm²
                      </td>

                      {/* VD cells */}
                      {row.lengths.map(cell => (
                        <td key={cell.L} className="p-1">
                          <div className={cell.pass ? 'vd-cell-pass' : 'vd-cell-fail'}>
                            <span className="block">{fmt(cell.vd, 2)}</span>
                            <span>{cell.pass ? '✅' : '❎'}</span>
                          </div>
                        </td>
                      ))}

                      {/* Lmax */}
                      <td className="p-1">
                        <div className="text-center text-xs font-semibold py-1.5 px-1
                                        bg-nokia-blue/15 text-nokia-cyan rounded border border-nokia-blue/20">
                          {fmt(row.Lmax, 1)}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-500 mt-2">
            Values shown in Volts (V). Lmax = maximum cable length for ΔV ≤ ΔVmax at given section.
          </p>
        </>
      )}
    </div>
  );
}
