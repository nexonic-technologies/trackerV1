import React, { useState } from 'react';

export default function AttendancePolicyEditor({ initialData, onSave, onCancel, onTestDryRun }) {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    description: '',
    status: 'Active',
    assignmentType: 'Company',
    assignmentIds: [],
    shiftConfig: {
      defaultShiftId: '',
      allowFlexibleTiming: false,
      graceMinutesCheckIn: 15,
      graceMinutesCheckOut: 15
    },
    attendanceRules: {
      fullDayMinHours: 8.0,
      halfDayMinHours: 4.0,
      absentMinHours: 2.0,
      lateMarkCutoffMins: 15,
      earlyExitCutoffMins: 15,
      lateMarksForHalfDay: 3,
      missingPunchAction: 'RegularizationRequired'
    },
    overtimeRules: {
      enabled: false,
      overtimeThresholdMins: 480,
      minOvertimeMins: 60,
      maxOvertimeMinsPerDay: 240,
      roundToNearestMins: 15,
      weekdayMultiplier: 1.25,
      weekendMultiplier: 1.5,
      holidayMultiplier: 2.0
    },
    fineAndLopRules: {
      enableLateFines: false,
      lateFineType: 'Fixed',
      lateFineAmount: 0,
      sandwichRuleEnabled: false
    },
    permissionRules: {
      enabled: true,
      monthlyMaxHours: 2.0
    }
  });

  const [activeTab, setActiveTab] = useState('basic');

  const handleChange = (section, field, value) => {
    if (!section) {
      setFormData(prev => ({ ...prev, [field]: value }));
    } else {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="tracker-card shadow-lg overflow-hidden" data-module="hr">
      {/* Policy Editor Navigation Tabs */}
      <div className="flex border-b border-hairline bg-surface-1/50 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('basic')}
          className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'basic' 
              ? 'border-[var(--module-accent)] text-[var(--module-accent)] bg-surface' 
              : 'border-transparent text-ink-subtle hover:text-ink hover:bg-surface-1/30'
          }`}
        >
          Basic & Scope
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('shift')}
          className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'shift' 
              ? 'border-[var(--module-accent)] text-[var(--module-accent)] bg-surface' 
              : 'border-transparent text-ink-subtle hover:text-ink hover:bg-surface-1/30'
          }`}
        >
          Shift & Grace
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('attendance')}
          className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'attendance' 
              ? 'border-[var(--module-accent)] text-[var(--module-accent)] bg-surface' 
              : 'border-transparent text-ink-subtle hover:text-ink hover:bg-surface-1/30'
          }`}
        >
          Status & Hours
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('overtime')}
          className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'overtime' 
              ? 'border-[var(--module-accent)] text-[var(--module-accent)] bg-surface' 
              : 'border-transparent text-ink-subtle hover:text-ink hover:bg-surface-1/30'
          }`}
        >
          Overtime & Fines
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Tab 1: Basic & Scope */}
        {activeTab === 'basic' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Policy Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleChange(null, 'name', e.target.value)}
                  placeholder="e.g. Corporate Standard Policy 2026"
                  className="lmx-input"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => handleChange(null, 'status', e.target.value)}
                  className="lmx-input"
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Description</label>
              <textarea
                rows={2}
                value={formData.description}
                onChange={(e) => handleChange(null, 'description', e.target.value)}
                placeholder="Optional notes or details regarding policy applicability"
                className="lmx-input"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Assignment Scope</label>
                <select
                  value={formData.assignmentType}
                  onChange={(e) => handleChange(null, 'assignmentType', e.target.value)}
                  className="lmx-input"
                >
                  <option value="Company">Company-Wide Default</option>
                  <option value="Branch">Specific Branch</option>
                  <option value="Department">Department Specific</option>
                  <option value="Role">Role Specific</option>
                  <option value="Employee">Employee Specific</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Shift & Grace */}
        {activeTab === 'shift' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Grace Check-In (Minutes)</label>
                <input
                  type="number"
                  min="0"
                  value={formData.shiftConfig.graceMinutesCheckIn}
                  onChange={(e) => handleChange('shiftConfig', 'graceMinutesCheckIn', Number(e.target.value))}
                  className="lmx-input"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Grace Check-Out (Minutes)</label>
                <input
                  type="number"
                  min="0"
                  value={formData.shiftConfig.graceMinutesCheckOut}
                  onChange={(e) => handleChange('shiftConfig', 'graceMinutesCheckOut', Number(e.target.value))}
                  className="lmx-input"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="flexiTiming"
                checked={formData.shiftConfig.allowFlexibleTiming}
                onChange={(e) => handleChange('shiftConfig', 'allowFlexibleTiming', e.target.checked)}
                className="rounded border-hairline text-brand focus:ring-brand accent-[var(--module-accent)] cursor-pointer"
              />
              <label htmlFor="flexiTiming" className="text-sm font-medium text-ink cursor-pointer">
                Allow Flexible Shift Timing (No fixed check-in time cutoff)
              </label>
            </div>
          </div>
        )}

        {/* Tab 3: Status & Hours */}
        {activeTab === 'attendance' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Full Day Min Hours</label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.attendanceRules.fullDayMinHours}
                  onChange={(e) => handleChange('attendanceRules', 'fullDayMinHours', Number(e.target.value))}
                  className="lmx-input"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Half Day Min Hours</label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.attendanceRules.halfDayMinHours}
                  onChange={(e) => handleChange('attendanceRules', 'halfDayMinHours', Number(e.target.value))}
                  className="lmx-input"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Absent Min Hours</label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.attendanceRules.absentMinHours}
                  onChange={(e) => handleChange('attendanceRules', 'absentMinHours', Number(e.target.value))}
                  className="lmx-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Late Entry Cut-off (Mins)</label>
                <input
                  type="number"
                  value={formData.attendanceRules.lateMarkCutoffMins}
                  onChange={(e) => handleChange('attendanceRules', 'lateMarkCutoffMins', Number(e.target.value))}
                  className="lmx-input"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Late Marks for Half Day LOP</label>
                <input
                  type="number"
                  value={formData.attendanceRules.lateMarksForHalfDay}
                  onChange={(e) => handleChange('attendanceRules', 'lateMarksForHalfDay', Number(e.target.value))}
                  className="lmx-input"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Overtime & Fines */}
        {activeTab === 'overtime' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="enableOT"
                checked={formData.overtimeRules.enabled}
                onChange={(e) => handleChange('overtimeRules', 'enabled', e.target.checked)}
                className="rounded border-hairline accent-[var(--module-accent)] cursor-pointer"
              />
              <label htmlFor="enableOT" className="text-sm font-semibold text-ink cursor-pointer">
                Enable Overtime Calculation
              </label>
            </div>

            {formData.overtimeRules.enabled && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-hairline-soft">
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Min Overtime Window (Mins)</label>
                  <input
                    type="number"
                    value={formData.overtimeRules.minOvertimeMins}
                    onChange={(e) => handleChange('overtimeRules', 'minOvertimeMins', Number(e.target.value))}
                    className="lmx-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Weekday Multiplier</label>
                  <input
                    type="number"
                    step="0.05"
                    value={formData.overtimeRules.weekdayMultiplier}
                    onChange={(e) => handleChange('overtimeRules', 'weekdayMultiplier', Number(e.target.value))}
                    className="lmx-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Weekend Multiplier</label>
                  <input
                    type="number"
                    step="0.05"
                    value={formData.overtimeRules.weekendMultiplier}
                    onChange={(e) => handleChange('overtimeRules', 'weekendMultiplier', Number(e.target.value))}
                    className="lmx-input"
                  />
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-hairline-soft">
              <div className="flex items-center gap-2 mb-3">
                <input
                  type="checkbox"
                  id="enableFines"
                  checked={formData.fineAndLopRules.enableLateFines}
                  onChange={(e) => handleChange('fineAndLopRules', 'enableLateFines', e.target.checked)}
                  className="rounded border-hairline accent-[var(--module-accent)] cursor-pointer"
                />
                <label htmlFor="enableFines" className="text-sm font-semibold text-ink cursor-pointer">
                  Enable Late Entry Fine Deductions
                </label>
              </div>

              {formData.fineAndLopRules.enableLateFines && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Fine Calculation Type</label>
                    <select
                      value={formData.fineAndLopRules.lateFineType}
                      onChange={(e) => handleChange('fineAndLopRules', 'lateFineType', e.target.value)}
                      className="lmx-input"
                    >
                      <option value="Fixed">Fixed Amount per Late Entry</option>
                      <option value="PerMinute">Per Minute Lateness Rate</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1.5 uppercase tracking-wider">Fine Amount (₹)</label>
                    <input
                      type="number"
                      value={formData.fineAndLopRules.lateFineAmount}
                      onChange={(e) => handleChange('fineAndLopRules', 'lateFineAmount', Number(e.target.value))}
                      className="lmx-input"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="pt-4 border-t border-hairline flex items-center justify-between">
          <button
            type="button"
            onClick={() => onTestDryRun && onTestDryRun(formData)}
            className="tracker-btn-secondary flex items-center gap-2 cursor-pointer"
          >
            <span>⚡</span> Test Preview Sandbox
          </button>
          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="tracker-btn-ghost cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="tracker-btn-brand cursor-pointer shadow-md"
            >
              Save Policy
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
