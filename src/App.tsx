import React, { useState } from "react";
import Home from "./Home";
import Auth from "./Auth";
import AdminDashboard from "./AdminDashboard";
import CitizenDashboard from "./CitizenDashboard";

type Page = "home" | "auth";
type UserRole = "citizen" | "admin" | null;

function App() {
  const [page, setPage] = useState<Page>("home");
  const [userRole, setUserRole] = useState<UserRole>(null);

  const handleLogin = (role: "citizen" | "admin") => {
    setUserRole(role);
    setPage("home");
  };

  const handleLogout = () => {
    setUserRole(null);
    setPage("home");
  };

  if (page === "auth") {
    return (
      <Auth
        onLogin={handleLogin}
        onBack={() => setPage("home")}
      />
    );
  }

  if (userRole === "admin") {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  if (userRole === "citizen") {
    return <CitizenDashboard onLogout={handleLogout} />;
  }

  return (
    <Home
      onLogin={() => setPage("auth")}
      onSignup={() => setPage("auth")}
    />
  );
}

export default App;
