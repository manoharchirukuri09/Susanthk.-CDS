# Susanthk.-CDS
# Calculation Ledger — React App

## Project Structure

```
calculation-ledger/
├── public/
│   └── index.html
├── src/
│   ├── index.js                    # React entry point
│   ├── App.jsx                     # Root component — routing & layout
│   │
│   ├── styles/
│   │   └── global.css              # Design tokens, utility classes, resets
│   │
│   ├── context/
│   │   └── LedgerContext.jsx       # Global state (rows, totals, sessions)
│   │
│   ├── hooks/
│   │   └── useExport.js            # Excel download hook (SheetJS)
│   │
│   ├── components/
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.jsx         # Collapsible navigation sidebar
│   │   │   └── Sidebar.css
│   │   ├── Header/
│   │   │   ├── Header.jsx          # Top bar with title & date
│   │   │   └── Header.css
│   │   ├── StatCard/
│   │   │   ├── StatCard.jsx        # Reusable metric card
│   │   │   └── StatCard.css
│   │   ├── FormulaBar/
│   │   │   ├── FormulaBar.jsx      # Formula reference chips
│   │   │   └── FormulaBar.css
│   │   └── LedgerTable/
│   │       ├── LedgerTable.jsx     # Main editable calculation table
│   │       └── LedgerTable.css
│   │
│   └── pages/
│       ├── Dashboard/
│       │   ├── Dashboard.jsx       # Overview, stats, breakdown chart
│       │   └── Dashboard.css
│       ├── Ledger/
│       │   ├── LedgerPage.jsx      # Main data entry & calculation page
│       │   └── LedgerPage.css
│       ├── History/
│       │   ├── HistoryPage.jsx     # Saved sessions list + detail expand
│       │   └── HistoryPage.css
│       └── Settings/
│           ├── SettingsPage.jsx    # App preferences
│           └── SettingsPage.css
│
└── package.json
```

## Calculation Logic

| Column   | Formula              |
|----------|----------------------|
| Value    | Load − Unload        |
| Prices   | Value × C Price      |
| M Price  | Value × M            |
| Final    | Prices − M Price     |

## Getting Started

```bash
cd calculation-ledger
npm install
npm start
```

## Features
- Live auto-calculation as you type
- Collapsible sidebar navigation
- Dashboard with value breakdown bars
- Session saving & history with expand/collapse
- Excel export via SheetJS (xlsx)
- Dark theme with green/blue/amber color coding
