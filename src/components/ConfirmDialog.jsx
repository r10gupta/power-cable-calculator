import { AlertTriangle, X, Trash2 } from 'lucide-react';

export default function ConfirmDialog({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ backdropFilter: 'blur(8px)', background: 'rgba(0,0,0,0.6)' }}>
      <div className="glass-card max-w-sm w-full p-6 animate-fade-in"
           style={{ boxShadow: '0 0 0 1px rgba(239,68,68,0.3), 0 24px 64px rgba(0,0,0,0.6)' }}>
        {/* Icon */}
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl
                        bg-red-500/15 border border-red-500/30 mx-auto mb-5">
          <AlertTriangle size={26} className="text-red-400" />
        </div>

        {/* Title */}
        <h2 className="text-lg font-bold text-white text-center mb-2">
          Exit Calculation?
        </h2>
        <p className="text-sm text-slate-400 text-center mb-6 leading-relaxed">
          The current calculation will be deleted and all results will be lost.
          <br />
          <span className="text-slate-300 font-medium">Do you want to continue?</span>
        </p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="nokia-btn-ghost flex-1"
            id="btn-cancel-exit"
          >
            <X size={15} />
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5
                       rounded-xl font-semibold text-sm bg-red-600 text-white
                       transition-all duration-200 hover:bg-red-500 active:scale-[0.97]"
            id="btn-confirm-exit"
          >
            <Trash2 size={15} />
            Delete &amp; Exit
          </button>
        </div>
      </div>
    </div>
  );
}
