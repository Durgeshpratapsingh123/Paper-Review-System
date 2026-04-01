import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import "./UploadPage.css";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:8000";

export default function UploadPage({ onReviewComplete, loading, setLoading }) {
  const [mode, setMode] = useState("upload"); // upload | text
  const [textInput, setTextInput] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState("");

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError("");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    disabled: loading,
  });

  const handleSubmit = async () => {
    setError("");
    setLoading(true);

    try {
      let response;

      if (mode === "upload") {
        if (!file) { setError("Please select a PDF file."); setLoading(false); return; }
        setProgress("Extracting text from PDF...");
        const formData = new FormData();
        formData.append("file", file);
        setProgress("Searching related literature via RAG...");
        response = await axios.post(`${API_BASE}/review`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
          timeout: 120000,
        });
      } else {
        if (textInput.trim().length < 100) { setError("Please paste at least 100 characters of paper text."); setLoading(false); return; }
        setProgress("Searching related literature via RAG...");
        response = await axios.post(`${API_BASE}/review`, { text: textInput }, { timeout: 120000 });
      }

      setProgress("Generating structured review...");
      onReviewComplete(response.data);
    } catch (err) {
      const msg = err.response?.data?.detail || err.message || "An error occurred";
      setError(msg);
    } finally {
      setLoading(false);
      setProgress("");
    }
  };

  return (
    <div className="upload-page">
      {/* Background decoration */}
      <div className="bg-grid" />
      <div className="bg-glow" />

      <div className="upload-container fade-in">
        {/* Header */}
        <header className="upload-header">
          <div className="logo-mark">
            <span className="logo-icon">⬡</span>
            <span className="logo-text">SCHOLARA</span>
          </div>
          <h1 className="upload-title">
            Pre-Submission<br />
            <em>Paper Review</em>
          </h1>
          <p className="upload-subtitle">
            Intelligent academic review powered by RAG — retrieve, analyze, and refine your research before submission
          </p>

          <div className="feature-pills">
            <span className="pill">⚡ RAG-Powered Analysis</span>
            <span className="pill">📚 Literature Retrieval</span>
            <span className="pill">🎯 Structured Feedback</span>
            <span className="pill">✦ Section-by-Section Review</span>
          </div>
        </header>

        {/* Mode switcher */}
        <div className="mode-switcher">
          <button
            className={`mode-btn ${mode === "upload" ? "active" : ""}`}
            onClick={() => setMode("upload")}
          >
            <span>📄</span> Upload PDF
          </button>
          <button
            className={`mode-btn ${mode === "text" ? "active" : ""}`}
            onClick={() => setMode("text")}
          >
            <span>📝</span> Paste Text
          </button>
        </div>

        {/* Upload area */}
        {mode === "upload" ? (
          <div
            {...getRootProps()}
            className={`dropzone ${isDragActive ? "drag-active" : ""} ${file ? "has-file" : ""} ${loading ? "disabled" : ""}`}
          >
            <input {...getInputProps()} />
            {file ? (
              <div className="file-info">
                <span className="file-icon">📄</span>
                <div>
                  <p className="file-name">{file.name}</p>
                  <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB · PDF</p>
                </div>
                <button className="remove-file" onClick={(e) => { e.stopPropagation(); setFile(null); }}>✕</button>
              </div>
            ) : (
              <div className="dropzone-content">
                <div className="drop-icon">⬆</div>
                <p className="drop-title">{isDragActive ? "Release to upload" : "Drop your PDF here"}</p>
                <p className="drop-sub">or click to browse · Max 10MB</p>
              </div>
            )}
          </div>
        ) : (
          <textarea
            className="text-input"
            placeholder="Paste your full research paper text here...&#10;&#10;Include title, abstract, introduction, methodology, results, discussion, and references for the most comprehensive review."
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            disabled={loading}
          />
        )}

        {/* Error */}
        {error && <div className="error-box">⚠ {error}</div>}

        {/* Submit */}
        <button
          className="btn btn-primary submit-btn"
          onClick={handleSubmit}
          disabled={loading || (mode === "upload" && !file) || (mode === "text" && textInput.length < 100)}
        >
          {loading ? (
            <>
              <div className="loading-spinner" />
              {progress || "Analyzing..."}
            </>
          ) : (
            <>
              <span>✦</span> Generate Review
            </>
          )}
        </button>

        {loading && (
          <div className="progress-info">
            <div className="progress-steps">
              {["Extracting content", "Searching literature", "RAG retrieval", "Generating review"].map((step, i) => (
                <div key={i} className="progress-step">
                  <div className="step-dot" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info footer */}
        <div className="upload-footer">
          <div className="info-grid">
            <div className="info-item">
              <span className="info-num">6</span>
              <span className="info-label">Sections Analyzed</span>
            </div>
            <div className="info-item">
              <span className="info-num">RAG</span>
              <span className="info-label">Web Retrieval</span>
            </div>
            <div className="info-item">
              <span className="info-num">~60s</span>
              <span className="info-label">Review Time</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
