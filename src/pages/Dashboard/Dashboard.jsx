import React from "react";
import { useLedger, fmt, calcRow } from "../../context/LedgerContext";
import StatCard from "../../components/StatCard/StatCard";
import "./Dashboard.css";

export default function Dashboard() {
  const { rows, totals, sessions } = useLedger();

  const filledRows = rows.filter((r) => r.items || r.load || r.unload);
  const topItem = [...rows]
    .filter((r) => r.items)
    .sort((a, b) => calcRow(b).final - calcRow(a).final)[0];

  return (
    <div className="page-enter dashboard-page">
      <div className="stats-grid">
        <StatCard label="Grand Final"  value={fmt(totals.final)}  accent={totals.final >= 0 ? "green" : "red"} sub="Prices − M Price" />
        <StatCard label="Total Prices" value={fmt(totals.prices)} accent="blue"  sub="Value × C Price" />
        <StatCard label="Total M Price" value={fmt(totals.mPrice)} accent="amber" sub="Value × M" />
        <StatCard label="Total Value"  value={fmt(totals.value)}  accent="teal"  sub="Load − Unload" />
      </div>

      <div className="dash-row">
        <div className="card dash-summary">
          <h2 className="card-heading">Session Summary</h2>
          <div className="summary-list">
            <div className="summary-item">
              <span className="summary-key">Total Rows</span>
              <span className="summary-val mono">{rows.length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-key">Filled Rows</span>
              <span className="summary-val mono">{filledRows.length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-key">Saved Sessions</span>
              <span className="summary-val mono">{sessions.length}</span>
            </div>
            {topItem && (
              <div className="summary-item">
                <span className="summary-key">Top Item</span>
                <span className="summary-val">{topItem.items}</span>
              </div>
            )}
          </div>
        </div>

        <div className="card dash-breakdown">
          <h2 className="card-heading">Value Breakdown</h2>
          {rows.filter(r => r.items).length === 0 ? (
            <p className="no-data">No named rows yet. Go to Ledger to add data.</p>
          ) : (
            <div className="breakdown-list">
              {rows.filter(r => r.items).map((row, i) => {
                const c = calcRow(row);
                const pct = totals.final !== 0
                  ? Math.abs((c.final / totals.final) * 100).toFixed(1)
                  : 0;
                return (
                  <div key={row.id} className="breakdown-item">
                    <div className="breakdown-meta">
                      <span className="breakdown-name">{row.items}</span>
                      <span className={`breakdown-val mono ${c.final >= 0 ? "text-green" : "text-red"}`}>
                        {fmt(c.final)}
                      </span>
                    </div>
                    <div className="breakdown-bar-wrap">
                      <div
                        className={`breakdown-bar ${c.final >= 0 ? "bar-green" : "bar-red"}`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {sessions.length > 0 && (
        <div className="card">
          <h2 className="card-heading">Recent Sessions</h2>
          <div className="session-list">
            {sessions.slice(0, 5).map((s) => (
              <div key={s.id} className="session-item">
                <div>
                  <p className="session-date">{s.date}</p>
                  <p className="session-sub">{s.rowCount} rows</p>
                </div>
                <div className="session-vals">
                  <span className="mono text-blue">{fmt(s.totals.prices)}</span>
                  <span className={`mono ${s.totals.final >= 0 ? "text-green" : "text-red"}`}>
                    {fmt(s.totals.final)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
