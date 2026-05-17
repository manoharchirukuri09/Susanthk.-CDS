import React, { useState } from "react";
import "./SettingsPage.css";

export default function SettingsPage() {
  const [locale, setLocale] = useState("en-IN");
  const [decimals, setDecimals] = useState("2");
  const [filename, setFilename] = useState("calculation_report");

  return (
    <div className="page-enter settings-page">
      <div className="settings-section card">
        <h2 className="section-title">Export Settings</h2>

        <div className="field-group">
          <label className="field-label">Default Filename</label>
          <input
            className="input"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            placeholder="calculation_report"
          />
          <p className="field-hint">Used as the base name when exporting Excel files.</p>
        </div>

        <div className="field-group">
          <label className="field-label">Decimal Places</label>
          <select className="input" value={decimals} onChange={(e) => setDecimals(e.target.value)}>
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div>
      </div>

      <div className="settings-section card">
        <h2 className="section-title">Display Settings</h2>

        <div className="field-group">
          <label className="field-label">Number Locale</label>
          <select className="input" value={locale} onChange={(e) => setLocale(e.target.value)}>
            <option value="en-IN">en-IN (Indian)</option>
            <option value="en-US">en-US (US)</option>
            <option value="en-GB">en-GB (UK)</option>
          </select>
          <p className="field-hint">Controls how numbers are formatted (e.g. 1,00,000 vs 100,000).</p>
        </div>
      </div>

      <div className="settings-section card">
        <h2 className="section-title">About</h2>
        <div className="about-grid">
          <div className="about-row">
            <span className="about-key">App</span>
            <span className="about-val">Calculation Ledger</span>
          </div>
          <div className="about-row">
            <span className="about-key">Version</span>
            <span className="about-val mono">1.0.0</span>
          </div>
          <div className="about-row">
            <span className="about-key">Framework</span>
            <span className="about-val mono">React 18</span>
          </div>
          <div className="about-row">
            <span className="about-key">Excel Export</span>
            <span className="about-val mono">SheetJS (xlsx)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
