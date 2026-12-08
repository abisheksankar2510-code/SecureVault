import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthService from "../services/auth.service";

const getPasswordStrength = (password) => {
  if (!password) return { strength: 0, label: "", color: "", percent: 0 };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) return { strength: score, label: "Weak", color: "#ef4444", percent: Math.round((score / 6) * 100) };
  if (score <= 4) return { strength: score, label: "Moderate", color: "#f59e0b", percent: Math.round((score / 6) * 100) };
  return { strength: score, label: "Strong", color: "#22c55e", percent: Math.round((score / 6) * 100) };
};

const Register = () => {
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("ROLE_USER");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();
  const passwordInfo = getPasswordStrength(password);

  useEffect(() => {
    document.body.className = "bg-register";
    return () => { document.body.className = ""; };
  }, []);

  const handleRegister = (e) => {
    e.preventDefault();
    setMessage("");

    AuthService.register(username, fullName, email, password, role).then(
      (response) => {
        setMessage(response.data.message || "Account created successfully!");
        setSuccess(true);
        setTimeout(() => navigate("/login"), 2000);
      },
      (error) => {
        const resMessage =
          (error.response && error.response.data && error.response.data.message) ||
          error.message || error.toString();
        setMessage(resMessage);
        setSuccess(false);
      }
    );
  };

  return (
    <div className="container" style={{ paddingTop: "60px", paddingBottom: "60px" }}>
      <div className="row justify-content-center">
        <div className="col-md-5">
          {/* Header */}
          <div className="text-center mb-4">
            <div style={{ fontSize: "52px", marginBottom: "8px" }}>🔐</div>
            <h2 style={{ color: "#fff", fontWeight: 700, letterSpacing: "1px" }}>Create Account</h2>
            <p style={{ color: "#94a3b8" }}>Join SecureVault – Your data, fully encrypted.</p>
          </div>

          <div className="card glass-card">
            <div className="card-body p-4">
              <form onSubmit={handleRegister}>

                {/* Full Name */}
                <div className="form-group mb-3">
                  <label className="mb-1" style={{ color: "#94a3b8", fontSize: "14px" }}>FULL NAME</label>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}></span>
                    <input
                      type="text"
                      className="form-control glass-input"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      style={{ paddingLeft: "38px" }}
                    />
                  </div>
                </div>

                {/* Username */}
                <div className="form-group mb-3">
                  <label className="mb-1" style={{ color: "#94a3b8", fontSize: "14px" }}>USERNAME</label>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>
                    </span>
                    <input
                      type="text"
                      className="form-control glass-input"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      placeholder="Choose a username"
                      style={{ paddingLeft: "38px" }}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="form-group mb-3">
                  <label className="mb-1" style={{ color: "#94a3b8", fontSize: "14px" }}>EMAIL ADDRESS</label>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>
                    </span>
                    <input
                      type="email"
                      className="form-control glass-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="Enter your email"
                      style={{ paddingLeft: "38px" }}
                    />
                  </div>
                </div>

                {/* Password with Show/Hide */}
                <div className="form-group mb-2">
                  <label className="mb-1" style={{ color: "#94a3b8", fontSize: "14px" }}>PASSWORD</label>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control glass-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="Create a strong password"
                      style={{ paddingLeft: "38px", paddingRight: "50px" }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
                        background: "none", border: "none", cursor: "pointer", fontSize: "18px",
                        color: "#94a3b8", padding: "0"
                      }}
                      title={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                {/* Password Strength Bar */}
                {password.length > 0 && (
                  <div className="mb-3">
                    <div style={{ height: "6px", background: "rgba(255,255,255,0.1)", borderRadius: "4px", overflow: "hidden" }}>
                      <div style={{
                        height: "100%",
                        width: `${passwordInfo.percent}%`,
                        background: passwordInfo.color,
                        borderRadius: "4px",
                        transition: "all 0.4s ease"
                      }} />
                    </div>
                    <div className="d-flex justify-content-between mt-1">
                      <small style={{ color: "#94a3b8", fontSize: "12px" }}>
                        {password.length < 8 ? "Min 8 chars" : "✓ Length"}&nbsp;·&nbsp;
                        {/[A-Z]/.test(password) ? "✓ Uppercase" : "Add uppercase"}&nbsp;·&nbsp;
                        {/[^A-Za-z0-9]/.test(password) ? "✓ Symbol" : "Add symbol"}
                      </small>
                      <small style={{ color: passwordInfo.color, fontWeight: 600, fontSize: "12px" }}>
                        {passwordInfo.label}
                      </small>
                    </div>
                  </div>
                )}

                {/* Role */}
                <div className="form-group mb-4">
                  <label className="mb-1" style={{ color: "#94a3b8", fontSize: "14px" }}>ACCOUNT ROLE</label>
                  <select
                    className="form-select glass-input"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="ROLE_USER" style={{ color: "#000" }}>User</option>
                    <option value="ROLE_ADMIN" style={{ color: "#000" }}>Admin</option>
                  </select>
                </div>

                {/* Submit Button */}
                <div className="form-group d-grid mb-3">
                  <button
                    className="btn btn-lg"
                    type="submit"
                    disabled={passwordInfo.strength < 2}
                    style={{
                      borderRadius: "8px",
                      background: passwordInfo.strength >= 4
                        ? "linear-gradient(135deg, #22c55e, #16a34a)"
                        : "linear-gradient(135deg, #3b82f6, #2563eb)",
                      border: "none", color: "#fff", fontWeight: 600,
                      letterSpacing: "0.5px", transition: "all 0.3s ease"
                    }}
                  >
                    🛡️ Create Secure Account
                  </button>
                </div>

                {message && (
                  <div className="alert" role="alert" style={{
                    background: success ? "rgba(34,197,94,0.2)" : "rgba(220,53,69,0.2)",
                    color: success ? "#22c55e" : "#ff6b6b",
                    border: "none", borderRadius: "8px"
                  }}>
                    {success ? "✅ " : "❌ "}{message}
                  </div>
                )}

              </form>
            </div>
          </div>

          <p className="text-center mt-3" style={{ color: "#94a3b8" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#3b82f6" }}>Login to Vault</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
