import React from "react";
import "./Sidebar.css";

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: "⬛" },
  { key: "ledger",    label: "Ledger",    icon: "📋" },
  { key: "history",   label: "History",   icon: "🕘" },
  { key: "settings",  label: "Settings",  icon: "⚙️" },
];

export default function Sidebar({ activePage, onNavigate, isOpen, onToggle }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
      <div className="sidebar-logo">
        <div className="logo-mark">Σ</div>
        {isOpen && <span className="logo-text">CalcLedger</span>}
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            className={`nav-item ${activePage === item.key ? "active" : ""}`}
            onClick={() => onNavigate(item.key)}
            title={!isOpen ? item.label : undefined}
          >
            <span className="nav-icon">{item.icon}</span>
            {isOpen && <span className="nav-label">{item.label}</span>}
            {isOpen && activePage === item.key && <span className="nav-dot" />}
          </button>
        ))}
      </nav>

      <button className="sidebar-toggle" onClick={onToggle} title="Toggle sidebar">
        {isOpen ? "◀" : "▶"}
      </button>
    </aside>
  );
}
