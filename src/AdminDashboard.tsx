import { useState } from "react";

type AdminDashboardProps = {
  onLogout: () => void;
};

const stats = [
  {
    title: "Total Reports",
    value: "128",
    icon: "📋",
    note: "All submitted reports",
  },
  {
    title: "High Risk",
    value: "24",
    icon: "⚠️",
    note: "Require urgent attention",
  },
  {
    title: "Pending Reports",
    value: "36",
    icon: "🕒",
    note: "Waiting for review",
  },
  {
    title: "Resolved Reports",
    value: "68",
    icon: "✅",
    note: "Successfully addressed",
  },
];

const reports = [
  {
    id: "SDG-10241",
    location: "Mirpur, Dhaka",
    category: "Drain Blockage",
    risk: "High",
    status: "Pending",
  },
  {
    id: "SDG-10242",
    location: "Uttara, Dhaka",
    category: "Waterlogging",
    risk: "Medium",
    status: "Under Review",
  },
  {
    id: "SDG-10243",
    location: "Dhanmondi, Dhaka",
    category: "Waste Accumulation",
    risk: "High",
    status: "Pending",
  },
  {
    id: "SDG-10244",
    location: "Mohammadpur, Dhaka",
    category: "Damaged Drain",
    risk: "Low",
    status: "Resolved",
  },
];

const menu = [
  { name: "Overview", icon: "▦" },
  { name: "All Reports", icon: "▤" },
  { name: "Risk Locations", icon: "⌖" },
  { name: "Drainage Map", icon: "◉" },
  { name: "AI Risk Analysis", icon: "◇" },
  { name: "Citizens", icon: "♙" },
  { name: "Settings", icon: "⚙" },
];

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeMenu, setActiveMenu] = useState("Overview");

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-icon">◈</span>
          <div>
            <strong>SMART DRAIN</strong>
            <span>GUARDIAN</span>
          </div>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>System Manager</span>
          </div>
        </div>

        <p className="admin-menu-label">MAIN MENU</p>

        <nav className="admin-menu">
          {menu.map((item) => (
            <button
              key={item.name}
              className={activeMenu === item.name ? "active" : ""}
              onClick={() => setActiveMenu(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <button className="admin-logout" onClick={onLogout}>
          ↪ Sign Out
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-eyebrow">SMART DRAIN GUARDIAN / ADMIN</span>
            <h1>{activeMenu}</h1>
            <p>Monitor drainage reports and manage urban risk awareness.</p>
          </div>
          <div className="admin-top-actions">
            <span className="admin-live">● Demo Dashboard</span>
            <div className="admin-top-avatar">A</div>
          </div>
        </header>

        {activeMenu === "Overview" ? (
          <>
            <section className="admin-welcome">
              <div>
                <span>ADMINISTRATOR WORKSPACE</span>
                <h2>Welcome Back, Admin!</h2>
                <p>
                  Monitor submitted drainage issues, review risk indicators, and
                  keep track of reported locations.
                </p>
              </div>
              <div className="admin-welcome-icon">🌊</div>
            </section>

            <section className="admin-stats">
              {stats.map((item) => (
                <article className="admin-stat-card" key={item.title}>
                  <div className="admin-stat-top">
                    <span>{item.title}</span>
                    <span className="admin-stat-icon">{item.icon}</span>
                  </div>
                  <h2>{item.value}</h2>
                  <p>{item.note}</p>
                </article>
              ))}
            </section>

            <section className="admin-content-grid">
              <article className="admin-panel">
                <div className="admin-panel-heading">
                  <div>
                    <h3>Recent Reports</h3>
                    <p>Latest drainage issue submissions</p>
                  </div>
                  <button onClick={() => setActiveMenu("All Reports")}>
                    View All →
                  </button>
                </div>

                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Report ID</th>
                        <th>Location</th>
                        <th>Risk</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reports.map((report) => (
                        <tr key={report.id}>
                          <td>{report.id}</td>
                          <td>
                            <strong>{report.location}</strong>
                            <small>{report.category}</small>
                          </td>
                          <td>
                            <span
                              className={`risk-badge ${report.risk.toLowerCase()}`}
                            >
                              {report.risk}
                            </span>
                          </td>
                          <td>{report.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              <article className="admin-panel admin-quick-panel">
                <h3>Quick Overview</h3>
                <p>Current report distribution</p>

                <div className="admin-progress-item">
                  <div>
                    <span>High Risk</span>
                    <strong>24</strong>
                  </div>
                  <div className="admin-progress">
                    <span style={{ width: "19%" }} />
                  </div>
                </div>

                <div className="admin-progress-item">
                  <div>
                    <span>Medium Risk</span>
                    <strong>42</strong>
                  </div>
                  <div className="admin-progress">
                    <span style={{ width: "33%" }} />
                  </div>
                </div>

                <div className="admin-progress-item">
                  <div>
                    <span>Low Risk</span>
                    <strong>62</strong>
                  </div>
                  <div className="admin-progress">
                    <span style={{ width: "48%" }} />
                  </div>
                </div>

                <div className="admin-notice">
                  <span>ℹ</span>
                  <p>
                    Statistics shown here are sample data for the frontend
                    prototype.
                  </p>
                </div>
              </article>
            </section>
          </>
        ) : (
          <section className="admin-panel admin-placeholder">
            <span>◈</span>
            <h2>{activeMenu}</h2>
            <p>This section is planned for the next development phase.</p>
            <button onClick={() => setActiveMenu("Overview")}>
              ← Back to Overview
            </button>
          </section>
        )}

        <footer className="admin-footer">
          Smart Drain Guardian © 2026 | Intelligent Drainage Monitoring
        </footer>
      </main>
    </div>
  );
}
