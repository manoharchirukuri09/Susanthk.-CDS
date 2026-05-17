import React from "react";
import { useLedger, calcRow, fmt } from "../../context/LedgerContext";
import "./LedgerTable.css";

export default function LedgerTable() {
  const { rows, totals, updateRow, deleteRow } = useLedger();

  return (
    <div className="table-wrap">
      <table className="ledger-table">
        <thead>
          <tr>
            <th className="col-sno">#</th>
            <th className="col-text">Items</th>
            <th className="col-text">Quality</th>
            <th className="col-num">C Price</th>
            <th className="col-num">Load</th>
            <th className="col-num">Unload</th>
            <th className="col-computed">Value</th>
            <th className="col-computed">Prices</th>
            <th className="col-num">M</th>
            <th className="col-computed">M Price</th>
            <th className="col-computed col-final">Final</th>
            <th className="col-action"></th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={12} className="empty-row">
                No rows. Click "Add Row" to begin entering data.
              </td>
            </tr>
          )}

          {rows.map((row, idx) => {
            const c = calcRow(row);
            return (
              <tr key={row.id} className="data-row">
                <td className="cell-sno">{idx + 1}</td>

                <td>
                  <input
                    className="cell-input"
                    value={row.items}
                    onChange={(e) => updateRow(row.id, "items", e.target.value)}
                    placeholder="Item name"
                  />
                </td>

                <td>
                  <input
                    className="cell-input"
                    value={row.quality}
                    onChange={(e) => updateRow(row.id, "quality", e.target.value)}
                    placeholder="Quality"
                  />
                </td>

                <td>
                  <input
                    className="cell-input num"
                    type="number"
                    value={row.cPrice}
                    onChange={(e) => updateRow(row.id, "cPrice", e.target.value)}
                    placeholder="0"
                  />
                </td>

                <td>
                  <input
                    className="cell-input num"
                    type="number"
                    value={row.load}
                    onChange={(e) => updateRow(row.id, "load", e.target.value)}
                    placeholder="0"
                  />
                </td>

                <td>
                  <input
                    className="cell-input num"
                    type="number"
                    value={row.unload}
                    onChange={(e) => updateRow(row.id, "unload", e.target.value)}
                    placeholder="0"
                  />
                </td>

                <td className={`cell-computed ${c.value >= 0 ? "pos" : "neg"}`}>
                  {fmt(c.value)}
                </td>

                <td className="cell-computed blue">{fmt(c.prices)}</td>

                <td>
                  <input
                    className="cell-input num"
                    type="number"
                    value={row.m}
                    onChange={(e) => updateRow(row.id, "m", e.target.value)}
                    placeholder="0"
                  />
                </td>

                <td className="cell-computed amber">{fmt(c.mPrice)}</td>

                <td className={`cell-computed final ${c.final >= 0 ? "pos" : "neg"}`}>
                  {fmt(c.final)}
                </td>

                <td className="cell-del">
                  <button
                    className="del-btn"
                    onClick={() => deleteRow(row.id)}
                    title="Delete row"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>

        {rows.length > 0 && (
          <tfoot>
            <tr className="totals-row">
              <td colSpan={6} className="totals-label">TOTALS</td>
              <td className={`totals-val ${totals.value >= 0 ? "pos" : "neg"}`}>
                {fmt(totals.value)}
              </td>
              <td className="totals-val blue">{fmt(totals.prices)}</td>
              <td></td>
              <td className="totals-val amber">{fmt(totals.mPrice)}</td>
              <td className={`totals-val final ${totals.final >= 0 ? "pos" : "neg"}`}>
                {fmt(totals.final)}
              </td>
              <td></td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
