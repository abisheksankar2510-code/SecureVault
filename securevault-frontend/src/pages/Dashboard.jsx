import React, { useState, useEffect } from "react";
import FileService from "../services/file.service";
import AuthService from "../services/auth.service";

const Dashboard = () => {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [uploading, setUploading] = useState(false);
  const currentUser = AuthService.getCurrentUser();

  useEffect(() => {
    document.body.className = "bg-dashboard";
    fetchFiles();
    return () => { document.body.className = ""; };
  }, []);

  const fetchFiles = () => {
    const fetch = currentUser?.role === "ROLE_ADMIN"
      ? FileService.getAllFiles()
      : FileService.getUserFiles();
    fetch.then((response) => setFiles(response.data)).catch(() => {});
  };

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    setUploading(true);
    FileService.uploadFile(selectedFile).then(
      () => {
        setMessage({ text: "✅ File encrypted & uploaded successfully!", type: "success" });
        fetchFiles();
        setSelectedFile(null);
        setUploading(false);
        setTimeout(() => setMessage({ text: "", type: "" }), 4000);
      },
      (error) => {
        const errMsg = typeof error?.response?.data === "string"
          ? error.response.data
          : error?.response?.data?.message || "Error uploading file.";
        setMessage({ text: `❌ ${errMsg}`, type: "error" });
        setUploading(false);
      }
    );
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to permanently delete this encrypted file?")) {
      FileService.deleteFile(id).then(() => {
        setMessage({ text: "🗑️ File deleted from vault.", type: "success" });
        fetchFiles();
        setTimeout(() => setMessage({ text: "", type: "" }), 3000);
      });
    }
  };

  const handleDownload = (id, filename) => FileService.downloadFile(id, filename);

  const formatBytes = (bytes) => {
    if (!bytes) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="container-fluid px-4 pb-5" style={{ paddingTop: "90px" }}>
      {/* Header Row */}
      <div className="d-flex justify-content-between align-items-center mb-4 animate-fadeInUp">
        <div>
          <h2 style={{ color: "#fff", fontWeight: 700, marginBottom: "4px" }}>
            🗄️ Vault Dashboard
          </h2>
          <p style={{ color: "#64748b", margin: 0 }}>
            Welcome back, <span style={{ color: "#93c5fd" }}>{currentUser?.username}</span>
          </p>
        </div>
        <span className="vault-badge">{currentUser?.role}</span>
      </div>

      {/* Stats Row */}
      <div className="row mb-4 animate-fadeInUp animate-delay-1">
        {[
          { icon: "📁", label: "Total Files", value: files.length, color: "#3b82f6" },
          { icon: "🔐", label: "Encryption", value: "AES-256", color: "#22c55e" },
          { icon: "☁️", label: "Storage", value: "AWS S3", color: "#8b5cf6" },
        ].map((stat, i) => (
          <div className="col-md-4 mb-3" key={i}>
            <div className="card glass-card" style={{ borderRadius: "16px" }}>
              <div className="card-body py-3 px-4 d-flex align-items-center gap-3">
                <div style={{ fontSize: "32px" }}>{stat.icon}</div>
                <div>
                  <div style={{ color: "#64748b", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>{stat.label}</div>
                  <div style={{ color: stat.color, fontSize: "22px", fontWeight: 700 }}>{stat.value}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alert */}
      {message.text && (
        <div className="alert animate-fadeInUp" style={{
          background: message.type === "success" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
          color: message.type === "success" ? "#22c55e" : "#f87171",
          border: `1px solid ${message.type === "success" ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"}`,
          borderRadius: "12px"
        }}>
          {message.text}
        </div>
      )}

      {/* Upload Card */}
      <div className="card glass-card mb-4 animate-fadeInUp animate-delay-1">
        <div className="card-body p-4">
          <h5 style={{ color: "#fff", marginBottom: "16px", fontWeight: 600 }}>
            🔒 Encrypt & Upload File
          </h5>
          <form onSubmit={handleUpload} className="d-flex gap-3 align-items-center flex-wrap">
            <div style={{ flex: 1, minWidth: "250px" }}>
              <input
                type="file"
                className="form-control glass-input"
                onChange={handleFileChange}
                style={{ cursor: "pointer" }}
              />
              {selectedFile && (
                <small style={{ color: "#94a3b8", marginTop: "6px", display: "block" }}>
                  📄 {selectedFile.name} ({formatBytes(selectedFile.size)})
                </small>
              )}
            </div>
            <button
              className="btn btn-vault-primary"
              type="submit"
              disabled={uploading || !selectedFile}
              style={{ minWidth: "180px" }}
            >
              {uploading ? "🔄 Encrypting..." : "🔐 Upload to Vault"}
            </button>
          </form>
        </div>
      </div>

      {/* Files Table */}
      <div className="card glass-card animate-fadeInUp animate-delay-2">
        <div className="card-body p-4">
          <h5 style={{ color: "#fff", marginBottom: "20px", fontWeight: 600 }}>
            📂 Encrypted Files ({files.length})
          </h5>
          <div className="table-responsive">
            <table className="table glass-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>File Name</th>
                  <th>Size</th>
                  <th>Uploaded At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {files.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-5" style={{ color: "#475569" }}>
                      <div style={{ fontSize: "48px", marginBottom: "12px" }}>🔒</div>
                      <p>Your vault is empty.<br />Upload your first encrypted file above!</p>
                    </td>
                  </tr>
                ) : files.map((file) => (
                  <tr key={file.id}>
                    <td style={{ color: "#64748b" }}>{file.id}</td>
                    <td>
                      <span style={{ color: "#e2e8f0", fontWeight: 500 }}>📄 {file.originalName}</span>
                    </td>
                    <td>{formatBytes(file.size)}</td>
                    <td style={{ color: "#64748b", fontSize: "13px" }}>
                      {new Date(file.uploadedAt).toLocaleString("en-IN")}
                    </td>
                    <td>
                      <button
                        className="btn btn-sm me-2"
                        onClick={() => handleDownload(file.id, file.originalName)}
                        style={{ background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.4)", color: "#93c5fd", borderRadius: "8px" }}
                      >
                        ⬇ Download
                      </button>
                      <button
                        className="btn btn-sm"
                        onClick={() => handleDelete(file.id)}
                        style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171", borderRadius: "8px" }}
                      >
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
