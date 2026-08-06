import mongoose from 'mongoose';

/**
 * Attendance Business Handler: resolvePolicy
 * Resolves the effective AttendancePolicy and Shift for the employee on the target date.
 */
export default async function resolvePolicy(state) {
  // If policy & shift are already provided in context state, return immediately
  if (state.policy && state.shift) {
    return state;
  }

  const { employeeId, date } = state;
  const targetDate = date ? new Date(date) : new Date();

  let resolvedPolicy = state.policy || null;
  let resolvedShift = state.shift || null;

  // Only query MongoDB if Mongoose is connected
  const isDbConnected = mongoose.connection && mongoose.connection.readyState === 1;

  if (isDbConnected) {
    if (employeeId && !resolvedPolicy) {
      // 1. Check Employee document for active date-ranged policyAssignments
      const emp = await Employee.findById(employeeId)
        .populate({ path: 'professionalInfo.policyAssignments.policy' })
        .populate({ path: 'professionalInfo.policyAssignments.shift' })
        .populate({ path: 'professionalInfo.department', populate: { path: 'attendancePolicy' } })
        .lean();

      if (emp) {
        const assignments = emp.professionalInfo?.policyAssignments || [];
        const matchedAssignment = assignments.find(a => {
          const start = new Date(a.startDate);
          const end = a.endDate ? new Date(a.endDate) : null;
          return start <= targetDate && (!end || end >= targetDate);
        });

        if (matchedAssignment) {
          resolvedPolicy = matchedAssignment.policy;
          resolvedShift = matchedAssignment.shift;
        } else if (emp.professionalInfo?.department?.attendancePolicy) {
          resolvedPolicy = emp.professionalInfo.department.attendancePolicy;
        }
      }
    }

    if (!resolvedPolicy) {
      resolvedPolicy = await AttendancePolicy.findOne({ status: 'Active' })
        .sort({ createdAt: -1 })
        .lean();
    }

    if (!resolvedShift && resolvedPolicy?.shiftConfig?.defaultShiftId) {
      resolvedShift = await Shift.findById(resolvedPolicy.shiftConfig.defaultShiftId).lean();
    }

    if (!resolvedShift) {
      resolvedShift = await Shift.findOne({ isActive: true }).lean();
    }
  }

  // Default hardcoded fallback shift object if none exists in DB
  if (!resolvedShift) {
    resolvedShift = {
      name: 'Default Shift',
      startTime: '09:30',
      endTime: '18:00',
      breakDuration: 60,
      workingHours: 8.0,
      weeklyOff: ['Sunday'],
      alternateWeeklyOff: 'None'
    };
  }

  return {
    ...state,
    policy: resolvedPolicy,
    shift: resolvedShift
  };
}
