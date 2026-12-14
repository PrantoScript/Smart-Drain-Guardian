import { useState } from "react";
import Report from "./Report";

type CitizenDashboardProps = {
  onLogout: () => void;
};

type ReportData = {
  id: string;
  location: string;
  category: string;
  condition: string;
  description: string;
  imageName: string;
  date: string;
  status: string;
};

export default function CitizenDashboard({ onLogout }: CitizenDashboardProps) {
  const [activeMenu, setActiveMenu] = useState("Overview");
  const [showReport, setShowReport] = useState(false);
  const [myReports, setMyReports] = useState<ReportData[]>([]);

  function handleReportSubmit(report: ReportData) {
    setMyReports((previous) => [report, ...previous]);
    setShowReport(false);
    setActiveMenu("My Reports");
  }

  if (showReport) {
    return (
      <Report
        onBack={() => setShowReport(false)}
        onSubmit={handleReportSubmit}
      />
    );
  }

  const menu = [
    { name: "Overview", icon: "▦" },
    { name: "Submit Report", icon: "＋" },
    { name: "My Reports", icon: "▤" },
    { name: "Drainage Map", icon: "⌖" },
    { name: "My Profile", icon: "♙" },
  ];

  return (
    <div className="citizen-layout">
      <aside className="citizen-sidebar">
        <div className="citizen-brand">
          <span className="citizen-brand-icon">◈</span>
          <div>
            <strong>SMART DRAIN</strong>
            <span>GUARDIAN</span>
          </div>
        </div>

        <div className="citizen-user">
          <div className="citizen-avatar">C</div>
          <div>
            <strong>Citizen User</strong>
            <span>Community Member</span>
          </div>
        </div>

        <p className="citizen-menu-label">MENU</p>

        <nav className="citizen-menu">
          {menu.map((item) => (
            <button
              key={item.name}
              className={activeMenu === item.name ? "active" : ""}
              onClick={() => {
                setActiveMenu(item.name);
                setShowReport(item.name === "Submit Report");
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <button className="citizen-logout" onClick={onLogout}>
          ↪ Sign Out
        </button>
      </aside>

      <main className="citizen-main">
        <header className="citizen-topbar">
          <div>
            <span className="citizen-eyebrow">
              SMART DRAIN GUARDIAN / CITIZEN
            </span>
            <h1>{activeMenu}</h1>
            <p>Help build cleaner and safer communities.</p>
          </div>

          <div className="citizen-top-avatar">C</div>
        </header>

        {activeMenu === "Overview" && (
          <>
            <section className="citizen-welcome">
              <div>
                <span>COMMUNITY DASHBOARD</span>
                <h2>Welcome to Smart Drain Guardian!</h2>
                <p>
                  Your contribution can help identify drainage problems and
                  improve urban drainage awareness.
                </p>

                <button
                  onClick={() => {
                    setActiveMenu("Submit Report");
                    setShowReport(true);
                  }}
                >
                  + Submit a Report
                </button>
              </div>

              <div className="citizen-welcome-icon">🌊</div>
            </section>

            <section className="citizen-stats">
              <article className="citizen-stat-card">
                <span>📋</span>
                <p>Total Reports</p>
                <h2>{myReports.length}</h2>
              </article>

              <article className="citizen-stat-card">
                <span>🕒</span>
                <p>Pending Reports</p>
                <h2>
                  {
                    myReports.filter((r) => r.status === "Pending Review")
                      .length
                  }
                </h2>
              </article>

              <article className="citizen-stat-card">
                <span>✅</span>
                <p>Resolved Reports</p>
                <h2>
                  {myReports.filter((r) => r.status === "Resolved").length}
                </h2>
              </article>
            </section>

            <section className="citizen-panel">
              <div className="citizen-panel-heading">
                <div>
                  <h3>Recent Reports</h3>
                  <p>Your latest submitted drainage reports</p>
                </div>

                <button onClick={() => setActiveMenu("My Reports")}>
                  View All →
                </button>
              </div>

              {myReports.length === 0 ? (
                <div className="citizen-empty">
                  <span>📭</span>
                  <h3>No Reports Yet</h3>
                  <p>
                    You haven't submitted any drainage issue reports. Start by
                    reporting a problem in your area.
                  </p>
                  <button
                    onClick={() => {
                      setActiveMenu("Submit Report");
                      setShowReport(true);
                    }}
                  >
                    Submit Your First Report
                  </button>
                </div>
              ) : (
                <div className="citizen-report-list">
                  {myReports.slice(0, 3).map((report) => (
                    <div className="citizen-report-row" key={report.id}>
                      <div>
                        <strong>{report.id}</strong>
                        <span>{report.location}</span>
                      </div>
                      <span className="citizen-pending">{report.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activeMenu === "My Reports" && (
          <section className="citizen-panel">
            <h2>My Submitted Reports</h2>
            <p>Track the drainage issues you have reported.</p>

            {myReports.length === 0 ? (
              <div className="citizen-empty">
                <span>📭</span>
                <h3>No Reports Found</h3>
                <p>Your submitted reports will appear here.</p>
                <button
                  onClick={() => {
                    setActiveMenu("Submit Report");
                    setShowReport(true);
                  }}
                >
                  + Create Report
                </button>
              </div>
            ) : (
              myReports.map((report) => (
                <div className="citizen-report-row" key={report.id}>
                  <div>
                    <strong>{report.id}</strong>
                    <span>
                      {report.location} • {report.category}
                    </span>
                    <small>{report.date}</small>
                  </div>
                  <span className="citizen-pending">{report.status}</span>
                </div>
              ))
            )}
          </section>
        )}

        {activeMenu === "Drainage Map" && (
          <section className="citizen-panel citizen-placeholder">
            <span>📍</span>
            <h2>Drainage Map</h2>
            <p>
              Reported drainage locations will be displayed on an interactive
              map in a future development phase.
            </p>
          </section>
        )}

        {activeMenu === "My Profile" && (
          <section className="citizen-panel citizen-profile-panel">
            <div className="citizen-avatar large">C</div>
            <h2>Citizen User</h2>
            <p>Community Member</p>
            <div className="citizen-profile-info">
              <span>Account Type</span>
              <strong>Citizen</strong>
            </div>
            <div className="citizen-profile-info">
              <span>Total Submitted Reports</span>
              <strong>{myReports.length}</strong>
            </div>
          </section>
        )}

        <footer className="citizen-footer">
          Smart Drain Guardian © 2026 | A Smarter Bangladesh Starts with Cleaner
          Drainage.
        </footer>
      </main>
    </div>
  );
}
