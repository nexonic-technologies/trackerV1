export const MODULES = [
  { id: "hrms",     label: "HRMS",         color: "#10b981", icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" },
  { id: "projects", label: "Projects",      color: "#3b82f6", icon: "M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" },
  { id: "helpdesk", label: "Help Desk",     color: "#f97316", icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" },
  { id: "accounts", label: "Accounts",      color: "#8b5cf6", icon: "M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" },
  { id: "assets",   label: "Assets",        color: "#06b6d4", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { id: "crm",      label: "CRM",           color: "#f43f5e", icon: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" },
]

export const ROLES = [
  { id: "ceo",       label: "CEO / Executive",   color: "#f43f5e",  modules: ["hrms","projects","helpdesk","accounts","assets","crm"] },
  { id: "hr",        label: "HR Manager",         color: "#10b981",  modules: ["hrms"] },
  { id: "pm",        label: "Project Manager",    color: "#3b82f6",  modules: ["projects","hrms"] },
  { id: "finance",   label: "Finance Manager",    color: "#8b5cf6",  modules: ["accounts","assets"] },
  { id: "support",   label: "Support Lead",       color: "#f97316",  modules: ["helpdesk","crm"] },
  { id: "sales",     label: "Sales Manager",      color: "#f43f5e",  modules: ["crm","accounts"] },
]

// HRMS
export const hrStats = {
  headcount: 248, newHires: 12, onLeave: 18, openRoles: 14,
  attendance: 91.4, payroll: 2.47, turnover: 3.2, satisfactionScore: 4.3,
}
export const employees = [
  { id:"E-0112", name:"Aria Chen",      role:"Product Designer",    dept:"Design",       status:"Active",   salary:"$94,500",  joined:"Mar 2022", av:"AC", color:"#7c3aed" },
  { id:"E-0113", name:"Marcus Webb",    role:"Senior Engineer",      dept:"Engineering",  status:"Active",   salary:"$138,000", joined:"Jan 2021", av:"MW", color:"#0891b2" },
  { id:"E-0114", name:"Priya Nair",     role:"HR Manager",           dept:"HR",           status:"Active",   salary:"$86,000",  joined:"Aug 2020", av:"PN", color:"#059669" },
  { id:"E-0115", name:"James Okafor",   role:"Data Analyst",         dept:"Analytics",    status:"On Leave", salary:"$78,500",  joined:"Nov 2022", av:"JO", color:"#d97706" },
  { id:"E-0116", name:"Sofia Reyes",    role:"DevOps Engineer",      dept:"Engineering",  status:"Active",   salary:"$121,000", joined:"Feb 2023", av:"SR", color:"#dc2626" },
  { id:"E-0117", name:"Tom Lindqvist",  role:"Marketing Lead",       dept:"Marketing",    status:"Remote",   salary:"$92,000",  joined:"Jul 2021", av:"TL", color:"#7c3aed" },
]
export const attendance7d = [
  { d:"M", p:228, a:14, l:6 }, { d:"T", p:234, a:9, l:5 }, { d:"W", p:221, a:19, l:8 },
  { d:"T", p:239, a:7, l:2 }, { d:"F", p:231, a:11, l:6 }, { d:"S", p:94, a:148, l:6 }, { d:"S", p:28, a:214, l:6 },
]
export const depts = [
  { name:"Engineering", count:72, color:"#3b82f6" },
  { name:"Design",      count:24, color:"#7c3aed" },
  { name:"Marketing",   count:31, color:"#f43f5e" },
  { name:"HR",          count:18, color:"#10b981" },
  { name:"Analytics",   count:28, color:"#f59e0b" },
  { name:"Finance",     count:22, color:"#8b5cf6" },
  { name:"Operations",  count:53, color:"#06b6d4" },
]

// PROJECTS
export const projects = [
  { name:"Phoenix Rebrand",    lead:"Aria Chen",     status:"On Track",  progress:68, due:"Sep 12", team:5, priority:"High",   mod:"Design" },
  { name:"API v3 Migration",   lead:"Marcus Webb",   status:"At Risk",   progress:41, due:"Aug 28", team:8, priority:"Critical","mod":"Engineering" },
  { name:"Data Warehouse",     lead:"James Okafor",  status:"On Track",  progress:82, due:"Oct 3",  team:4, priority:"Medium", mod:"Analytics" },
  { name:"CRM Integration",    lead:"Sofia Reyes",   status:"Delayed",   progress:23, due:"Aug 15", team:6, priority:"High",   mod:"Engineering" },
  { name:"Mobile App 2.0",     lead:"Tom Lindqvist", status:"On Track",  progress:55, due:"Nov 1",  team:7, priority:"Medium", mod:"Design" },
]
export const projectStats = { active:18, onTrack:13, atRisk:3, delayed:2, completed:47, tasksOpen:284, tasksDue:38, velocity:92 }
export const sprintData = [
  { sprint:"S-19", done:34, planned:40 }, { sprint:"S-20", done:41, planned:42 },
  { sprint:"S-21", done:38, planned:44 }, { sprint:"S-22", done:46, planned:46 },
  { sprint:"S-23", done:29, planned:48 }, { sprint:"S-24", done:18, planned:44 },
]

// HELPDESK
export const ticketStats = { open:142, resolved:2847, sla:94.2, csat:4.6, avgResp:"1h 24m", escalated:7 }
export const tickets = [
  { id:"TK-4821", subject:"Login 2FA not sending OTP",  priority:"Critical", status:"Open",       agent:"Kenji Mori",      created:"2h ago",   sla:"Breached" },
  { id:"TK-4820", subject:"Payroll export CSV error",   priority:"High",     status:"In Progress",agent:"Layla Hassan",    created:"4h ago",   sla:"At Risk" },
  { id:"TK-4819", subject:"Asset tag not syncing",      priority:"Medium",   status:"Open",       agent:"Unassigned",      created:"5h ago",   sla:"Healthy" },
  { id:"TK-4818", subject:"CRM pipeline column missing",priority:"Low",      status:"Resolved",   agent:"Dev Sharma",      created:"8h ago",   sla:"Healthy" },
  { id:"TK-4817", subject:"Report export timeout",      priority:"High",     status:"In Progress",agent:"Kenji Mori",      created:"1d ago",   sla:"At Risk" },
]
export const ticketsByChannel = [
  { ch:"Email", count:61, color:"#3b82f6" }, { ch:"Chat", count:44, color:"#10b981" },
  { ch:"Phone", count:27, color:"#f97316" }, { ch:"Portal", count:10, color:"#8b5cf6" },
]
export const agentPerf = [
  { name:"Kenji Mori",   resolved:48, csat:4.8, avg:"58m" },
  { name:"Layla Hassan", resolved:41, csat:4.7, avg:"1h 2m" },
  { name:"Dev Sharma",   resolved:37, csat:4.4, avg:"1h 18m" },
  { name:"Nina Park",    resolved:29, csat:4.6, avg:"1h 31m" },
]

// ACCOUNTS
export const accountStats = { revenue:4.82, expenses:3.14, profit:1.68, outstanding:847, cashflow:2.1, budgetUsed:68 }
export const monthlyPnL = [
  { m:"Feb", rev:3.9, exp:2.7 }, { m:"Mar", rev:4.1, exp:2.8 }, { m:"Apr", rev:4.3, exp:2.9 },
  { m:"May", rev:4.5, exp:3.0 }, { m:"Jun", rev:4.6, exp:3.1 }, { m:"Jul", rev:4.82, exp:3.14 },
]
export const invoices = [
  { id:"INV-2240", client:"Nexus Corp",      amount:"$48,400", status:"Paid",    due:"Jul 15" },
  { id:"INV-2241", client:"Bravo Logistics", amount:"$21,800", status:"Overdue", due:"Jul 28" },
  { id:"INV-2242", client:"Solaris Tech",    amount:"$67,000", status:"Pending", due:"Aug 10" },
  { id:"INV-2243", client:"TerraFirm",       amount:"$12,500", status:"Paid",    due:"Aug 1" },
  { id:"INV-2244", client:"Apex Retail",     amount:"$33,200", status:"Pending", due:"Aug 18" },
]
export const expenseBreakdown = [
  { cat:"Salaries",    pct:62, color:"#8b5cf6" },
  { cat:"Infra/Cloud", pct:14, color:"#3b82f6" },
  { cat:"Marketing",   pct:11, color:"#f43f5e" },
  { cat:"Operations",  pct:8,  color:"#f59e0b" },
  { cat:"Other",       pct:5,  color:"#4b5a72" },
]

// ASSETS
export const assetStats = { total:1842, assigned:1491, available:271, maintenance:80, value:"$6.4M", depreciation:"$1.2M" }
export const assetCategories = [
  { cat:"Laptops",    count:482, assigned:441, color:"#06b6d4", value:"$2.1M" },
  { cat:"Servers",    count:64,  assigned:64,  color:"#3b82f6", value:"$1.8M" },
  { cat:"Phones",     count:318, assigned:284, color:"#10b981", value:"$0.4M" },
  { cat:"Displays",   count:594, assigned:502, color:"#8b5cf6", value:"$0.9M" },
  { cat:"Furniture",  count:384, assigned:200, color:"#f59e0b", value:"$1.2M" },
]
export const recentAssets = [
  { tag:"AST-9981", name:"MacBook Pro 14",  assigned:"Marcus Webb",  dept:"Engineering", status:"Active",      expires:"Jul 2026" },
  { tag:"AST-9982", name:"Dell Monitor 4K", assigned:"Aria Chen",    dept:"Design",      status:"Active",      expires:"Jan 2027" },
  { tag:"AST-9983", name:"iPhone 15 Pro",   assigned:"—",            dept:"—",            status:"Available",   expires:"—" },
  { tag:"AST-9984", name:"Server Rack X12", assigned:"IT Dept",      dept:"Operations",  status:"Maintenance", expires:"Dec 2025" },
]

// CRM
export const crmStats = { leads:384, qualified:142, deals:67, won:24, pipeline:"$3.8M", forecast:"$1.2M", winRate:36, avgCycle:42 }
export const pipeline_crm = [
  { stage:"New Lead",    count:384, value:"$—",    color:"#4b5a72" },
  { stage:"Qualified",   count:142, value:"$1.4M", color:"#3b82f6" },
  { stage:"Proposal",    count:67,  value:"$1.8M", color:"#8b5cf6" },
  { stage:"Negotiation", count:31,  value:"$0.9M", color:"#f59e0b" },
  { stage:"Won",         count:24,  value:"$0.7M", color:"#10b981" },
]
export const topAccounts = [
  { name:"Nexus Corp",      contact:"Alan Park",    stage:"Negotiation", value:"$280K", health:"High" },
  { name:"Bravo Logistics", contact:"Sara Mendes",  stage:"Proposal",    value:"$145K", health:"Medium" },
  { name:"Solaris Tech",    contact:"Ryo Tanaka",   stage:"Qualified",   value:"$420K", health:"High" },
  { name:"TerraFirm Inc",   contact:"Helen Rose",   stage:"Won",         value:"$198K", health:"High" },
  { name:"Apex Retail",     contact:"Chris Lund",   stage:"New Lead",    value:"$67K",  health:"Low" },
]
export const crmMonthly = [
  { m:"Feb", won:14, lost:9 }, { m:"Mar", won:18, lost:11 }, { m:"Apr", won:21, lost:8 },
  { m:"May", won:19, lost:12 }, { m:"Jun", won:23, lost:7 }, { m:"Jul", won:24, lost:6 },
]

// EXECUTIVE cross-module KPIs
export const execAlerts = [
  { mod:"helpdesk", color:"#f97316", text:"7 tickets breached SLA — escalation needed",  time:"12m ago", sev:"critical" },
  { mod:"projects",  color:"#3b82f6", text:"API v3 Migration is at risk (41% — due Aug 28)", time:"1h ago",  sev:"warning" },
  { mod:"accounts",  color:"#8b5cf6", text:"INV-2241 overdue: Bravo Logistics $21,800",   time:"2h ago",  sev:"warning" },
  { mod:"crm",       color:"#f43f5e", text:"Solaris Tech ($420K) moved to Proposal stage", time:"3h ago",  sev:"info" },
  { mod:"hrms",      color:"#10b981", text:"12 new hires onboarded this month",            time:"4h ago",  sev:"info" },
]
