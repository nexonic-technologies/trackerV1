import { useState, useRef, useEffect } from "react"
import {
  MODULES, ROLES,
  hrStats, employees, attendance7d, depts,
  projectStats, projects, sprintData,
  ticketStats, tickets, ticketsByChannel, agentPerf,
  accountStats, monthlyPnL, invoices, expenseBreakdown,
  assetStats, assets_categories, recentAssets,
  crmStats, pipeline_crm, topAccounts, crmMonthly,
  execAlerts,
} from "./data"

// ── Tiny SVG icon ──────────────────────────────────────────────────────────
function Ico({ d, size = 16, sw = 1.7 }: { d: string; size?: number; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

const I = {
  search: "M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  cal: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",
  down: "M6 9l6 6 6-6",
  up: "M18 15l-6-6-6 6",
  tUp: "M23 6l-9.5 9.5-5-5L1 18",
  tDown: "M23 18l-9.5-9.5-5 5L1 6",
  dot3: "M12 13a1 1 0 100-2 1 1 0 000 2zM19 13a1 1 0 100-2 1 1 0 000 2zM5 13a1 1 0 100-2 1 1 0 000 2z",
  check: "M20 6L9 17l-5-5",
  warn: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
  info: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 8h.01M11 12h1v4h1",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3",
  plus: "M12 5v14M5 12h14",
  export: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
  users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8z",
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  chart: "M18 20V10M12 20V4M6 20v-6",
  clock: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 6v6l4 2",
  tag: "M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7h.01",
  phone: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 0117.53 2a2 2 0 012 2.18v3a2 2 0 01-1.45 1.94l-1.58.37a16 16 0 006.85 6.85l.37-1.58A2 2 0 0122 16.92z",
}

// ── Helpers ────────────────────────────────────────────────────────────────
const fmtM = (v: number) => `$${v.toFixed(2)}M`
const modColor = (id: string) => MODULES.find(m => m.id === id)?.color ?? "#94a3b8"

function Delta({ pos, val, suffix = "" }: { pos: boolean; val: string; suffix?: string }) {
  return (
    <span style={{ color: pos ? "#34d399" : "#f87171", fontSize: 11, display: "flex", alignItems: "center", gap: 3, fontWeight: 500 }}>
      <Ico d={pos ? I.tUp : I.tDown} size={11} />
      {val}{suffix}
    </span>
  )
}

function Av({ initials, color, size = 30 }: { initials: string; color: string; size?: number }) {
  return (
    <div className="av" style={{ width: size, height: size, background: color, color: "#fff", fontSize: size * 0.38 }}>
      {initials}
    </div>
  )
}

function Prog({ pct, color, height = 4 }: { pct: number; color: string; height?: number }) {
  return (
    <div className="prog-track" style={{ height }}>
      <div className="prog-fill" style={{ width: `${pct}%`, background: color }} />
    </div>
  )
}

function CardHead({ title, sub, accent, action }: { title: string; sub?: string; accent?: string; action?: React.ReactNode }) {
  return (
    <div className="card-header">
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {accent && <div style={{ width: 3, height: 16, background: accent, borderRadius: 2 }} />}
        <div>
          <p className="font-display" style={{ fontWeight: 600, fontSize: 13.5, color: "var(--text)" }}>{title}</p>
          {sub && <p className="font-mono" style={{ fontSize: 10, color: "var(--text3)", marginTop: 1 }}>{sub}</p>}
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

function KpiCard({ label, value, delta, pos, sub, accent, spark }: {
  label: string; value: string; delta?: string; pos?: boolean; sub?: string; accent: string; spark?: number[]
}) {
  const max = spark ? Math.max(...spark) : 1
  return (
    <div className="kpi-card">
      <div className="kpi-accent-bar" style={{ background: accent }} />
      <p className="font-mono" style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10, marginTop: 4 }}>{label}</p>
      <p className="font-display" style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", lineHeight: 1, marginBottom: 6 }}>{value}</p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {delta && <Delta pos={pos ?? true} val={delta} />}
          {sub && <span style={{ fontSize: 11, color: "var(--text3)" }}>{sub}</span>}
        </div>
        {spark && (
          <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 24 }}>
            {spark.map((v, i) => (
              <div key={i} style={{ width: 4, height: `${(v / max) * 100}%`, background: i === spark.length - 1 ? accent : "var(--surface2)", borderRadius: "1px 1px 0 0", minHeight: 2 }} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── HRMS Dashboard ─────────────────────────────────────────────────────────
function HrmsDash() {
  const acc = "#10b981"
  const maxAtt = 250
  return (
    <>
      <div className="grid-4">
        <KpiCard label="Total Headcount" value={hrStats.headcount.toString()} delta="+12 MoM" pos accent={acc} spark={[210, 218, 225, 231, 238, 248]} />
        <KpiCard label="Attendance Rate" value={`${hrStats.attendance}%`} delta="+0.8%" pos accent={acc} spark={[88, 90, 89, 92, 91, 91]} />
        <KpiCard label="Monthly Payroll" value={fmtM(hrStats.payroll)} delta="+2.4%" pos accent={acc} spark={[2.1, 2.2, 2.3, 2.35, 2.4, 2.47]} />
        <KpiCard label="Open Positions" value={hrStats.openRoles.toString()} delta="+3 new" pos accent={acc} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 12 }}>
        {/* Attendance chart */}
        <div className="card">
          <CardHead title="Weekly Attendance" sub="Jul 28 – Aug 3, 2026" accent={acc} />
          <div className="card-body">
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 96, marginBottom: 10 }}>
              {attendance7d.map(d => (
                <div key={d.d} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%" }}>
                  <div style={{ flex: 1, width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 1 }}>
                    <div style={{ width: "100%", height: `${(d.l / maxAtt) * 100}%`, background: "#fbbf24", borderRadius: 2, minHeight: d.l > 0 ? 3 : 0 }} />
                    <div style={{ width: "100%", height: `${(d.a / maxAtt) * 100}%`, background: "#1e293b", borderRadius: 2 }} />
                    <div style={{ width: "100%", height: `${(d.p / maxAtt) * 100}%`, background: acc, borderRadius: 2 }} />
                  </div>
                  <span className="font-mono" style={{ fontSize: 10, color: "var(--text3)" }}>{d.d}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              {[["Present", acc], ["Absent", "#1e293b"], ["Late", "#fbbf24"]].map(([l, c]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: c, border: l === "Absent" ? "1px solid var(--border2)" : "none" }} />
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dept breakdown */}
        <div className="card">
          <CardHead title="By Department" accent={acc} />
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {depts.map(d => (
              <div key={d.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: "var(--text2)", display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: d.color, display: "inline-block" }} />
                    {d.name}
                  </span>
                  <span className="font-mono" style={{ fontSize: 11, color: d.color }}>{d.count}</span>
                </div>
                <Prog pct={(d.count / 72) * 100} color={d.color} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Employee table */}
      <div className="card">
        <CardHead title="Employees" sub={`${hrStats.headcount} total`} accent={acc}
          action={<div style={{ display: "flex", gap: 6 }}>
            <button style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 6, padding: "4px 10px", fontSize: 11.5, color: "var(--text2)", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}><Ico d={I.filter} size={12} />Filter</button>
            <button style={{ background: acc, border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11.5, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}><Ico d={I.plus} size={12} />Add</button>
          </div>} />
        <table className="data-table">
          <thead><tr>
            <th>Employee</th><th>Department</th><th>Status</th><th>Salary</th><th>Joined</th>
          </tr></thead>
          <tbody>
            {employees.map(e => (
              <tr key={e.id}>
                <td><div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Av initials={e.av} color={e.color} />
                  <div>
                    <p style={{ fontWeight: 500, color: "var(--text)", fontSize: 13 }}>{e.name}</p>
                    <p className="font-mono" style={{ fontSize: 10, color: "var(--text3)" }}>{e.id} · {e.role}</p>
                  </div>
                </div></td>
                <td>{e.dept}</td>
                <td><span className={`badge ${e.status === "Active" ? "badge-green" : e.status === "On Leave" ? "badge-amber" : "badge-blue"}`}>{e.status}</span></td>
                <td><span className="font-mono" style={{ fontSize: 12 }}>{e.salary}</span></td>
                <td><span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{e.joined}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── Projects Dashboard ─────────────────────────────────────────────────────
function ProjectsDash() {
  const acc = "#3b82f6"
  const maxSprint = 50
  const statusColor: Record<string, string> = { "On Track": "#34d399", "At Risk": "#fbbf24", "Delayed": "#f87171" }
  const prioColor: Record<string, string> = { Critical: "#f87171", High: "#fbbf24", Medium: "#60a5fa", Low: "#94a3b8" }
  return (
    <>
      <div className="grid-4">
        <KpiCard label="Active Projects" value={projectStats.active.toString()} delta="+2 MoM" pos accent={acc} spark={[12, 14, 15, 16, 17, 18]} />
        <KpiCard label="On Track" value={`${projectStats.onTrack}/${projectStats.active}`} delta="72%" pos={true} sub="health" accent={acc} />
        <KpiCard label="Tasks Open" value={projectStats.tasksOpen.toString()} delta="+12 today" pos={false} accent={acc} spark={[310, 295, 282, 291, 287, 284]} />
        <KpiCard label="Sprint Velocity" value={`${projectStats.velocity} pts`} delta="+4 pts" pos accent={acc} spark={[82, 85, 88, 90, 88, 92]} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 12 }}>
        {/* Sprint chart */}
        <div className="card">
          <CardHead title="Sprint Burndown" sub="Last 6 sprints" accent={acc} />
          <div className="card-body">
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 88, marginBottom: 10 }}>
              {sprintData.map((s, i) => (
                <div key={s.sprint} style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 2, height: "100%" }}>
                  <div style={{ flex: 1, height: `${(s.planned / maxSprint) * 100}%`, background: "var(--surface2)", borderRadius: "2px 2px 0 0", border: "1px solid var(--border)" }} />
                  <div style={{ flex: 1, height: `${(s.done / maxSprint) * 100}%`, background: i === sprintData.length - 1 ? acc : `${acc}80`, borderRadius: "2px 2px 0 0" }} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
              {sprintData.map(s => <span key={s.sprint} className="font-mono" style={{ fontSize: 9, color: "var(--text3)", flex: 1, textAlign: "center" }}>{s.sprint}</span>)}
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 10 }}>
              {[["Planned", "var(--surface2)", true], ["Completed", acc, false]].map(([l, c, b]) => (
                <div key={l as string} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: c as string, border: b ? "1px solid var(--border2)" : "none" }} />
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status summary */}
        <div className="card">
          <CardHead title="Project Health" accent={acc} />
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "On Track", val: projectStats.onTrack, color: "#34d399", bg: "rgba(52,211,153,.1)" },
              { label: "At Risk", val: projectStats.atRisk, color: "#fbbf24", bg: "rgba(251,191,36,.1)" },
              { label: "Delayed", val: projectStats.delayed, color: "#f87171", bg: "rgba(248,113,113,.1)" },
              { label: "Completed", val: projectStats.completed, color: "#60a5fa", bg: "rgba(96,165,250,.1)" },
            ].map(s => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px", background: s.bg, borderRadius: 7, border: `1px solid ${s.color}20` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
                  <span style={{ fontSize: 12.5, color: "var(--text2)" }}>{s.label}</span>
                </div>
                <span className="font-display" style={{ fontWeight: 700, fontSize: 18, color: s.color }}>{s.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects table */}
      <div className="card">
        <CardHead title="Active Projects" sub={`${projectStats.active} projects · ${projectStats.tasksOpen} open tasks`} accent={acc}
          action={<button style={{ background: acc, border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11.5, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}><Ico d={I.plus} size={12} />New Project</button>} />
        <table className="data-table">
          <thead><tr><th>Project</th><th>Lead</th><th>Priority</th><th>Status</th><th>Progress</th><th>Due</th></tr></thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.name}>
                <td>
                  <div style={{ fontWeight: 500, color: "var(--text)", fontSize: 13 }}>{p.name}</div>
                  <div className="font-mono" style={{ fontSize: 10, color: "var(--text3)", marginTop: 1 }}>{p.mod}</div>
                </td>
                <td style={{ color: "var(--text2)", fontSize: 12.5 }}>{p.lead}</td>
                <td><span className="badge" style={{ background: `${prioColor[p.priority]}20`, color: prioColor[p.priority] }}>{p.priority}</span></td>
                <td><span className="badge" style={{ background: `${statusColor[p.status]}20`, color: statusColor[p.status] }}>{p.status}</span></td>
                <td style={{ width: 140 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1 }}><Prog pct={p.progress} color={statusColor[p.status]} /></div>
                    <span className="font-mono" style={{ fontSize: 10, color: "var(--text3)", width: 28 }}>{p.progress}%</span>
                  </div>
                </td>
                <td><span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{p.due}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── Help Desk Dashboard ────────────────────────────────────────────────────
function HelpdeskDash() {
  const acc = "#f97316"
  const slaColor: Record<string, string> = { "Breached": "#f87171", "At Risk": "#fbbf24", "Healthy": "#34d399" }
  const prioBadge: Record<string, string> = { Critical: "badge-red", High: "badge-orange", Medium: "badge-blue", Low: "badge-gray" }
  const statusBadge: Record<string, string> = { "Open": "badge-orange", "In Progress": "badge-blue", "Resolved": "badge-green" }
  const maxCh = Math.max(...ticketsByChannel.map(t => t.count))
  return (
    <>
      <div className="grid-4">
        <KpiCard label="Open Tickets" value={ticketStats.open.toString()} delta="+14 today" pos={false} accent={acc} spark={[120, 135, 128, 141, 138, 142]} />
        <KpiCard label="SLA Compliance" value={`${ticketStats.sla}%`} delta="+1.2%" pos accent={acc} spark={[91, 93, 92, 94, 94, 94]} />
        <KpiCard label="Avg Response" value={ticketStats.avgResp} delta="−8m" pos accent={acc} />
        <KpiCard label="CSAT Score" value={`${ticketStats.csat}/5`} delta="+0.2" pos accent={acc} spark={[4.2, 4.3, 4.4, 4.5, 4.5, 4.6]} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 220px 220px", gap: 12 }}>
        {/* Agent performance */}
        <div className="card">
          <CardHead title="Agent Performance" sub="This month" accent={acc} />
          <table className="data-table">
            <thead><tr><th>Agent</th><th>Resolved</th><th>CSAT</th><th>Avg Handle</th></tr></thead>
            <tbody>
              {agentPerf.map(a => (
                <tr key={a.name}>
                  <td><div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Av initials={a.name.split(" ").map(n => n[0]).join("")} color={acc} size={28} />
                    <span style={{ color: "var(--text)", fontWeight: 500 }}>{a.name}</span>
                  </div></td>
                  <td><span className="font-mono" style={{ color: acc }}>{a.resolved}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <Prog pct={(a.csat / 5) * 100} color={acc} height={3} />
                      <span className="font-mono" style={{ fontSize: 11, width: 28 }}>{a.csat}</span>
                    </div>
                  </td>
                  <td><span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{a.avg}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Channel breakdown */}
        <div className="card">
          <CardHead title="By Channel" accent={acc} />
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {ticketsByChannel.map(t => (
              <div key={t.ch}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: "var(--text2)" }}>{t.ch}</span>
                  <span className="font-mono" style={{ fontSize: 11, color: t.color }}>{t.count}</span>
                </div>
                <Prog pct={(t.count / maxCh) * 100} color={t.color} />
              </div>
            ))}
            <div style={{ marginTop: 4, padding: "10px 0", borderTop: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 11.5, color: "var(--text2)" }}>Total this week</span>
                <span className="font-mono" style={{ fontSize: 12, color: acc }}>142</span>
              </div>
            </div>
          </div>
        </div>

        {/* SLA / escalations */}
        <div className="card">
          <CardHead title="SLA Status" accent={acc} />
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Healthy", count: 128, color: "#34d399" },
              { label: "At Risk", count: 7, color: "#fbbf24" },
              { label: "Breached", count: 7, color: "#f87171" },
            ].map(s => (
              <div key={s.label} style={{ padding: "10px 12px", background: `${s.color}10`, borderRadius: 8, border: `1px solid ${s.color}20`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12.5, color: "var(--text2)" }}>{s.label}</span>
                <span className="font-display" style={{ fontWeight: 700, fontSize: 20, color: s.color }}>{s.count}</span>
              </div>
            ))}
            <div style={{ padding: "8px 0 0", borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: 11, color: "var(--text3)", marginBottom: 4 }}>SLA Compliance</p>
              <Prog pct={ticketStats.sla} color={acc} height={6} />
              <p className="font-mono" style={{ fontSize: 10, color: acc, marginTop: 4 }}>{ticketStats.sla}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets table */}
      <div className="card">
        <CardHead title="Recent Tickets" sub={`${ticketStats.open} open · ${ticketStats.escalated} escalated`} accent={acc}
          action={<button style={{ background: acc, border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11.5, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}><Ico d={I.plus} size={12} />New Ticket</button>} />
        <table className="data-table">
          <thead><tr><th>ID</th><th>Subject</th><th>Priority</th><th>Status</th><th>Agent</th><th>Created</th><th>SLA</th></tr></thead>
          <tbody>
            {tickets.map(t => (
              <tr key={t.id}>
                <td><span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{t.id}</span></td>
                <td style={{ color: "var(--text)", fontWeight: 500, maxWidth: 220 }}>{t.subject}</td>
                <td><span className={`badge ${prioBadge[t.priority]}`}>{t.priority}</span></td>
                <td><span className={`badge ${statusBadge[t.status]}`}>{t.status}</span></td>
                <td style={{ color: t.agent === "Unassigned" ? "var(--text3)" : "var(--text2)", fontStyle: t.agent === "Unassigned" ? "italic" : "normal" }}>{t.agent}</td>
                <td><span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{t.created}</span></td>
                <td><span style={{ color: slaColor[t.sla], fontSize: 12, fontWeight: 500 }}>{t.sla}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── Accounts Dashboard ─────────────────────────────────────────────────────
function AccountsDash() {
  const acc = "#8b5cf6"
  const maxPnL = 5.5
  const invBadge: Record<string, string> = { Paid: "badge-green", Overdue: "badge-red", Pending: "badge-amber" }
  return (
    <>
      <div className="grid-4">
        <KpiCard label="Revenue (Jul)" value={fmtM(accountStats.revenue)} delta="+4.8%" pos accent={acc} spark={[3.9, 4.1, 4.3, 4.5, 4.6, 4.82]} />
        <KpiCard label="Expenses (Jul)" value={fmtM(accountStats.expenses)} delta="+1.3%" pos={false} accent={acc} spark={[2.7, 2.8, 2.9, 3.0, 3.1, 3.14]} />
        <KpiCard label="Net Profit" value={fmtM(accountStats.profit)} delta="+8.2%" pos accent={acc} spark={[1.2, 1.3, 1.4, 1.5, 1.5, 1.68]} />
        <KpiCard label="Outstanding AR" value={`$${accountStats.outstanding}K`} delta="3 invoices" pos={false} accent={acc} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 220px", gap: 12 }}>
        {/* P&L chart */}
        <div className="card">
          <CardHead title="Revenue vs Expenses" sub="Feb – Jul 2026" accent={acc} />
          <div className="card-body">
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 96, marginBottom: 10 }}>
              {monthlyPnL.map((d, i) => (
                <div key={d.m} style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 2, height: "100%" }}>
                  <div style={{ flex: 1, height: `${(d.rev / maxPnL) * 100}%`, background: i === monthlyPnL.length - 1 ? acc : `${acc}60`, borderRadius: "3px 3px 0 0" }} />
                  <div style={{ flex: 1, height: `${(d.exp / maxPnL) * 100}%`, background: "#374151", borderRadius: "3px 3px 0 0" }} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              {monthlyPnL.map(d => <span key={d.m} className="font-mono" style={{ fontSize: 9.5, color: "var(--text3)", flex: 1, textAlign: "center" }}>{d.m}</span>)}
            </div>
            <div style={{ display: "flex", gap: 14 }}>
              {[["Revenue", acc], ["Expenses", "#374151"]].map(([l, c]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Expense breakdown */}
        <div className="card">
          <CardHead title="Expense Breakdown" accent={acc} />
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {expenseBreakdown.map(e => (
              <div key={e.cat}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: "var(--text2)", display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: e.color, display: "inline-block" }} />
                    {e.cat}
                  </span>
                  <span className="font-mono" style={{ fontSize: 11, color: e.color }}>{e.pct}%</span>
                </div>
                <Prog pct={e.pct} color={e.color} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Invoices */}
      <div className="card">
        <CardHead title="Invoices" sub="5 recent" accent={acc}
          action={<button style={{ background: acc, border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11.5, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}><Ico d={I.plus} size={12} />New Invoice</button>} />
        <table className="data-table">
          <thead><tr><th>Invoice</th><th>Client</th><th>Amount</th><th>Status</th><th>Due</th></tr></thead>
          <tbody>
            {invoices.map(inv => (
              <tr key={inv.id}>
                <td><span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{inv.id}</span></td>
                <td style={{ color: "var(--text)", fontWeight: 500 }}>{inv.client}</td>
                <td><span className="font-mono" style={{ fontSize: 12.5, color: "var(--text)" }}>{inv.amount}</span></td>
                <td><span className={`badge ${invBadge[inv.status]}`}>{inv.status}</span></td>
                <td><span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{inv.due}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── Assets Dashboard ───────────────────────────────────────────────────────
function AssetsDash() {
  const acc = "#06b6d4"
  const asBadge: Record<string, string> = { Active: "badge-green", Available: "badge-cyan", Maintenance: "badge-amber" }
  return (
    <>
      <div className="grid-4">
        <KpiCard label="Total Assets" value={assetStats.total.toLocaleString()} delta="+24 MoM" pos accent={acc} />
        <KpiCard label="Assigned" value={assetStats.assigned.toLocaleString()} delta="81% utilization" pos accent={acc} />
        <KpiCard label="In Maintenance" value={assetStats.maintenance.toString()} delta="+6 new" pos={false} accent={acc} />
        <KpiCard label="Total Asset Value" value={assetStats.value} delta="+$120K" pos accent={acc} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 240px", gap: 12 }}>
        {/* Category breakdown */}
        <div className="card">
          <CardHead title="Asset Categories" sub="By assignment rate" accent={acc} />
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {assets_categories.map(a => {
              const pct = Math.round((a.assigned / a.count) * 100)
              return (
                <div key={a.cat}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <div>
                      <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--text)" }}>{a.cat}</span>
                      <span className="font-mono" style={{ fontSize: 10, color: "var(--text3)", marginLeft: 8 }}>{a.assigned}/{a.count} assigned</span>
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{a.value}</span>
                      <span className="font-mono" style={{ fontSize: 11, color: a.color }}>{pct}%</span>
                    </div>
                  </div>
                  <Prog pct={pct} color={a.color} height={5} />
                </div>
              )
            })}
          </div>
        </div>

        {/* Summary box */}
        <div className="card">
          <CardHead title="Asset Summary" accent={acc} />
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { label: "Assigned", val: assetStats.assigned, color: "#34d399" },
              { label: "Available", val: assetStats.available, color: acc },
              { label: "Maintenance", val: assetStats.maintenance, color: "#fbbf24" },
            ].map(s => (
              <div key={s.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", background: `${s.color}10`, borderRadius: 8, border: `1px solid ${s.color}20` }}>
                <span style={{ fontSize: 12.5, color: "var(--text2)" }}>{s.label}</span>
                <span className="font-display" style={{ fontWeight: 700, fontSize: 20, color: s.color }}>{s.val}</span>
              </div>
            ))}
            <div style={{ marginTop: 6, padding: "10px 12px", background: "var(--surface2)", borderRadius: 8, border: "1px solid var(--border)" }}>
              <p style={{ fontSize: 11, color: "var(--text3)", marginBottom: 4 }}>Depreciation</p>
              <p className="font-display" style={{ fontWeight: 700, fontSize: 18, color: "#f87171" }}>{assetStats.depreciation}</p>
              <p style={{ fontSize: 10, color: "var(--text3)", marginTop: 2 }}>Annual (straight-line)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Asset registry */}
      <div className="card">
        <CardHead title="Asset Registry" sub="Recent entries" accent={acc}
          action={<button style={{ background: acc, border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11.5, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}><Ico d={I.plus} size={12} />Register Asset</button>} />
        <table className="data-table">
          <thead><tr><th>Tag</th><th>Asset</th><th>Assigned To</th><th>Department</th><th>Status</th><th>Warranty</th></tr></thead>
          <tbody>
            {recentAssets.map(a => (
              <tr key={a.tag}>
                <td><span className="font-mono" style={{ fontSize: 10, color: "var(--text3)" }}>{a.tag}</span></td>
                <td style={{ color: "var(--text)", fontWeight: 500 }}>{a.name}</td>
                <td style={{ color: a.assigned === "—" ? "var(--text3)" : "var(--text2)" }}>{a.assigned}</td>
                <td style={{ color: "var(--text3)" }}>{a.dept}</td>
                <td><span className={`badge ${asBadge[a.status]}`}>{a.status}</span></td>
                <td><span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{a.expires}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── CRM Dashboard ──────────────────────────────────────────────────────────
function CrmDash() {
  const acc = "#f43f5e"
  const healthColor: Record<string, string> = { High: "#34d399", Medium: "#fbbf24", Low: "#f87171" }
  const maxPipe = 384
  const maxCrm = Math.max(...crmMonthly.map(m => m.won + m.lost))
  return (
    <>
      <div className="grid-4">
        <KpiCard label="Active Leads" value={crmStats.leads.toString()} delta="+28 this week" pos accent={acc} spark={[310, 330, 348, 361, 375, 384]} />
        <KpiCard label="Pipeline Value" value={crmStats.pipeline} delta="+12%" pos accent={acc} spark={[3.1, 3.3, 3.4, 3.5, 3.7, 3.8]} />
        <KpiCard label="Win Rate" value={`${crmStats.winRate}%`} delta="+4%" pos accent={acc} spark={[28, 30, 32, 33, 35, 36]} />
        <KpiCard label="Avg Cycle" value={`${crmStats.avgCycle}d`} delta="−3d" pos accent={acc} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 12 }}>
        {/* Pipeline funnel */}
        <div className="card">
          <CardHead title="Sales Pipeline" sub="154 qualified opportunities" accent={acc} />
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {pipeline_crm.map(p => (
              <div key={p.stage}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: p.color }} />
                    <span style={{ fontSize: 12.5, color: "var(--text2)" }}>{p.stage}</span>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <span className="font-mono" style={{ fontSize: 11, color: "var(--text3)" }}>{p.value}</span>
                    <span className="font-mono" style={{ fontSize: 11, color: p.color, width: 24, textAlign: "right" }}>{p.count}</span>
                  </div>
                </div>
                <Prog pct={(p.count / maxPipe) * 100} color={p.color} height={5} />
              </div>
            ))}
          </div>
        </div>

        {/* Won vs Lost chart */}
        <div className="card">
          <CardHead title="Won vs Lost" sub="Last 6 months" accent={acc} />
          <div className="card-body">
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80, marginBottom: 10 }}>
              {crmMonthly.map((d, i) => (
                <div key={d.m} style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 2, height: "100%" }}>
                  <div style={{ flex: 1, height: `${(d.won / maxCrm) * 100}%`, background: i === crmMonthly.length - 1 ? "#34d399" : "#34d39960", borderRadius: "2px 2px 0 0" }} />
                  <div style={{ flex: 1, height: `${(d.lost / maxCrm) * 100}%`, background: "#f8718160", borderRadius: "2px 2px 0 0" }} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              {crmMonthly.map(d => <span key={d.m} className="font-mono" style={{ fontSize: 9.5, color: "var(--text3)", flex: 1, textAlign: "center" }}>{d.m}</span>)}
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 10 }}>
              {[["Won", "#34d399"], ["Lost", "#f87171"]].map(([l, c]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>{l}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, padding: "10px 0", borderTop: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 11.5, color: "var(--text2)" }}>Revenue Forecast</span>
                <span className="font-mono" style={{ fontSize: 12, color: acc }}>{crmStats.forecast}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top accounts */}
      <div className="card">
        <CardHead title="Top Accounts" sub={`${crmStats.deals} active deals`} accent={acc}
          action={<button style={{ background: acc, border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11.5, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}><Ico d={I.plus} size={12} />Add Account</button>} />
        <table className="data-table">
          <thead><tr><th>Account</th><th>Contact</th><th>Stage</th><th>Deal Value</th><th>Health</th></tr></thead>
          <tbody>
            {topAccounts.map(a => (
              <tr key={a.name}>
                <td style={{ color: "var(--text)", fontWeight: 500 }}>{a.name}</td>
                <td style={{ color: "var(--text2)" }}>{a.contact}</td>
                <td><span className="badge badge-gray">{a.stage}</span></td>
                <td><span className="font-mono" style={{ fontSize: 12.5, color: "var(--text)" }}>{a.value}</span></td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: healthColor[a.health] }} />
                    <span style={{ fontSize: 12, color: healthColor[a.health] }}>{a.health}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── CEO / Executive Dashboard ──────────────────────────────────────────────
function ExecDash() {
  const severityIcon: Record<string, string> = { critical: I.warn, warning: I.warn, info: I.info }
  const severityColor: Record<string, string> = { critical: "#f87171", warning: "#fbbf24", info: "#60a5fa" }
  return (
    <>
      {/* Cross-module KPIs */}
      <div className="grid-4" style={{ gridTemplateColumns: "repeat(6, 1fr)" }}>
        <KpiCard label="Headcount" value="248" delta="+12" pos accent="#10b981" spark={[220, 228, 233, 239, 244, 248]} />
        <KpiCard label="Active Projects" value="18" delta="+2" pos accent="#3b82f6" spark={[12, 14, 15, 16, 17, 18]} />
        <KpiCard label="Open Tickets" value="142" delta="+14" pos={false} accent="#f97316" spark={[120, 135, 128, 141, 138, 142]} />
        <KpiCard label="Revenue (Jul)" value="$4.82M" delta="+4.8%" pos accent="#8b5cf6" spark={[3.9, 4.1, 4.3, 4.5, 4.6, 4.82]} />
        <KpiCard label="Asset Value" value="$6.4M" delta="+$120K" pos accent="#06b6d4" />
        <KpiCard label="Pipeline" value="$3.8M" delta="+12%" pos accent="#f43f5e" spark={[3.1, 3.3, 3.4, 3.5, 3.7, 3.8]} />
      </div>

      {/* Module health grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {[
          { id: "hrms", label: "HRMS", kpi: "248 employees", sub: "91.4% attendance · 14 open roles", health: 95, color: "#10b981" },
          { id: "projects", label: "Projects", kpi: "18 active", sub: "13 on track · 3 at risk · 2 delayed", health: 72, color: "#3b82f6" },
          { id: "helpdesk", label: "Help Desk", kpi: "142 open", sub: "94.2% SLA · CSAT 4.6/5", health: 88, color: "#f97316" },
          { id: "accounts", label: "Accounts", kpi: "$4.82M rev", sub: "$1.68M profit · $847K outstanding", health: 91, color: "#8b5cf6" },
          { id: "assets", label: "Assets", kpi: "1,842 items", sub: "81% utilization · $6.4M value", health: 82, color: "#06b6d4" },
          { id: "crm", label: "CRM", kpi: "384 leads", sub: "36% win rate · $3.8M pipeline", health: 78, color: "#f43f5e" },
        ].map(m => (
          <div key={m.id} className="card" style={{ borderLeft: `2px solid ${m.color}` }}>
            <div className="card-body">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: m.color }} />
                    <span className="font-mono" style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{m.label}</span>
                  </div>
                  <p className="font-display" style={{ fontWeight: 700, fontSize: 20, color: "var(--text)" }}>{m.kpi}</p>
                  <p style={{ fontSize: 11, color: "var(--text3)", marginTop: 2 }}>{m.sub}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p className="font-mono" style={{ fontSize: 14, fontWeight: 500, color: m.health > 85 ? "#34d399" : m.health > 70 ? "#fbbf24" : "#f87171" }}>{m.health}%</p>
                  <p style={{ fontSize: 10, color: "var(--text3)", marginTop: 2 }}>health</p>
                </div>
              </div>
              <Prog pct={m.health} color={m.health > 85 ? "#34d399" : m.health > 70 ? "#fbbf24" : "#f87171"} height={3} />
            </div>
          </div>
        ))}
      </div>

      {/* Alerts + Quick Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 12 }}>
        {/* Alerts */}
        <div className="card">
          <CardHead title="System Alerts" sub="Requires attention" accent="#f43f5e"
            action={<span className="badge badge-red">5 alerts</span>} />
          <div style={{ padding: "8px 0" }}>
            {execAlerts.map((a, i) => (
              <div key={i} className="timeline-item" style={{ padding: "12px 16px", borderBottom: i < execAlerts.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: `${a.color}15`, display: "flex", alignItems: "center", justifyContent: "center", color: a.color, flexShrink: 0 }}>
                  <Ico d={severityIcon[a.sev]} size={14} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 12.5, color: "var(--text)", lineHeight: 1.4 }}>{a.text}</p>
                  <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                    <span style={{ fontSize: 10, color: a.color, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>{a.mod.toUpperCase()}</span>
                    <span className="font-mono" style={{ fontSize: 10, color: "var(--text3)" }}>{a.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick metrics */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="card">
            <CardHead title="Payroll vs Revenue" accent="#8b5cf6" />
            <div className="card-body">
              {[["Revenue", 4.82, "#8b5cf6", 100], ["Payroll", 2.47, "#10b981", (2.47 / 4.82) * 100], ["Profit", 1.68, "#34d399", (1.68 / 4.82) * 100]].map(([l, v, c, p]) => (
                <div key={l as string} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <span style={{ fontSize: 11.5, color: "var(--text2)" }}>{l}</span>
                    <span className="font-mono" style={{ fontSize: 11, color: c as string }}>${(v as number).toFixed(2)}M</span>
                  </div>
                  <Prog pct={p as number} color={c as string} height={4} />
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <CardHead title="Recruitment Funnel" accent="#10b981" />
            <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[["Applied", "84", "#4b5a72"], ["Screening", "41", "#60a5fa"], ["Interview", "18", "#a78bfa"], ["Offer", "7", "#fbbf24"], ["Hired", "4", "#34d399"]].map(([stage, cnt, color]) => (
                <div key={stage} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 11.5, color: "var(--text2)", width: 72 }}>{stage}</span>
                  <div style={{ flex: 1 }}><Prog pct={(parseInt(cnt) / 84) * 100} color={color} height={3} /></div>
                  <span className="font-mono" style={{ fontSize: 11, color, width: 20, textAlign: "right" }}>{cnt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ── Main App ───────────────────────────────────────────────────────────────
const dashMap: Record<string, React.FC> = {
  ceo: ExecDash, hr: HrmsDash, pm: ProjectsDash, finance: AccountsDash, support: HelpdeskDash, sales: CrmDash,
}

export default function App() {
  const [roleId, setRoleId] = useState("ceo")
  const [moduleId, setModuleId] = useState("hrms")
  const [showRoleDrop, setShowRoleDrop] = useState(false)
  const [search, setSearch] = useState("")
  const roleRef = useRef<HTMLDivElement>(null)

  const role = ROLES.find(r => r.id === roleId)!
  const isCeo = roleId === "ceo"

  // Which modules this role can see
  const visibleModules = isCeo ? MODULES : MODULES.filter(m => role.modules.includes(m.id))

  // Active module (or override for CEO which sees everything)
  const activeModuleId = isCeo ? "exec" : moduleId
  const activeModule = MODULES.find(m => m.id === (isCeo ? "hrms" : moduleId))
  const accent = isCeo ? role.color : (activeModule?.color ?? "#94a3b8")

  // Close role dropdown on outside click
  useEffect(() => {
    const h = (e: MouseEvent) => { if (roleRef.current && !roleRef.current.contains(e.target as Node)) setShowRoleDrop(false) }
    document.addEventListener("mousedown", h)
    return () => document.removeEventListener("mousedown", h)
  }, [])

  // Dashboard to render
  const DashComp = isCeo ? ExecDash : (dashMap[roleId] ?? HrmsDash)

  const moduleTitle = isCeo ? "Executive Overview" : (activeModule?.label ?? "Dashboard")

  return (
    <div className="layout">
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        {/* Logo */}
        <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
          <span className="font-display" style={{ fontWeight: 800, fontSize: 18, color: "#fff" }}>N</span>
        </div>

        {/* Module icons */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3, marginTop: 4, width: "100%" }}>
          {visibleModules.map(m => {
            const isActive = !isCeo && moduleId === m.id
            return (
              <div key={m.id} title={m.label} className={`nav-icon ${isActive ? "active" : ""}`}
                style={{ margin: "0 10px" }}
                onClick={() => { if (!isCeo) setModuleId(m.id) }}>
                {isActive && <div className="nav-icon-dot" style={{ background: m.color }} />}
                <span style={{ color: isActive ? m.color : "#4b5a72" }}>
                  <Ico d={m.icon} size={17} />
                </span>
              </div>
            )
          })}
        </div>

        {/* CEO icon — all modules */}
        {isCeo && (
          <div className="nav-icon active" style={{ margin: "0 10px", color: role.color }}>
            <div className="nav-icon-dot" style={{ background: role.color }} />
            <Ico d={I.grid} size={17} />
          </div>
        )}

        {/* Avatar */}
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: role.color, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 12 }}>
          <span className="font-display" style={{ fontWeight: 700, fontSize: 13, color: "#fff" }}>
            {role.label.split(" ").map(w => w[0]).slice(0, 2).join("")}
          </span>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="main-area">
        {/* ── Topbar ── */}
        <header className="topbar">
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 3, height: 18, background: accent, borderRadius: 2 }} />
            <span className="font-display" style={{ fontWeight: 700, fontSize: 15, color: "var(--text)" }}>NexusOne</span>
            <span style={{ color: "var(--border2)", fontSize: 14, margin: "0 2px" }}>/</span>
            <span className="font-display" style={{ fontWeight: 600, fontSize: 14, color: accent }}>{moduleTitle}</span>
          </div>

          {/* Module tabs (non-CEO) */}
          {!isCeo && (
            <div className="pill-tabs" style={{ marginLeft: 16 }}>
              {visibleModules.map(m => (
                <button key={m.id} className={`pill-tab ${moduleId === m.id ? "active" : ""}`}
                  onClick={() => setModuleId(m.id)}
                  style={{ color: moduleId === m.id ? m.color : undefined }}>
                  {m.label}
                </button>
              ))}
            </div>
          )}

          <div style={{ flex: 1 }} />

          {/* Search */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text3)" }}>
              <Ico d={I.search} size={13} />
            </div>
            <input className="search-input" placeholder="Search…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          {/* Date */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 10px", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 7 }}>
            <Ico d={I.cal} size={13} />
            <span className="font-mono" style={{ fontSize: 11, color: "var(--text2)" }}>Aug 2026</span>
          </div>

          {/* Bell */}
          <div style={{ position: "relative", cursor: "pointer", color: "var(--text3)" }}>
            <Ico d={I.bell} size={18} />
            <div className="notif-dot" />
          </div>

          {/* Role selector */}
          <div ref={roleRef} style={{ position: "relative" }}>
            <div className="role-chip" onClick={() => setShowRoleDrop(v => !v)}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: role.color }} />
              <span style={{ color: "var(--text2)" }}>{role.label}</span>
              <Ico d={showRoleDrop ? I.up : I.down} size={12} />
            </div>
            {showRoleDrop && (
              <div className="dropdown" style={{ right: 0, left: "auto", minWidth: 230 }}>
                <p className="font-mono" style={{ fontSize: 9.5, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em", padding: "4px 10px 8px" }}>Switch Role</p>
                {ROLES.map(r => (
                  <div key={r.id} className={`dropdown-item ${r.id === roleId ? "selected" : ""}`}
                    onClick={() => { setRoleId(r.id); setShowRoleDrop(false); if (!isCeo) setModuleId(r.modules[0] ?? "hrms") }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.color }} />
                    <span style={{ color: r.id === roleId ? "var(--text)" : "var(--text2)" }}>{r.label}</span>
                    {r.id === roleId && <Ico d={I.check} size={13} />}
                  </div>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* ── Dashboard Content ── */}
        <main className="content">
          <DashComp />
        </main>
      </div>
    </div>
  )
}
