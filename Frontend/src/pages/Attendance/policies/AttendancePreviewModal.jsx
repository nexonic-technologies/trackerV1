import React, { useState } from 'react';

export default function AttendancePreviewModal({ policy, isOpen, onClose }) {
  const [employeeId, setEmployeeId] = useState('');
  const [checkInTime, setCheckInTime] = useState('09:42');
  const [checkOutTime, setCheckOutTime] = useState('18:15');
  const [dateStr, setDateStr] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [previewResult, setPreviewResult] = useState(null);

  if (!isOpen) return null;

  const handleSimulate = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const checkInDate = checkInTime ? new Date(`${dateStr}T${checkInTime}:00Z`) : null;
      const checkOutDate = checkOutTime ? new Date(`${dateStr}T${checkOutTime}:00Z`) : null;

      let totalMs = 0;
      if (checkInDate && checkOutDate) {
        totalMs = Math.max(0, checkOutDate - checkInDate);
      }

      let workHours = Math.round((totalMs / (1000 * 60 * 60)) * 100) / 100;
      const workedMins = Math.round(workHours * 60);

      // Punctuality & Grace Rules Evaluation
      const shiftStartMins = 9 * 60 + 30; // 09:30 AM
      const graceMins = policy?.shiftConfig?.graceMinutesCheckIn || 15;
      
      let lateMinutes = 0;
      if (checkInTime) {
        const [h, m] = checkInTime.split(':').map(Number);
        const checkInMins = h * 60 + m;
        if (checkInMins > (shiftStartMins + graceMins)) {
          lateMinutes = checkInMins - shiftStartMins;
        }
      }

      // Status Rules Evaluation
      const fullDayMin = policy?.attendanceRules?.fullDayMinHours || 8.0;
      const halfDayMin = policy?.attendanceRules?.halfDayMinHours || 4.0;
      const absentMin = policy?.attendanceRules?.absentMinHours || 2.0;

      let status = 'Present';
      let lopDays = 0;

      if (workHours < absentMin) {
        status = 'Absent';
        lopDays = 1.0;
      } else if (workHours < halfDayMin) {
        status = 'Half Day';
        lopDays = 0.5;
      } else if (lateMinutes > 0 && workHours >= fullDayMin) {
        status = 'Late Entry';
      } else if (checkOutDate) {
        status = 'Check-Out';
      }

      // Overtime Evaluation
      let overtimeHours = 0;
      const otEnabled = policy?.overtimeRules?.enabled;
      const otThresholdMins = policy?.overtimeRules?.overtimeThresholdMins || 480;
      if (otEnabled && workedMins > otThresholdMins) {
        overtimeHours = Math.round(((workedMins - otThresholdMins) / 60) * 100) / 100;
      }

      // Fine Evaluation
      let fineAmount = 0;
      const fineEnabled = policy?.fineAndLopRules?.enableLateFines;
      if (fineEnabled && lateMinutes > 0) {
        const fineRate = policy?.fineAndLopRules?.lateFineAmount || 5;
        if (policy?.fineAndLopRules?.lateFineType === 'PerMinute') {
          fineAmount = lateMinutes * fineRate;
        } else {
          fineAmount = fineRate;
        }
      }

      const snapshot = {
        policy: {
          name: policy?.name || 'Draft Corporate Policy',
          version: policy?.version || 1
        },
        shift: {
          name: 'Standard Morning Shift',
          startTime: '09:30',
          endTime: '18:00'
        },
        result: {
          status,
          workedMinutes: workedMins,
          lateMinutes,
          earlyExitMinutes: 0,
          payableOvertimeMinutes: Math.round(overtimeHours * 60),
          fineAmount,
          lopDays
        },
        calculatedAt: new Date()
      };

      setPreviewResult({
        status,
        workHours,
        overtimeHours,
        snapshot
      });
    } catch (err) {
      console.error('Simulation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" data-module="hr">
      <div className="tracker-card shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-hairline flex items-center justify-between bg-surface-1/60">
          <div>
            <h3 className="text-lg font-bold text-ink">Attendance Rule Simulation Sandbox</h3>
            <p className="text-xs text-ink-subtle mt-0.5">Simulate rule calculations without saving to database</p>
          </div>
          <button 
            onClick={onClose}
            className="text-ink-subtle hover:text-ink text-xl font-bold p-1 rounded-md transition-colors cursor-pointer"
          >
            &times;
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <form onSubmit={handleSimulate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Target Date</label>
              <input
                type="date"
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
                className="lmx-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Check-In Time</label>
              <input
                type="time"
                value={checkInTime}
                onChange={(e) => setCheckInTime(e.target.value)}
                className="lmx-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Check-Out Time</label>
              <input
                type="time"
                value={checkOutTime}
                onChange={(e) => setCheckOutTime(e.target.value)}
                className="lmx-input"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="tracker-btn-brand w-full flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {loading ? 'Evaluating...' : '⚡ Run Simulation (Dry-Run)'}
              </button>
            </div>
          </form>

          {/* Results Output */}
          {previewResult && (
            <div className="border border-hairline rounded-xl bg-surface-1/40 p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-hairline-soft pb-3">
                <span className="text-xs font-semibold uppercase text-ink-subtle tracking-wider">Simulation Output</span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                  previewResult.status === 'Present' || previewResult.status === 'Check-Out' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' :
                  previewResult.status === 'Late Entry' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' :
                  'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                  {previewResult.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
                <div className="bg-surface p-3 rounded-lg border border-hairline-soft">
                  <div className="text-xs text-ink-subtle">Work Duration</div>
                  <div className="text-base font-bold text-ink">{previewResult.workHours || 0} hrs</div>
                </div>
                <div className="bg-surface p-3 rounded-lg border border-hairline-soft">
                  <div className="text-xs text-ink-subtle">Overtime</div>
                  <div className="text-base font-bold text-[var(--module-accent)]">{previewResult.overtimeHours || 0} hrs</div>
                </div>
                <div className="bg-surface p-3 rounded-lg border border-hairline-soft">
                  <div className="text-xs text-ink-subtle">Late Minutes</div>
                  <div className="text-base font-bold text-amber-600 dark:text-amber-400">{previewResult.snapshot?.result?.lateMinutes || 0} mins</div>
                </div>
                <div className="bg-surface p-3 rounded-lg border border-hairline-soft">
                  <div className="text-xs text-ink-subtle">Fine Amount</div>
                  <div className="text-base font-bold text-rose-600 dark:text-rose-400">₹ {previewResult.snapshot?.result?.fineAmount || 0}</div>
                </div>
              </div>

              {/* Frozen Snapshot JSON Preview */}
              <div>
                <span className="text-xs font-semibold text-ink-muted block mb-1 uppercase tracking-wider">Generated Snapshot:</span>
                <pre className="p-3 bg-surface border border-hairline-soft rounded-lg text-xs font-mono text-ink-muted overflow-x-auto">
                  {JSON.stringify(previewResult.snapshot, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-hairline bg-surface-1/60 flex justify-end">
          <button
            onClick={onClose}
            className="tracker-btn-secondary cursor-pointer"
          >
            Close Sandbox
          </button>
        </div>
      </div>
    </div>
  );
}
