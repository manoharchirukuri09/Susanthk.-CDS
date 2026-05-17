import React from "react";
import { useLedger, fmt } from "../../context/LedgerContext";
import LedgerTable from "../../components/LedgerTable/LedgerTable";
import FormulaBar from "../../components/FormulaBar/FormulaBar";
import StatCard from "../../components/StatCard/StatCard";
import { useExport } from "../../hooks/useExport";
import "./LedgerPage.css";

export default function LedgerPage() {
  const { rows, totals, addRow, clearRows, saveSession } = useLedger();
  const { downloadExcel } = useExport();

  const handleSave = () => {
    saveSession();
    alert("Session saved to History!");
  };

  return (
    <div className="page-enter ledger-page">
      <div className="ledger-stats">
        <StatCard label="Total Value"   value={fmt(totals.value)}  accent={totals.value >= 0 ? "green" : "red"} />
        <StatCard label="Total Prices"  value={fmt(totals.prices)} accent="blue" />
        <StatCard label="Total M Price" value={fmt(totals.mPrice)} accent="amber" />
        <StatCard label="Grand Final"   value={fmt(totals.final)}  accent={totals.final >= 0 ? "green" : "red"} />
        <StatCard label="Rows"          value={rows.length}        accent="teal" />
      </div>

      <FormulaBar />

      <div className="ledger-toolbar">
        <div className="toolbar-left">
          <button className="btn btn-primary" onClick={addRow}>+ Add Row</button>
          <button className="btn btn-ghost" onClick={clearRows}>Clear All</button>
        </div>
        <div className="toolbar-right">
          <button className="btn btn-secondary" onClick={handleSave}>💾 Save Session</button>
          <button
            className="btn btn-primary"
            onClick={() => downloadExcel(rows, totals)}
          >
            ⬇ Export Excel
          </button>
        </div>
      </div>

      <LedgerTable />

      <p className="ledger-hint">
        Enter <strong>Load</strong>, <strong>Unload</strong>, <strong>C Price</strong>, and <strong>M</strong> — all other columns compute automatically.
      </p>
    </div>
  );
}
