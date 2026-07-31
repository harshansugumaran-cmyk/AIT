import React, { useState } from 'react';
import { X, RefreshCw, UserCheck, Calendar, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function IssueReturnModal({ asset, onClose, onUpdateStatus }) {
  const [action, setAction] = useState('issue');
  const [issuedTo, setIssuedTo] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');

  if (!asset) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (action === 'issue') {
      onUpdateStatus(asset.id, 'Issued', {
        issuedTo: issuedTo || 'K. Vignesh',
        rollNo: rollNo || '710122104052',
        dueDate: dueDate || '2026-08-15',
        available: Math.max(0, asset.available - 1)
      });
    } else {
      onUpdateStatus(asset.id, 'Available', {
        issuedTo: null,
        rollNo: null,
        dueDate: null,
        available: asset.available + 1
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className={`p-6 text-white flex items-center justify-between ${
          action === 'issue' ? 'bg-gradient-to-r from-orange-600 to-amber-600' : 'bg-gradient-to-r from-emerald-600 to-teal-600'
        }`}>
          <div className="flex items-center gap-3">
            <RefreshCw className="w-6 h-6" />
            <div>
              <h3 className="text-xl font-bold font-display">
                {action === 'issue' ? 'Issue Asset to Student / Faculty' : 'Return Asset to Store'}
              </h3>
              <p className="text-xs text-white/80">{asset.name} ({asset.id})</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white/80 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button
            onClick={() => setAction('issue')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider text-center transition-colors ${
              action === 'issue' ? 'bg-white text-orange-600 border-b-2 border-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Issue Out
          </button>
          <button
            onClick={() => setAction('return')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider text-center transition-colors ${
              action === 'return' ? 'bg-white text-emerald-600 border-b-2 border-emerald-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Process Return
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {action === 'issue' ? (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Recipient Name (Student / Faculty)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. K. Vignesh (Final Year AI&DS)"
                  value={issuedTo}
                  onChange={(e) => setIssuedTo(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Roll No. / Faculty ID
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 710122104052"
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Return Due Date
                  </label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2 text-xs text-emerald-800">
              <div className="font-bold text-sm flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Confirm Item Check-in
              </div>
              <p>
                Marking <strong>{asset.name}</strong> as returned. Available balance will increment from {asset.available} to {asset.available + 1}.
              </p>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Inspection Notes / Condition Assessment
            </label>
            <textarea
              rows="2"
              placeholder="e.g. Excellent condition. All cables and adapters included."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-6 py-2.5 font-bold text-sm text-white rounded-xl shadow-md ${
                action === 'issue' ? 'bg-orange-600 hover:bg-orange-700' : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {action === 'issue' ? 'Confirm Checkout Issue' : 'Confirm Return'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
