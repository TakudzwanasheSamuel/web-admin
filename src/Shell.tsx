import { useState } from "react";
import pb from "./lib/pb";
import Dashboard from "./pages/Dashboard";
import Businesses from "./pages/Businesses";
import Sales from "./pages/Sales";
import Employees from "./pages/Employees";
import System from "./pages/System";

type Page = "dashboard" | "businesses" | "sales" | "employees" | "system";

const NAV: { id: Page; label: string; icon: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "businesses", label: "Businesses", icon: "🏪" },
  { id: "sales", label: "Sales", icon: "💰" },
  { id: "employees", label: "Employees", icon: "👥" },
  { id: "system", label: "System", icon: "⚙️" },
];

const PAGES: Record<Page, React.FC> = {
  dashboard: Dashboard,
  businesses: Businesses,
  sales: Sales,
  employees: Employees,
  system: System,
};

export default function Shell() {
  const [page, setPage] = useState<Page>("dashboard");
  const PageComponent = PAGES[page];

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <aside className="w-56 bg-gray-900 border-r border-gray-800 flex flex-col shrink-0">
        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <span className="text-white text-sm font-black">K</span>
            </div>
            <div>
              <div className="text-white text-sm font-bold leading-tight">KeyStone BI</div>
              <div className="text-gray-500 text-[10px] uppercase tracking-wider">Admin</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                page === item.id
                  ? "bg-emerald-600/20 text-emerald-400"
                  : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-800">
          <button
            onClick={() => pb.authStore.clear()}
            className="w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-800 hover:text-red-400 transition"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-gray-950 p-6">
        <PageComponent />
      </main>
    </div>
  );
}
