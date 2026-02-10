import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Dashboard", subtitle: "Welcome to Apmosys Banking System" },
  "/create-customer": { title: "Create Customer", subtitle: "Register a new customer" },
  "/create-account": { title: "Create Account", subtitle: "Open a new bank account" },
  "/transactions": { title: "Transactions", subtitle: "Deposit, Withdraw & Transfer" },
  "/statement": { title: "Statement", subtitle: "View & download account statements" },
};

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const page = pageTitles[location.pathname] || { title: "Dashboard", subtitle: "" };

  return (
    <div className="min-h-screen bg-dark-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:ml-72">
        <TopBar
          onMenuClick={() => setSidebarOpen(true)}
          title={page.title}
          subtitle={page.subtitle}
        />
        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
