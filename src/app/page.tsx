"use client";

import { useMemo, useState } from "react";

type Status = "Pending" | "Approved" | "Rejected";
type Expense = {
  id: string;
  title: string;
  category: string;
  submitter: string;
  initials: string;
  amount: number;
  date: string;
  submitted: string;
  status: Status;
  approver: string;
};

const initialExpenses: Expense[] = [
  { id: "EXP-1048", title: "Client dinner — Acme Corp", category: "Client Meeting", submitter: "Arun Kumar", initials: "AK", amount: 2850, date: "18 Jun 2024", submitted: "Today, 9:42 AM", status: "Pending", approver: "Maya Chen" },
  { id: "EXP-1047", title: "Flight to Bengaluru", category: "Travel", submitter: "Ravi Menon", initials: "RM", amount: 12400, date: "17 Jun 2024", submitted: "Yesterday, 6:18 PM", status: "Pending", approver: "Maya Chen" },
  { id: "EXP-1046", title: "Annual software subscription", category: "Office Supplies", submitter: "Priya Shah", initials: "PS", amount: 8900, date: "15 Jun 2024", submitted: "15 Jun, 11:06 AM", status: "Approved", approver: "Maya Chen" },
  { id: "EXP-1045", title: "Airport transfer", category: "Travel", submitter: "Dev Patel", initials: "DP", amount: 1450, date: "14 Jun 2024", submitted: "14 Jun, 4:30 PM", status: "Rejected", approver: "Maya Chen" },
  { id: "EXP-1044", title: "Team offsite supplies", category: "Other", submitter: "Nikhil Rao", initials: "NR", amount: 6320, date: "12 Jun 2024", submitted: "12 Jun, 2:15 PM", status: "Approved", approver: "Maya Chen" },
];

const navItems = [
  { label: "Overview", icon: "grid", key: "overview" },
  { label: "My expenses", icon: "receipt", key: "expenses", count: 8 },
  { label: "My approvals", icon: "check", key: "approvals", count: 2 },
  { label: "Team", icon: "users", key: "team" },
  { label: "Reports", icon: "chart", key: "reports" },
];

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    receipt: <><path d="M5 3h14v18l-3-2-4 2-4-2-3 2V3Z" /><path d="M8 8h8M8 12h8M8 16h4" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.7 2.7L16.5 9" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    chart: <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 5-6" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V20h-2v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 9.4 15a1.7 1.7 0 0 0-1.55-1H7v-2h.85a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.88L9 9.06l1.42-1.42.06.06a1.7 1.7 0 0 0 1.88.34 1.7 1.7 0 0 0 1-1.55V6h2v.49a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.42 1.42-.06.06A1.7 1.7 0 0 0 19.4 11c.2.61.76 1 1.4 1h.2v2h-.2c-.64 0-1.2.39-1.4 1Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="19" cy="12" r="1" fill="currentColor" /></>,
    upload: <><path d="M12 16V4M8 8l4-4 4 4M4 16v3h16v-3" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Avatar({ initials, tone = "blue" }: { initials: string; tone?: string }) {
  return <span className={`avatar avatar-${tone}`}>{initials}</span>;
}

