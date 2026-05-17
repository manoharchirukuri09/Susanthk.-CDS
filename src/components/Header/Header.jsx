import React from "react";
import "./Header.css";

const PAGE_META = {
  dashboard: { title: "Dashboard",  sub: "Overview & analytics" },
  ledger:    { title: "Ledger",     sub: "Enter & compute calculations" },
  history:   { title: "History",    sub: "Past saved sessions" },
  settings:  { title: "Settings",   sub: "App preferences" },
};

export default function Header({ activePage, onMenuToggle }) {
  const meta = PAGE_META[activePage] || {};
  const now = new Date().toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });

  return (
    <header className="header">
      <div className="header-left">
        <button className="btn-icon menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
          ☰
        </button>
        <div>
          <h1 className="header-title">{meta.title}</h1>
          <p className="header-sub">{meta.sub}</p>
        </div>
      </div>
      <div className="header-right">
        <span className="header-date">{now}</span>
        <div className="header-avatar">CL</div>
      </div>
    </header>
  );
}
