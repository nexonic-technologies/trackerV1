import { useState } from 'react'

// --- Icons (inline SVG) ---
const Icon = ({ d, size = 16, stroke = "currentColor", fill = "none" }: { d: string; size?: number; stroke?: string; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

const Icons = {
  dashboard: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  employees: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  attendance: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  payroll: "M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6",
  recruitment: "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z",
  reports: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
  settings: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  search: "M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0",
  trend_up: "M23 6l-9.5 9.5-5-5L1 18",
  trend_down: "M23 18l-9.5-9.5-5 5L1 6",
  chevron: "M9 18l6-6-6-6",
  more: "M12 13a1 1 0 100-2 1 1 0 000 2zM19 13a1 1 0 100-2 1 1 0 000 2zM5 13a1 1 0 100-2 1 1 0 000 2z",
  calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3",
  download: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
}

// --- Data ---
const employees = [
  { id: "E-0041", name: "Aria Chen", role: "Product Designer", dept: "Design", status: "Active", salary: "$94,500", joined: "Mar 2022", avatar: "AC", color: "#7c3aed" },
  { id: "E-0042", name: "Marcus Webb", role: "Senior Engineer", dept: "Engineering", status: "Active", salary: "$138,000", joined: "Jan 2021", avatar: "MW", color: "#0891b2" },
  { id: "E-0043", name: "Priya Nair", role: "HR Manager", dept: "HR", status: "Active", salary: "$86,000", joined: "Aug 2020", avatar: "PN", color: "#059669" },
  { id: "E-0044", name: "James Okafor", role: "Data Analyst", dept: "Analytics", status: "On Leave", salary: "$78,500", joined: "Nov 2022", avatar: "JO", color: "#d97706" },
  { id: "E-0045", name: "Sofia Reyes", role: "DevOps Engineer", dept: "Engineering", status: "Active", salary: "$121,000", joined: "Feb 2023", avatar: "SR", color: "#dc2626" },
  { id: "E-0046", name: "Tom Lindqvist", role: "Marketing Lead", dept: "Marketing", status: "Active", salary: "$92,000", joined: "Jul 2021", avatar: "TL", color: "#7c3aed" },
  { id: "E-0047", name: "Neha Kapoor", role: "Frontend Engineer", dept: "Engineering", status: "Remote", salary: "$108,000", joined: "Oct 2022", avatar: "NK", color: "#0891b2" },
]

const attendanceData = [
  { day: "Mon", present: 142, absent: 11, late: 7 },
  { day: "Tue", present: 148, absent: 8, late: 4 },
  { day: "Wed", present: 139, absent: 15, late: 6 },
  { day: "Thu", present: 151, absent: 6, late: 3 },
  { day: "Fri", present: 144, absent: 9, late: 7 },
  { day: "Sat", present: 62, absent: 95, late: 3 },
  { day: "Sun", present: 18, absent: 140, late: 2 },
]

const pipeline = [
  { stage: "Applied", count: 84, color: "#6b7280" },
  { stage: "Screening", count: 41, color: "#60a5fa" },
  { stage: "Interview", count: 18, color: "#a78bfa" },
  { stage: "Offer", count: 7, color: "#fbbf24" },
  { stage: "Hired", count: 4, color: "#34d399" },
]

const recentActivity = [
  { text: "Aria Chen submitted leave request", time: "2m ago", type: "leave" },
  { text: "New application: Backend Engineer", time: "14m ago", type: "recruit" },
  { text: "June payroll approved — $1.24M", time: "1h ago", type: "payroll" },
  { text: "James Okafor's return date updated", time: "3h ago", type: "update" },
  { text: "5 onboarding tasks completed", time: "4h ago", type: "onboard" },
]

const payrollMonths = [
  { month: "Feb", amount: 1.18 },
  { month: "Mar", amount: 1.21 },
  { month: "Apr", amount: 1.19 },
  { month: "May", amount: 1.23 },
  { month: "Jun", amount: 1.24 },
  { month: "Jul", amount: 1.27 },
]

const statusMap: Record<string, string> = {
  Active: "badge-green",
  "On Leave": "badge-amber",
  Remote: "badge-blue",
  Inactive: "badge-red",
}

const deptColors: Record<string, string> = {
  Design: "#7c3aed",
  Engineering: "#0891b2",
  HR: "#059669",
  Analytics: "#d97706",
  Marketing: "#e11d48",
}

const activityColors: Record<string, string> = {
  leave: "#fbbf24",
  recruit: "#60a5fa",
  payroll: "#34d399",
  update: "#a78bfa",
  onboard: "#f87171",
}

// --- Sub-components ---

function StatCard({ label, value, delta, positive, sub }: { label: string; value: string; delta: string; positive: boolean; sub?: string }) {
  return (
    <div className="stat-card">
      <p style={{ fontSize: 11.5, fontFamily: "'DM Mono', monospace", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>{label}</p>
      <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 28, fontWeight: 700, color: "#e6edf3", lineHeight: 1, marginBottom: 8 }}>{value}</p>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ color: positive ? "#34d399" : "#f87171", display: "flex", alignItems: "center", gap: 3, fontSize: 12, fontWeight: 500 }}>
          <Icon d={positive ? Icons.trend_up : Icons.trend_down} size={13} />
          {delta}
        </span>
        {sub && <span style={{ fontSize: 12, color: "#6b7280" }}>{sub}</span>}
      </div>
    </div>
  )
}

