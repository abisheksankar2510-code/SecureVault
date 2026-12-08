import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AuthService from './services/auth.service';

const NavBar = ({ currentUser, logOut }) => {
  return (
    <nav className="glass-navbar navbar navbar-expand" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000 }}>
      <div className="container-fluid px-4">
        {/* Brand */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2" style={{ textDecoration: "none" }}>
          <span style={{ fontSize: "24px" }}>🔒</span>
          <span style={{
            color: "#fff", fontWeight: 700, fontSize: "20px", letterSpacing: "1px",
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            SecureVault
          </span>
        </Link>

        {/* Center Links */}
        <div className="navbar-nav mx-auto">
          {currentUser && (
            <Link to="/dashboard" className="nav-link d-flex align-items-center gap-1" style={{ color: "#94a3b8", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "#94a3b8"}
            >
              <span>🗄️</span> Dashboard
            </Link>
          )}
        </div>

        {/* Right Side */}
        <div className="navbar-nav ms-auto d-flex flex-row align-items-center gap-3">
          {currentUser ? (
            <>
              <span style={{ color: "#94a3b8", fontSize: "14px" }}>
                👤 <span style={{ color: "#93c5fd" }}>{currentUser.username}</span>
              </span>
              <button
                onClick={logOut}
                style={{
                  background: "rgba(239, 68, 68, 0.15)",
                  border: "1px solid rgba(239, 68, 68, 0.35)",
                  color: "#f87171",
                  borderRadius: "8px",
                  padding: "6px 16px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontFamily: "'Outfit', sans-serif",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={e => { e.target.style.background = "rgba(239,68,68,0.3)"; }}
                onMouseLeave={e => { e.target.style.background = "rgba(239,68,68,0.15)"; }}
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{
                color: "#94a3b8", textDecoration: "none", fontSize: "14px",
                padding: "6px 14px", borderRadius: "8px", transition: "all 0.2s",
                border: "1px solid rgba(255,255,255,0.1)"
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                onMouseLeave={e => e.currentTarget.style.color = "#94a3b8"}
              >
                Login
              </Link>
              <Link to="/register" style={{
                background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                color: "#fff", textDecoration: "none", fontSize: "14px",
                padding: "6px 14px", borderRadius: "8px", fontWeight: 600
              }}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const App = () => {
  const currentUser = AuthService.getCurrentUser();

  const logOut = () => {
    AuthService.logout();
    window.location.href = "/login";
  };

  return (
    <Router>
      <NavBar currentUser={currentUser} logOut={logOut} />
      <Routes>
        <Route path="/"          element={currentUser ? <Dashboard /> : <Login />} />
        <Route path="/login"     element={<Login />} />
        <Route path="/register"  element={<Register />} />
        <Route path="/dashboard" element={currentUser ? <Dashboard /> : <Login />} />
      </Routes>
    </Router>
  );
};

export default App;
