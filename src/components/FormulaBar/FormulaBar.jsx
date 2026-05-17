import React from "react";
import "./FormulaBar.css";

const FORMULAS = [
  { label: "Value",   formula: "Load − Unload",           color: "green" },
  { label: "Prices",  formula: "Value × C Price",          color: "blue" },
  { label: "M Price", formula: "Value × M",                color: "amber" },
  { label: "Final",   formula: "Prices − M Price",         color: "teal" },
];

export default function FormulaBar() {
  return (
    <div className="formula-bar">
      {FORMULAS.map((f) => (
        <div key={f.label} className={`formula-chip chip-${f.color}`}>
          <span className="chip-label">{f.label}</span>
          <span className="chip-eq">=</span>
          <span className="chip-formula">{f.formula}</span>
        </div>
      ))}
    </div>
  );
}