function MiniBarChart() {
  const max = Math.max(...payrollMonths.map(m => m.amount))
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 48, padding: "0 4px" }}>
      {payrollMonths.map((m, i) => (
        <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%" }}>
          <div
            style={{
              flex: 1,
              width: "100%",
              display: "flex",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                width: "100%",
                height: `${(m.amount / max) * 100}%`,
                background: i === payrollMonths.length - 1 ? "#10b981" : "#1c2333",
                borderRadius: "2px 2px 0 0",
                border: i === payrollMonths.length - 1 ? "none" : "1px solid #21262d",
                transition: "height 0.4s ease",
              }}
            />
          </div>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#6b7280" }}>{m.month}</span>
        </div>
      ))}
    </div>
  )
}

function AttendanceChart() {
  const maxVal = 160
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100, marginBottom: 8 }}>
        {attendanceData.map(d => (
          <div key={d.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, height: "100%" }}>
            <div style={{ flex: 1, width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 1 }}>
              <div style={{ width: "100%", height: `${(d.late / maxVal) * 100}%`, background: "#fbbf24", borderRadius: 2, minHeight: d.late > 0 ? 3 : 0 }} />
              <div style={{ width: "100%", height: `${(d.absent / maxVal) * 100}%`, background: "#374151", borderRadius: 2 }} />
              <div style={{ width: "100%", height: `${(d.present / maxVal) * 100}%`, background: "#10b981", borderRadius: 2 }} />
            </div>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#6b7280", marginTop: 4 }}>{d.day}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
        {[["Present", "#10b981"], ["Absent", "#374151"], ["Late", "#fbbf24"]].map(([label, color]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: color as string }} />
            <span style={{ fontSize: 11, color: "#6b7280" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- Main App ---
export default function App() {
  const [activeNav, setActiveNav] = useState("dashboard")
  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const navItems = [
    { id: "dashboard", label: "Overview", icon: Icons.dashboard },
    { id: "employees", label: "Employees", icon: Icons.employees },
    { id: "attendance", label: "Attendance", icon: Icons.attendance },
    { id: "payroll", label: "Payroll", icon: Icons.payroll },
    { id: "recruitment", label: "Recruitment", icon: Icons.recruitment },
    { id: "reports", label: "Reports", icon: Icons.reports },
  ]

  const filteredEmployees = employees.filter(e =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.dept.toLowerCase().includes(searchQuery.toLowerCase())
  ).filter(e => activeTab === "all" || e.status.toLowerCase().replace(" ", "-") === activeTab)

  return (
    <div style={{ display: "flex", height: "100vh", background: "#0d1117", overflow: "hidden" }}>

      {/* Sidebar */}
      <aside style={{
        width: 220,
        background: "#161b22",
        borderRight: "1px solid #21262d",
        display: "flex",
        flexDirection: "column",
        padding: "24px 12px",
        flexShrink: 0,
        overflowY: "auto",
      }}>
        {/* Logo */}
        <div style={{ padding: "0 4px 28px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #10b981, #059669)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 15, color: "#fff" }}>H</span>
          </div>
          <div>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14, color: "#e6edf3", lineHeight: 1 }}>HorizonHR</p>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9.5, color: "#6b7280", letterSpacing: "0.05em" }}>ENTERPRISE</p>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9.5, color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.1em", padding: "0 12px", marginBottom: 6 }}>Main</p>
          {navItems.map(item => (
            <button
              key={item.id}
              className={`sidebar-link ${activeNav === item.id ? "active" : ""}`}
              onClick={() => setActiveNav(item.id)}
              style={{ border: "none", outline: "none", textAlign: "left", width: "100%" }}
            >
              <Icon d={item.icon} size={15} />
              {item.label}
            </button>
          ))}

          <div style={{ height: 1, background: "#21262d", margin: "16px 4px" }} />
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9.5, color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.1em", padding: "0 12px", marginBottom: 6 }}>System</p>
          <button className="sidebar-link" style={{ border: "none", outline: "none", textAlign: "left", width: "100%" }}>
            <Icon d={Icons.settings} size={15} />Settings
          </button>
        </nav>

        {/* User profile */}
        <div style={{ borderTop: "1px solid #21262d", paddingTop: 16, display: "flex", alignItems: "center", gap: 10 }}>
          <div className="avatar" style={{ background: "#059669", color: "#fff", width: 34, height: 34, fontSize: 13 }}>PN</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#e6edf3", fontFamily: "'Outfit', sans-serif" }}>Priya Nair</p>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#6b7280" }}>HR Manager</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Top header */}
        <header style={{
          height: 58,
          background: "#161b22",
          borderBottom: "1px solid #21262d",
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
          gap: 16,
          flexShrink: 0,
        }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 18, color: "#e6edf3", margin: 0 }}>
              {activeNav === "dashboard" ? "Overview" :
               activeNav === "employees" ? "Employees" :
               activeNav === "attendance" ? "Attendance" :
               activeNav === "payroll" ? "Payroll" :
               activeNav === "recruitment" ? "Recruitment" : "Reports"}
            </h1>
          </div>

          {/* Search */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#6b7280" }}>
              <Icon d={Icons.search} size={14} />
            </div>
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search employees..."
              style={{
                background: "#0d1117",
                border: "1px solid #21262d",
                borderRadius: 6,
                padding: "6px 12px 6px 32px",
                fontSize: 13,
                color: "#e6edf3",
                width: 220,
                outline: "none",
                fontFamily: "'Inter', sans-serif",
              }}
            />
          </div>

          {/* Bell */}
          <div style={{ position: "relative", cursor: "pointer" }}>
            <Icon d={Icons.bell} size={18} />
            <div className="notification-dot" />
          </div>

          {/* Date */}
          <div style={{ background: "#0d1117", border: "1px solid #21262d", borderRadius: 6, padding: "5px 12px", display: "flex", alignItems: "center", gap: 7 }}>
            <Icon d={Icons.calendar} size={13} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11.5, color: "#9ca3af" }}>Aug 2026</span>
          </div>
        </header>

        {/* Scrollable body */}
        <main style={{ flex: 1, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            <StatCard label="Total Employees" value="160" delta="+4 this month" positive={true} />
            <StatCard label="Active Today" value="144" delta="90%" positive={true} sub="attendance rate" />
            <StatCard label="Monthly Payroll" value="$1.27M" delta="+2.4%" positive={true} sub="vs last month" />
            <StatCard label="Open Positions" value="12" delta="+3 new" positive={true} sub="roles posted" />
          </div>

          {/* Middle row: Attendance + Payroll trend + Activity */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 280px 240px", gap: 14 }}>

            {/* Attendance chart */}
            <div className="stat-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>
                  <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 15, color: "#e6edf3", margin: 0 }}>Weekly Attendance</h3>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10.5, color: "#6b7280", marginTop: 2 }}>Week of Jul 28 – Aug 3</p>
                </div>
                <button style={{ background: "#1c2333", border: "1px solid #21262d", borderRadius: 6, padding: "5px 10px", fontSize: 12, color: "#9ca3af", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
                  <Icon d={Icons.download} size={12} />Export
                </button>
              </div>
              <AttendanceChart />
            </div>

            {/* Payroll mini */}
            <div className="stat-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 15, color: "#e6edf3", margin: 0 }}>Payroll Trend</h3>
                <span className="badge badge-green">On time</span>
              </div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 26, color: "#10b981", marginBottom: 4 }}>$1.27M</p>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#6b7280", marginBottom: 14 }}>Jul 2026 — projected</p>
              <MiniBarChart />
              <div style={{ marginTop: 14, padding: "10px 0", borderTop: "1px solid #21262d" }}>
                {[["Base Salaries", "$1.09M"], ["Bonuses", "$112K"], ["Benefits", "$68K"]].map(([label, val]) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: "#6b7280" }}>{label}</span>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#c9d1d9" }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent activity */}
            <div className="stat-card">
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 15, color: "#e6edf3", marginBottom: 14 }}>Activity</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {recentActivity.map((a, i) => (
                  <div key={i} style={{ display: "flex", gap: 10 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: activityColors[a.type], marginTop: 5, flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: 12.5, color: "#c9d1d9", lineHeight: 1.4 }}>{a.text}</p>
                      <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#6b7280", marginTop: 2 }}>{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Department breakdown */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 14 }}>

            {/* Employee table */}
            <div className="stat-card" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ padding: "16px 20px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #21262d" }}>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 15, color: "#e6edf3", margin: 0 }}>Employees</h3>
                <div style={{ display: "flex", gap: 4 }}>
                  {["all", "active", "on-leave", "remote"].map(tab => (
                    <button key={tab} className={`tab-btn ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
                      {tab === "all" ? "All" : tab === "on-leave" ? "Leave" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table>
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Department</th>
                      <th>Status</th>
                      <th>Salary</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.map(e => (
                      <tr key={e.id} style={{ cursor: "pointer" }}>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div className="avatar" style={{ background: e.color, color: "#fff" }}>{e.avatar}</div>
                            <div>
                              <p style={{ fontWeight: 500, color: "#e6edf3", fontSize: 13.5, marginBottom: 1 }}>{e.name}</p>
                              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10.5, color: "#6b7280" }}>{e.role}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <div style={{ width: 6, height: 6, borderRadius: "50%", background: deptColors[e.dept] || "#6b7280" }} />
                            <span style={{ fontSize: 13 }}>{e.dept}</span>
                          </span>
                        </td>
                        <td><span className={`badge ${statusMap[e.status]}`}>{e.status}</span></td>
                        <td><span className="mono" style={{ fontSize: 13 }}>{e.salary}</span></td>
                        <td><span className="mono" style={{ fontSize: 12, color: "#6b7280" }}>{e.joined}</span></td>
                      </tr>
                    ))}
                    {filteredEmployees.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ textAlign: "center", color: "#6b7280", padding: "28px 0" }}>No employees found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recruitment pipeline */}
            <div className="stat-card">
              <div style={{ marginBottom: 16 }}>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 15, color: "#e6edf3", margin: 0, marginBottom: 3 }}>Recruitment Pipeline</h3>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10.5, color: "#6b7280" }}>154 total candidates</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {pipeline.map((p, i) => {
                  const maxCount = 84
                  const pct = (p.count / maxCount) * 100
                  return (
                    <div key={p.stage}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ fontSize: 12.5, color: "#9ca3af" }}>{p.stage}</span>
                        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: p.color, fontWeight: 500 }}>{p.count}</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${pct}%`, background: p.color }} />
                      </div>
                    </div>
                  )
                })}
              </div>

              <div style={{ marginTop: 20, padding: "14px", background: "#0d1117", borderRadius: 8, border: "1px solid #21262d" }}>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#6b7280", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Open Roles</p>
                {[
                  ["Senior Backend Eng.", "Engineering", "Remote"],
                  ["Growth Marketer", "Marketing", "Hybrid"],
                  ["UX Researcher", "Design", "On-site"],
                ].map(([title, dept, type]) => (
                  <div key={title} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div>
                      <p style={{ fontSize: 12.5, color: "#c9d1d9", fontWeight: 500 }}>{title}</p>
                      <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#6b7280" }}>{dept}</p>
                    </div>
                    <span className={`badge ${type === "Remote" ? "badge-blue" : type === "Hybrid" ? "badge-purple" : "badge-amber"}`}>{type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dept headcount + quick stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
            {[
              { dept: "Engineering", headcount: 52, color: "#0891b2", growth: "+3" },
              { dept: "Design", headcount: 18, color: "#7c3aed", growth: "+1" },
              { dept: "Marketing", headcount: 24, color: "#e11d48", growth: "0" },
              { dept: "HR", headcount: 12, color: "#059669", growth: "+1" },
              { dept: "Analytics", headcount: 22, color: "#d97706", growth: "+2" },
            ].map(d => (
              <div key={d.dept} className="stat-card" style={{ padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: d.color, marginTop: 4 }} />
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10.5, color: d.growth === "0" ? "#6b7280" : "#34d399" }}>{d.growth}</span>
                </div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 24, color: "#e6edf3", margin: "8px 0 2px" }}>{d.headcount}</p>
                <p style={{ fontSize: 12, color: "#6b7280" }}>{d.dept}</p>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  )
}
