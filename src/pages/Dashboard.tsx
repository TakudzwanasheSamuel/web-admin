import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import pb from "../lib/pb";
import { usd, ago } from "../lib/format";

interface Stats {
  totalBusinesses: number;
  totalSalesToday: number;
  revenueToday: number;
  revenueWeek: number;
  activeEmployees: number;
  totalProducts: number;
}

interface DayRevenue { day: string; revenue: number }
interface MethodSplit { name: string; value: number }
interface RecentSale {
  id: string;
  product_name: string;
  total_usd: number;
  payment_method: string;
  employee_name: string;
  created: string;
  business_id: string;
}

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"];

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [dailyRevenue, setDailyRevenue] = useState<DayRevenue[]>([]);
  const [methodSplit, setMethodSplit] = useState<MethodSplit[]>([]);
  const [recentSales, setRecentSales] = useState<RecentSale[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const weekAgo = new Date(Date.now() - 7 * 86_400_000).toISOString().slice(0, 10);

      const [businesses, employees, products, salesToday, salesWeek, recentResult] =
        await Promise.all([
          pb.collection("businesses").getList(1, 1, {}),
          pb.collection("employees").getList(1, 1, { filter: `active = true` }),
          pb.collection("products").getList(1, 1, {}),
          pb.collection("sales").getList(1, 1, { filter: `created >= "${today}"` }),
          pb.collection("sales").getFullList({ filter: `created >= "${weekAgo}"` }),
          pb.collection("sales").getList(1, 10, { sort: "-created" }),
        ]);

      const revToday = salesWeek
        .filter((s) => (s.created as string)?.startsWith(today))
        .reduce((sum, s) => sum + ((s.total_usd as number) || 0), 0);

      const revWeek = salesWeek.reduce(
        (sum, s) => sum + ((s.total_usd as number) || 0),
        0,
      );

      setStats({
        totalBusinesses: businesses.totalItems,
        totalSalesToday: salesToday.totalItems,
        revenueToday: revToday,
        revenueWeek: revWeek,
        activeEmployees: employees.totalItems,
        totalProducts: products.totalItems,
      });

      // Daily revenue for bar chart
      const dayMap: Record<string, number> = {};
      for (let i = 6; i >= 0; i--) {
        const d = new Date(Date.now() - i * 86_400_000);
        dayMap[d.toISOString().slice(0, 10)] = 0;
      }
      for (const s of salesWeek) {
        const d = (s.created as string)?.slice(0, 10);
        if (d && dayMap[d] !== undefined) {
          dayMap[d] += (s.total_usd as number) || 0;
        }
      }
      setDailyRevenue(
        Object.entries(dayMap).map(([day, revenue]) => ({
          day: new Date(day).toLocaleDateString("en-ZW", { weekday: "short" }),
          revenue: +revenue.toFixed(2),
        })),
      );

      // Payment method split
      const methodMap: Record<string, number> = {};
      for (const s of salesWeek) {
        const m = (s.payment_method as string) || "unknown";
        methodMap[m] = (methodMap[m] || 0) + ((s.total_usd as number) || 0);
      }
      setMethodSplit(
        Object.entries(methodMap)
          .map(([name, value]) => ({ name, value: +value.toFixed(2) }))
          .sort((a, b) => b.value - a.value),
      );

      setRecentSales(recentResult.items as unknown as RecentSale[]);
    } catch (err) {
      console.error("Dashboard load error:", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-0.5">
          Overview of all KeyStone BI activity
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { label: "Businesses", value: stats?.totalBusinesses ?? 0, color: "text-emerald-400" },
          { label: "Sales Today", value: stats?.totalSalesToday ?? 0, color: "text-blue-400" },
          { label: "Revenue Today", value: usd(stats?.revenueToday), color: "text-emerald-400" },
          { label: "Revenue (7d)", value: usd(stats?.revenueWeek), color: "text-yellow-400" },
          { label: "Employees", value: stats?.activeEmployees ?? 0, color: "text-purple-400" },
          { label: "Products", value: stats?.totalProducts ?? 0, color: "text-cyan-400" },
        ].map((card) => (
          <div key={card.label} className="bg-gray-900 rounded-2xl p-4">
            <div className="text-gray-500 text-[11px] uppercase tracking-wider">
              {card.label}
            </div>
            <div className={`text-2xl font-bold mt-1 ${card.color}`}>
              {card.value}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue bar chart */}
        <div className="lg:col-span-2 bg-gray-900 rounded-2xl p-5">
          <h2 className="text-white text-sm font-semibold mb-4">
            Revenue — Last 7 Days
          </h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={dailyRevenue}>
              <XAxis dataKey="day" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#1f2937", border: "none", borderRadius: 12, color: "#fff" }}
                formatter={(v: number) => [usd(v), "Revenue"]}
              />
              <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Payment method pie */}
        <div className="bg-gray-900 rounded-2xl p-5">
          <h2 className="text-white text-sm font-semibold mb-4">
            Payment Methods
          </h2>
          {methodSplit.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={methodSplit}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={40}
                  paddingAngle={3}
                >
                  {methodSplit.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#1f2937", border: "none", borderRadius: 12, color: "#fff" }}
                  formatter={(v: number) => usd(v)}
                />
                <Legend
                  formatter={(value: string) => (
                    <span className="text-gray-400 text-xs">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-60 text-gray-600 text-sm">
              No sales data yet
            </div>
          )}
        </div>
      </div>

      {/* Recent sales */}
      <div className="bg-gray-900 rounded-2xl p-5">
        <h2 className="text-white text-sm font-semibold mb-4">Recent Sales</h2>
        {recentSales.length === 0 ? (
          <p className="text-gray-600 text-sm">No sales recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 text-[11px] uppercase tracking-wider border-b border-gray-800">
                  <th className="text-left pb-3 font-medium">Product</th>
                  <th className="text-left pb-3 font-medium">Amount</th>
                  <th className="text-left pb-3 font-medium">Method</th>
                  <th className="text-left pb-3 font-medium">Employee</th>
                  <th className="text-right pb-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50">
                {recentSales.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-800/30">
                    <td className="py-3 text-white">{s.product_name || "—"}</td>
                    <td className="py-3 text-emerald-400 font-medium">{usd(s.total_usd)}</td>
                    <td className="py-3 text-gray-400">
                      <span className="bg-gray-800 px-2 py-0.5 rounded text-xs">{s.payment_method}</span>
                    </td>
                    <td className="py-3 text-gray-400">{s.employee_name || "—"}</td>
                    <td className="py-3 text-gray-500 text-right text-xs">{ago(s.created)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
