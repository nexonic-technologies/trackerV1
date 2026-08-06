// models/AttendancePolicy.js
import { Schema, model } from 'mongoose';

const AttendancePolicySchema = new Schema({
  name: { type: String, trim: true, required: true },
  description: { type: String },
  version: { type: Number, default: 1 },
  status: { type: String, enum: ['Draft', 'Active', 'Archived'], default: 'Active', index: true },

  // Simple Scope Mapping
  assignmentType: { 
    type: String, 
    enum: ['Company', 'Branch', 'Department', 'Role', 'Designation', 'Employee'], 
    default: 'Company' 
  },
  assignmentIds: [{ type: Schema.Types.ObjectId, index: true }],

  // Flat Configuration Blocks
  shiftConfig: {
    defaultShiftId: { type: Schema.Types.ObjectId, ref: 'shifts' },
    allowFlexibleTiming: { type: Boolean, default: false },
    graceMinutesCheckIn: { type: Number, default: 15 },
    graceMinutesCheckOut: { type: Number, default: 15 }
  },

  attendanceRules: {
    fullDayMinHours: { type: Number, default: 8.0 },
    halfDayMinHours: { type: Number, default: 4.0 },
    absentMinHours: { type: Number, default: 2.0 },
    lateMarkCutoffMins: { type: Number, default: 15 },
    earlyExitCutoffMins: { type: Number, default: 15 },
    lateMarksForHalfDay: { type: Number, default: 3 },
    missingPunchAction: { 
      type: String, 
      enum: ['AutoAbsent', 'AutoHalfDay', 'RegularizationRequired'], 
      default: 'RegularizationRequired' 
    }
  },

  overtimeRules: {
    enabled: { type: Boolean, default: false },
    overtimeThresholdMins: { type: Number, default: 480 }, // 8 hours
    minOvertimeMins: { type: Number, default: 60 },
    maxOvertimeMinsPerDay: { type: Number, default: 240 },
    roundToNearestMins: { type: Number, default: 15 },
    weekdayMultiplier: { type: Number, default: 1.25 },
    weekendMultiplier: { type: Number, default: 1.5 },
    holidayMultiplier: { type: Number, default: 2.0 }
  },

  fineAndLopRules: {
    enableLateFines: { type: Boolean, default: false },
    lateFineType: { type: String, enum: ['Fixed', 'PerMinute'], default: 'Fixed' },
    lateFineAmount: { type: Number, default: 0 },
    sandwichRuleEnabled: { type: Boolean, default: false }
  },

  permissionRules: {
    enabled: { type: Boolean, default: true },
    monthlyMaxHours: { type: Number, default: 2.0 }
  },

  // Legacy field compatibility fallbacks
  fullDayHours: { type: Number, default: 8 },
  halfDayHours: { type: Number, default: 4 },
  minimumPunchHours: { type: Number, default: 2 },
  graceMinutes: { type: Number, default: 15 },
  isActive: { type: Boolean, default: true, index: true },

  createdBy: { type: Schema.Types.ObjectId, ref: 'employees' },
  updatedBy: { type: Schema.Types.ObjectId, ref: 'employees' }
}, { timestamps: true });

AttendancePolicySchema.index({ assignmentType: 1, assignmentIds: 1, status: 1 });

export default model('attendancepolicies', AttendancePolicySchema);
