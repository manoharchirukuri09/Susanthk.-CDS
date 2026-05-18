import * as XLSX from "xlsx";
import { calcRow } from "../context/LedgerContext";

export function useExport() {
  const downloadExcel = (rows, totals, defaultFilename = "calculation_report") => {
    const filename = window.prompt("Enter file name:", defaultFilename);
    if (!filename) return;

    const data = rows.map((row, i) => {
      const c = calcRow(row);
      return {
        "S.No":    i + 1,
        "Items":   row.items   || "",
        "Quality": row.quality || "",
        "C Price": parseFloat(row.cPrice)  || 0,
        "Load":    parseFloat(row.load)    || 0,
        "Unload":  parseFloat(row.unload)  || 0,
        "Value":   +c.value.toFixed(2),
        "Prices":  +c.prices.toFixed(2),
        "M":       parseFloat(row.m)       || 0,
        "M Price": +c.mPrice.toFixed(2),
        "Final":   +c.final.toFixed(2),
      };
    });

    // Totals row
    data.push({
      "S.No":    "",
      "Items":   "── TOTAL ──",
      "Quality": "",
      "C Price": "",
      "Load":    "",
      "Unload":  "",
      "Value":   +totals.value.toFixed(2),
      "Prices":  +totals.prices.toFixed(2),
      "M":       "",
      "M Price": +totals.mPrice.toFixed(2),
      "Final":   +totals.final.toFixed(2),
    });

    const ws = XLSX.utils.json_to_sheet(data);

    // Column widths
    ws["!cols"] = [
      { wch: 6 }, { wch: 22 }, { wch: 12 }, { wch: 10 },
      { wch: 10 }, { wch: 10 }, { wch: 12 }, { wch: 14 },
      { wch: 8 }, { wch: 14 }, { wch: 14 },
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Ledger");
    XLSX.writeFile(wb, `${filename}.xlsx`);
  };

  return { downloadExcel };
}
