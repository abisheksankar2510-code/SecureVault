import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthService from "../services/auth.service";
import { GoogleLogin } from '@react-oauth/google';

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    document.body.className = "bg-login";
    return () => { document.body.className = ""; };
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    AuthService.login(username, password).then(
      () => {
        navigate("/dashboard");
        window.location.reload();
      },
      (error) => {
        const resMessage =
          (error.response && error.response.data && error.response.data.message) ||
          error.message ||
          error.toString();
        setMessage(resMessage);
        setLoading(false);
      }
    );
  };

  const handleGoogleSuccess = (credentialResponse) => {
    setLoading(true);
    AuthService.googleLogin(credentialResponse.credential).then(
      () => {
        navigate("/dashboard");
        window.location.reload();
      },
      (error) => {
        setMessage("Google login failed. Please configure a valid Google Client ID.");
        setLoading(false);
      }
    );
  };

  return (
    <div className="container" style={{ paddingTop: "80px", paddingBottom: "60px" }}>
      <div className="row justify-content-center">
        <div className="col-md-5">
          {/* Logo/Header */}
          <div className="text-center mb-4">
            <div style={{ fontSize: "64px", marginBottom: "8px" }}>🔒</div>
            <h2 style={{ color: "#fff", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase" }}>SecureVault</h2>
            <p style={{ color: "#94a3b8" }}>AES-256 Encrypted File Management</p>
          </div>

          <div className="card glass-card">
            <div className="card-body p-4">
              {/* Google Login */}
              <div className="google-btn-wrapper mb-3">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => setMessage("Google Login Failed. Please add a valid Google Client ID.")}
                  theme="filled_black"
                  shape="pill"
                  text="continue_with"
                  size="large"
                />
              </div>

              <div className="d-flex align-items-center my-3">
                <hr style={{ flex: 1, borderColor: "rgba(255,255,255,0.15)" }} />
                <span style={{ color: "#94a3b8", padding: "0 12px", fontSize: "13px" }}>OR SIGN IN WITH CREDENTIALS</span>
                <hr style={{ flex: 1, borderColor: "rgba(255,255,255,0.15)" }} />
              </div>

              <form onSubmit={handleLogin}>
                {/* Username */}
                <div className="form-group mb-3">
                  <label className="mb-1" style={{ color: "#94a3b8", fontSize: "14px" }}>USERNAME</label>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}></span>
                    <input
                      type="text"
                      className="form-control glass-input"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      placeholder="Enter your username"
                      style={{ paddingLeft: "38px" }}
                    />
                  </div>
                </div>

                {/* Password with Show/Hide */}
                <div className="form-group mb-4">
                  <div className="d-flex justify-content-between mb-1">
                    <label style={{ color: "#94a3b8", fontSize: "14px" }}>PASSWORD</label>
                  </div>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}></span>
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control glass-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="Enter your password"
                      style={{ paddingLeft: "38px", paddingRight: "50px" }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
                        background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: "#94a3b8", padding: "0"
                      }}
                      title={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                {/* Login Button */}
                <div className="form-group d-grid mb-3">
                  <button
                    className="btn btn-lg"
                    type="submit"
                    disabled={loading}
                    style={{
                      borderRadius: "8px",
                      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                      border: "none", color: "#fff", fontWeight: 600, letterSpacing: "0.5px",
                      boxShadow: "0 4px 20px rgba(59,130,246,0.4)",
                      transition: "all 0.3s ease"
                    }}
                  >
                    {loading ? "🔄 Authenticating..." : "🔓 Login to Vault"}
                  </button>
                </div>

                {message && (
                  <div className="alert" role="alert" style={{
                    background: "rgba(220, 53, 69, 0.2)",
                    color: "#ff6b6b", border: "none", borderRadius: "8px"
                  }}>
                    ❌ {message}
                  </div>
                )}
              </form>
            </div>
          </div>

          <p className="text-center mt-3" style={{ color: "#94a3b8" }}>
            Don't have an account? <Link to="/register" style={{ color: "#3b82f6" }}>Create Secure Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
