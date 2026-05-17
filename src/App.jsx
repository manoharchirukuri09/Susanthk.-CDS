import React, { useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import Dashboard from "./pages/Dashboard/Dashboard";
import LedgerPage from "./pages/Ledger/LedgerPage";
import HistoryPage from "./pages/History/HistoryPage";
import SettingsPage from "./pages/Settings/SettingsPage";
import { LedgerProvider } from "./context/LedgerContext";
import "./styles/global.css";

const PAGES = {
  dashboard: Dashboard,
  ledger: LedgerPage,
  history: HistoryPage,
  settings: SettingsPage,
};

export default function App() {
  const [activePage, setActivePage] = useState("ledger");
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 768);

  const handleNavigate = (page) => {
    setActivePage(page);
    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  };

  const PageComponent = PAGES[activePage];

  return (
    <LedgerProvider>
      <div className={`app-shell ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
        <div 
          className={`mobile-overlay ${sidebarOpen ? "show" : ""}`} 
          onClick={() => setSidebarOpen(false)} 
        />
        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigate}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen((p) => !p)}
        />
        <div className="main-area">
          <Header
            activePage={activePage}
            onMenuToggle={() => setSidebarOpen((p) => !p)}
          />
          <main className="page-content">
            <PageComponent />
          </main>
        </div>
      </div>
    </LedgerProvider>
  );
}
