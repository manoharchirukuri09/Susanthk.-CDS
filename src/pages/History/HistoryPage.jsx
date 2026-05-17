import React, { useState } from "react";
import { useLedger, fmt, calcRow } from "../../context/LedgerContext";
import { useExport } from "../../hooks/useExport";
import "./HistoryPage.css";

export default function HistoryPage() {
  const { sessions } = useLedger();
  const { downloadExcel } = useExport();
  const [expanded, setExpanded] = useState(null);

  if (sessions.length === 0) {
    return (
      <div className="page-enter history-empty">
        <div className="empty-icon">🕘</div>
        <h2>No sessions yet</h2>
        <p>Go to the Ledger page, fill in your data, and click "Save Session" to record a snapshot here.</p>
      </div>
    );
  }

  return (
    <div className="page-enter history-page">
      <div className="history-header">
        <p className="history-count">{sessions.length} saved session{sessions.length !== 1 ? "s" : ""}</p>
      </div>

      <div className="session-cards">
        {sessions.map((s, idx) => (
          <div key={s.id} className="session-card card">
            <div className="sc-head" onClick={() => setExpanded(expanded === s.id ? null : s.id)}>
              <div className="sc-meta">
                <span className="sc-num">#{sessions.length - idx}</span>
                <div>
                  <p className="sc-date">{s.date}</p>
                  <p className="sc-rows">{s.rowCount} rows</p>
                </div>
              </div>
              <div className="sc-totals">
                <div className="sc-tot">
                  <span className="sc-tot-label">Prices</span>
                  <span className="sc-tot-val mono text-blue">{fmt(s.totals.prices)}</span>
                </div>
                <div className="sc-tot">
                  <span className="sc-tot-label">M Price</span>
                  <span className="sc-tot-val mono text-amber">{fmt(s.totals.mPrice)}</span>
                </div>
                <div className="sc-tot">
                  <span className="sc-tot-label">Final</span>
                  <span className={`sc-tot-val mono ${s.totals.final >= 0 ? "text-green" : "text-red"}`}>
                    {fmt(s.totals.final)}
                  </span>
                </div>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={(e) => { e.stopPropagation(); downloadExcel(s.rows, s.totals, `session_${idx+1}`); }}
                >
                  ⬇ Excel
                </button>
                <span className="expand-icon">{expanded === s.id ? "▲" : "▼"}</span>
              </div>
            </div>

            {expanded === s.id && (
              <div className="sc-detail">
                <div className="mini-table-wrap">
                  <table className="mini-table">
                    <thead>
                      <tr>
                        <th>#</th><th>Items</th><th>Quality</th>
                        <th>C Price</th><th>Load</th><th>Unload</th>
                        <th>Value</th><th>Prices</th><th>M</th>
                        <th>M Price</th><th>Final</th>
                      </tr>
                    </thead>
                    <tbody>
                      {s.rows.map((row, i) => {
                        const c = calcRow(row);
                        return (
                          <tr key={row.id}>
                            <td>{i+1}</td>
                            <td>{row.items || "—"}</td>
                            <td>{row.quality || "—"}</td>
                            <td className="r">{row.cPrice || "—"}</td>
                            <td className="r">{row.load || "—"}</td>
                            <td className="r">{row.unload || "—"}</td>
                            <td className={`r ${c.value >= 0 ? "text-green" : "text-red"}`}>{fmt(c.value)}</td>
                            <td className="r text-blue">{fmt(c.prices)}</td>
                            <td className="r">{row.m || "—"}</td>
                            <td className="r text-amber">{fmt(c.mPrice)}</td>
                            <td className={`r ${c.final >= 0 ? "text-green" : "text-red"}`}>{fmt(c.final)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