export default function Home() {
  const [activeNav, setActiveNav] = useState("overview");
  const [expenses, setExpenses] = useState(initialExpenses);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Status | "All">("All");
  const [toast, setToast] = useState("");

  const filteredExpenses = useMemo(() => expenses.filter((expense) => {
    const matchesQuery = `${expense.title} ${expense.submitter} ${expense.id}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === "All" || expense.status === filter);
  }), [expenses, filter, query]);

  const pendingAmount = expenses.filter((e) => e.status === "Pending").reduce((sum, e) => sum + e.amount, 0);
  const updateStatus = (id: string, status: Status) => {
    setExpenses((current) => current.map((expense) => expense.id === id ? { ...expense, status } : expense));
    setToast(`Expense ${id} marked ${status.toLowerCase()}.`);
    window.setTimeout(() => setToast(""), 3000);
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">v</span><span>verve</span></div>
        <div className="workspace-switcher"><div className="workspace-icon">A</div><div><span className="eyebrow">WORKSPACE</span><strong>Acme Corporation</strong></div><span className="chevron">⌄</span></div>
        <nav className="primary-nav" aria-label="Main navigation">
          <span className="nav-label">Workspace</span>
          {navItems.map((item) => <button key={item.key} className={`nav-item ${activeNav === item.key ? "active" : ""}`} onClick={() => setActiveNav(item.key)}><Icon name={item.icon} /><span>{item.label}</span>{item.count && <span className="nav-count">{item.count}</span>}</button>)}
          <span className="nav-label nav-label-spaced">Manage</span>
          <button className="nav-item" onClick={() => setActiveNav("settings")}><Icon name="settings" /><span>Settings</span></button>
        </nav>
        <div className="sidebar-bottom"><div className="help-card"><span className="help-dot">?</span><div><strong>Need a hand?</strong><span>Visit the help center</span></div><Icon name="arrow" size={15} /></div><div className="profile-row"><Avatar initials="MC" tone="purple" /><div><strong>Maya Chen</strong><span>Super Admin</span></div><button className="icon-button" aria-label="Profile options"><Icon name="dots" /></button></div></div>
      </aside>

      <section className="content-area">
        <header className="topbar"><div className="breadcrumb"><span>Workspace</span><span>/</span><strong>{navItems.find((item) => item.key === activeNav)?.label || "Overview"}</strong></div><div className="top-actions"><button className="icon-button notification" aria-label="Notifications"><Icon name="bell" /><i /></button><div className="top-profile"><Avatar initials="MC" tone="purple" /><span>Maya Chen</span><span className="chevron">⌄</span></div></div></header>
        <div className="content-scroll"><div className="page-heading"><div><p className="kicker">TUESDAY, 18 JUNE 2024</p><h1>Good morning, Maya <span>✦</span></h1><p className="subtitle">Here&apos;s what&apos;s happening across your workspace today.</p></div><button className="primary-button" onClick={() => setToast("New expense form is ready to open.")}><Icon name="plus" size={17} /> New expense</button></div>

          <section className="metrics-grid" aria-label="Expense summary"><article className="metric-card metric-highlight"><div className="metric-top"><span>Pending approvals</span><span className="metric-icon purple-icon"><Icon name="check" size={16} /></span></div><strong>{expenses.filter((e) => e.status === "Pending").length}</strong><div className="metric-foot"><span className="trend">₹{pendingAmount.toLocaleString("en-IN")} <em>in queue</em></span><span className="metric-link" onClick={() => { setActiveNav("approvals"); setFilter("Pending"); }}>Review queue <Icon name="arrow" size={13} /></span></div></article><article className="metric-card"><div className="metric-top"><span>Total submitted</span><span className="metric-icon green-icon"><Icon name="receipt" size={16} /></span></div><strong>₹{(expenses.reduce((sum, e) => sum + e.amount, 0) / 1000).toFixed(1)}k</strong><div className="metric-foot"><span className="trend">↑ 8.4% <em>vs last month</em></span></div></article><article className="metric-card"><div className="metric-top"><span>Approved this month</span><span className="metric-icon orange-icon"><Icon name="chart" size={16} /></span></div><strong>₹{(expenses.filter((e) => e.status === "Approved").reduce((sum, e) => sum + e.amount, 0) / 1000).toFixed(1)}k</strong><div className="metric-foot"><span className="trend">↑ 12.2% <em>vs last month</em></span></div></article><article className="metric-card"><div className="metric-top"><span>Average approval time</span><span className="metric-icon blue-icon"><Icon name="check" size={16} /></span></div><strong>1.8 <small>days</small></strong><div className="metric-foot"><span className="trend positive">↓ 0.4 days <em>vs last month</em></span></div></article></section>

          <section className="dashboard-grid"><article className="panel approvals-panel"><div className="panel-heading"><div><h2>Approval queue</h2><p>Expenses assigned to you for review</p></div><button className="text-button" onClick={() => { setActiveNav("approvals"); setFilter("All"); }}>View all <Icon name="arrow" size={14} /></button></div><div className="queue-list">{expenses.filter((e) => e.status === "Pending").map((expense) => <div className="queue-item" key={expense.id}><Avatar initials={expense.initials} tone={expense.initials === "RM" ? "orange" : "blue"} /><div className="queue-main"><strong>{expense.title}</strong><span>{expense.submitter} <i>•</i> {expense.category}</span></div><div className="queue-amount"><strong>₹{expense.amount.toLocaleString("en-IN")}</strong><span>{expense.submitted}</span></div><div className="queue-actions"><button className="approve-button" onClick={() => updateStatus(expense.id, "Approved")}>Approve</button><button className="reject-button" onClick={() => updateStatus(expense.id, "Rejected")}>Reject</button></div></div>)}</div><div className="assignment-note"><span className="note-icon">i</span><span>Showing expenses where <strong>you are the configured reporting person.</strong> Approval access is permission-based.</span></div></article><article className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Updates from your workspace</p></div><button className="icon-button"><Icon name="dots" /></button></div><div className="activity-list"><div className="activity-item"><Avatar initials="PS" tone="green" /><div><p><strong>Priya Shah</strong> submitted a new expense</p><span>Annual software subscription <b>•</b> ₹8,900</span><time>12 min ago</time></div></div><div className="activity-item"><span className="activity-symbol approved"><Icon name="check" size={14} /></span><div><p>You approved an expense</p><span>Team offsite supplies <b>•</b> ₹6,320</span><time>Yesterday, 3:48 PM</time></div></div><div className="activity-item"><Avatar initials="DP" tone="orange" /><div><p><strong>Dev Patel</strong> updated their profile</p><span>Reporting person changed to Ravi Menon</span><time>Yesterday, 11:20 AM</time></div></div><div className="activity-item"><span className="activity-symbol role"><Icon name="users" size={14} /></span><div><p>Role permissions were updated</p><span>Finance Executive · 2 permissions added</span><time>17 Jun, 5:04 PM</time></div></div></div></article></section>

          <section className="panel expenses-panel"><div className="panel-heading table-heading"><div><h2>All expenses</h2><p>A complete view of expense requests in your workspace</p></div><button className="secondary-button"><Icon name="upload" size={15} /> Export</button></div><div className="table-toolbar"><label className="search-box"><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search expenses..." aria-label="Search expenses" /></label><div className="filter-tabs">{(["All", "Pending", "Approved", "Rejected"] as const).map((status) => <button key={status} className={filter === status ? "selected" : ""} onClick={() => setFilter(status)}>{status}{status === "Pending" && <span>2</span>}</button>)}</div><button className="filter-button">Filter <span>⌄</span></button></div><div className="table-wrap"><table><thead><tr><th>Expense</th><th>Submitted by</th><th>Amount</th><th>Expense date</th><th>Status</th><th>Approver</th><th aria-label="Actions" /></tr></thead><tbody>{filteredExpenses.map((expense) => <tr key={expense.id}><td><div className="expense-cell"><span className="expense-type"><Icon name={expense.category === "Travel" ? "arrow" : "receipt"} size={15} /></span><div><strong>{expense.title}</strong><span>{expense.id} <b>•</b> {expense.category}</span></div></div></td><td><div className="person-cell"><Avatar initials={expense.initials} tone={expense.initials === "PS" ? "green" : "blue"} /><span>{expense.submitter}</span></div></td><td><strong>₹{expense.amount.toLocaleString("en-IN")}</strong></td><td>{expense.date}</td><td><span className={`status status-${expense.status.toLowerCase()}`}><i />{expense.status}</span></td><td><div className="person-cell"><Avatar initials="MC" tone="purple" /><span>{expense.approver}</span></div></td><td><button className="icon-button"><Icon name="dots" /></button></td></tr>)}</tbody></table>{filteredExpenses.length === 0 && <div className="empty-state">No expenses match your search.</div>}</div><div className="table-footer"><span>Showing {filteredExpenses.length} of {expenses.length} expenses</span><div><button className="pagination active">1</button><button className="pagination">2</button><button className="pagination">→</button></div></div></section>
          <footer className="page-footer"><span>© 2024 Verve, Inc.</span><span>All systems operational <i /></span></footer>
        </div>
      </section>
      {toast && <div className="toast"><span>✓</span>{toast}</div>}
    </main>
  );
}