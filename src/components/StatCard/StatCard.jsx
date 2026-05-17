import React from "react";
import "./StatCard.css";

export default function StatCard({ label, value, accent = "green", sub }) {
  return (
    <div className={`stat-card stat-${accent}`}>
      <p className="stat-label">{label}</p>
      <p className="stat-value mono">{value}</p>
      {sub && <p className="stat-sub">{sub}</p>}
    </div>
  );
}
