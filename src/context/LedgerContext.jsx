import React, { createContext, useContext, useState, useCallback } from "react";

const LedgerContext = createContext(null);

const newRow = (id) => ({
  id,
  items: "",
  quality: "",
  cPrice: "",
  load: "",
  unload: "",
  m: "",
});

export const calcRow = (row) => {
  const cp     = parseFloat(row.cPrice)  || 0;
  const load   = parseFloat(row.load)    || 0;
  const unload = parseFloat(row.unload)  || 0;
  const m      = parseFloat(row.m)       || 0;
  const value  = load - unload;
  const prices = value * cp;
  const mPrice = value * m;
  const final  = prices - mPrice;
  return { value, prices, mPrice, final };
};

export const fmt = (n, decimals = 2) =>
  Number.isFinite(n)
    ? n.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : "—";

let _nextId = 4;

export function LedgerProvider({ children }) {
  const [rows, setRows]       = useState([newRow(1), newRow(2), newRow(3)]);
  const [sessions, setSessions] = useState([]);

  const updateRow = useCallback((id, field, value) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  }, []);

  const addRow = useCallback(() => {
    setRows((prev) => [...prev, newRow(_nextId++)]);
  }, []);

  const deleteRow = useCallback((id) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const clearRows = useCallback(() => {
    _nextId = 2;
    setRows([newRow(1)]);
  }, []);

  const saveSession = useCallback(() => {
    const totals = rows.reduce(
      (acc, r) => {
        const c = calcRow(r);
        return {
          value:  acc.value  + c.value,
          prices: acc.prices + c.prices,
          mPrice: acc.mPrice + c.mPrice,
          final:  acc.final  + c.final,
        };
      },
      { value: 0, prices: 0, mPrice: 0, final: 0 }
    );
    const session = {
      id: Date.now(),
      date: new Date().toLocaleString("en-IN"),
      rowCount: rows.length,
      rows: JSON.parse(JSON.stringify(rows)),
      totals,
    };
    setSessions((prev) => [session, ...prev]);
    return session;
  }, [rows]);

  const totals = rows.reduce(
    (acc, r) => {
      const c = calcRow(r);
      return {
        value:  acc.value  + c.value,
        prices: acc.prices + c.prices,
        mPrice: acc.mPrice + c.mPrice,
        final:  acc.final  + c.final,
      };
    },
    { value: 0, prices: 0, mPrice: 0, final: 0 }
  );

  return (
    <LedgerContext.Provider
      value={{ rows, totals, updateRow, addRow, deleteRow, clearRows, saveSession, sessions }}
    >
      {children}
    </LedgerContext.Provider>
  );
}

export function useLedger() {
  const ctx = useContext(LedgerContext);
  if (!ctx) throw new Error("useLedger must be used within LedgerProvider");
  return ctx;
}
