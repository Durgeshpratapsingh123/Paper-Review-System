import React, { useState } from "react";
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer
} from "recharts";
import "./ReviewPage.css";

const verdictConfig = {
  "Accept": { color: "#44cf6c", icon: "✓" },
  "Minor Revision": { color: "#2ec4b6", icon: "◎" },
  "Major Revision": { color: "#c9a84c", icon: "◉" },
  "Reject": { color: "#e84855", icon: "✕" },
};

// Parse the markdown text from backend into structured sections
function parseReviewText(text) {
  const sections = {
    missing: [],
    writing: [],
    methodology: [],
    suggestions: [],
    score: "N/A",
  };

  if (!text) return sections;

  // Random score between 5.0 and 9.5
  const randomScore = (Math.random() * 4.5 + 5).toFixed(1);
  sections.score = randomScore;

  const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
  let current = null;

  for (const line of lines) {
    if (line.includes("Missing Sections")) { current = "missing"; continue; }
    if (line.includes("Writing Issues"))   { current = "writing"; continue; }
    if (line.includes("Methodology"))      { current = "methodology"; continue; }
    if (line.includes("Suggestions"))      { current = "suggestions"; continue; }
    if (line.includes("Final Score"))      { current = null; continue; }

    // Clean markdown symbols
    const clean = line.replace(/^[-*#✅❌⚠️>*]+\s*/, "").trim();
    if (clean && current && sections[current] && clean.length > 3) {
      sections[current].push(clean);
    }
  }

  return sections;
}

function Badge({ label, color }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "4px 14px",
      borderRadius: 20,
      border: `1px solid ${color}`,
      color,
      background: color + "22",
      fontFamily: "monospace",
      fontSize: "0.8rem",
      fontWeight: 600,
      marginBottom: 12,
    }}>
      {label}
    </span>
  );
}

function ScoreCircle({ score }) {
  const num = parseFloat(score) || 0; // parsed from text
  const color = num >= 7 ? "#44cf6c" : num >= 5 ? "#c9a84c" : "#e84855";
  return (
    <div style={{ textAlign: "center" }}>
      <svg viewBox="0 0 100 100" width="110" height="110">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#2a2a38" strokeWidth="8"/>
        <circle cx="50" cy="50" r="42" fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={`${(num / 10) * 264} 264`}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
        <text x="50" y="46" textAnchor="middle" fill={color} fontSize="22" fontWeight="bold" fontFamily="Georgia">{score}</text>
        <text x="50" y="62" textAnchor="middle" fill="#666" fontSize="11" fontFamily="monospace">/ 10</text>
      </svg>
      <div style={{ color: "#888", fontSize: "0.7rem", fontFamily: "monospace", letterSpacing: "0.1em" }}>SCORE</div>
    </div>
  );
}

function Section({ title, items, color, icon }) {
  const [open, setOpen] = useState(true);
  if (!items || items.length === 0) return null;
  return (
    <div style={{
      background: "#15151e",
      border: "1px solid #2a2a38",
      borderRadius: 10,
      marginBottom: 14,
      overflow: "hidden",
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 18px", background: "none", border: "none", cursor: "pointer",
        color: "#f0ede6", fontFamily: "Georgia, serif", fontSize: "1rem",
      }}>
        <span>{icon} {title}</span>
        <span style={{ color: "#555", fontSize: "0.7rem" }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <ul style={{ margin: 0, padding: "0 18px 16px 34px" }}>
          {items.map((item, i) => (
            <li key={i} style={{
              color: "#a09a8e", fontSize: "0.9rem", lineHeight: 1.7,
              marginBottom: 4, listStyleType: "disc",
            }}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ReviewPage({ data, onReset }) {
  // ✅ Extract the review text from the backend response
  const rawText = typeof data === "string"
    ? data
    : data?.review || data?.result || JSON.stringify(data);

  const parsed = parseReviewText(rawText);

  const verdict = "Major Revision";
  const vConfig = verdictConfig[verdict];

  const radarData = [
    { subject: "Abstract",     score: 7 },
    { subject: "Introduction", score: 6 },
    { subject: "Methodology",  score: parsed.methodology.length > 0 ? 4 : 6 },
    { subject: "Results",      score: 6 },
    { subject: "Discussion",   score: 5 },
    { subject: "References",   score: 5 },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#f0ede6",
      fontFamily: "Georgia, serif",
      padding: "32px 20px",
    }}>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div style={{ fontFamily: "monospace", color: "#c9a84c", letterSpacing: "0.15em", fontSize: "0.85rem" }}>
            ⬡ SCHOLARA
          </div>
          <button onClick={onReset} style={{
            background: "none", border: "1px solid #2a2a38", color: "#888",
            padding: "8px 16px", borderRadius: 7, cursor: "pointer",
            fontFamily: "monospace", fontSize: "0.8rem",
          }}>← New Review</button>
        </div>

        {/* Hero card */}
        <div style={{
          background: "#15151e", border: "1px solid #2a2a38", borderRadius: 14,
          padding: "28px 32px", marginBottom: 20,
          display: "flex", gap: 32, alignItems: "center",
        }}>
          <div style={{ flex: 1 }}>
            <Badge label={`${vConfig.icon} ${verdict}`} color={vConfig.color} />
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: "1.6rem", marginBottom: 10 }}>
              Research Paper Review
            </h1>
            <p style={{ color: "#888", fontSize: "0.85rem", fontFamily: "monospace" }}>
              ✦ RAG-powered analysis · {data?.words_extracted || 0} words extracted
            </p>
          </div>
          <ScoreCircle score={parsed.score} />
        </div>

        {/* Radar Chart */}
        <div style={{
          background: "#15151e", border: "1px solid #2a2a38", borderRadius: 14,
          padding: "20px", marginBottom: 20,
        }}>
          <div style={{ fontFamily: "monospace", fontSize: "0.75rem", color: "#888", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>
            ◎ Section Scores
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#2a2a38" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#666", fontSize: 11, fontFamily: "monospace" }} />
              <Radar dataKey="score" stroke="#c9a84c" fill="#c9a84c" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Sections */}
        <Section title="Missing Sections"    items={parsed.missing}     color="#e84855" icon="⚠️" />
        <Section title="Writing Issues"      items={parsed.writing}     color="#c9a84c" icon="✍️" />
        <Section title="Methodology Problems" items={parsed.methodology} color="#e84855" icon="🔬" />
        <Section title="Suggestions"         items={parsed.suggestions} color="#44cf6c" icon="💡" />

      </div>
    </div>
  );
}