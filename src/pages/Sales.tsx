import { useEffect, useState, useCallback } from "react";
import pb from "../lib/pb";
import { usd, fullDate } from "../lib/format";

interface Sale {
  id: string;
  business_id: string;
  product_name: string;
  quantity: number;
  total_usd: number;
  total_zig: number;
  payment_method: string;
  employee_name: string;
  paynow_reference: string;
  created: string;
}

interface BusinessOption { business_id: string; name: string }

const PAGE_SIZE = 25;

export default function Sales() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);

  const [businesses, setBusinesses] = useState<BusinessOption[]>([]);
  const [filterBiz, setFilterBiz] = useState("");
  const [filterMethod, setFilterMethod] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  useEffect(() => {
    pb.collection("businesses")
      .getFullList({ fields: "business_id,name", sort: "name" })
      .then((res) => setBusinesses(res as unknown as BusinessOption[]));
  }, []);

  const loadSales = useCallback(async () => {
    setLoading(true);
    try {
      const filters: string[] = [];
      if (filterBiz) filters.push(`business_id = "${filterBiz}"`);
      if (filterMethod) filters.push(`payment_method = "${filterMethod}"`);
      if (dateFrom) filters.push(`created >= "${dateFrom}"`);
      if (dateTo) filters.push(`created <= "${dateTo} 23:59:59"`);

      const result = await pb.collection("sales").getList(page, PAGE_SIZE, {
        sort: "-created",
        filter: filters.join(" && "),
      });

      setSales(result.items as unknown as Sale[]);
      setTotalPages(result.totalPages);
      setTotalItems(result.totalItems);
    } catch (err) {
      console.error("Failed to load sales:", err);
    } finally {
      setLoading(false);
    }
  }, [page, filterBiz, filterMethod, dateFrom, dateTo]);

  useEffect(() => {
    loadSales();
  }, [loadSales]);

  const clearFilters = () => {
    setFilterBiz("");
    setFilterMethod("");
    setDateFrom("");
    setDateTo("");
    setPage(1);
  };

  const totalRevenue = sales.reduce((s, sale) => s + (sale.total_usd || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Sales</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {totalItems.toLocaleString()} total sales across all businesses
          </p>
        </div>
        <div className="text-right">
          <div className="text-gray-500 text-[11px] uppercase tracking-wider">Page Revenue</div>
          <div className="text-emerald-400 text-lg font-bold">{usd(totalRevenue)}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 rounded-2xl p-4">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="block text-gray-500 text-[10px] uppercase tracking-wider mb-1">Business</label>
            <select
              value={filterBiz}
              onChange={(e) => { setFilterBiz(e.target.value); setPage(1); }}
              className="bg-gray-800 text-gray-300 text-sm rounded-lg px-3 py-2 border border-gray-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="">All businesses</option>
              {businesses.map((b) => (
                <option key={b.business_id} value={b.business_id}>{b.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-500 text-[10px] uppercase tracking-wider mb-1">Payment</label>
            <select
              value={filterMethod}
              onChange={(e) => { setFilterMethod(e.target.value); setPage(1); }}
              className="bg-gray-800 text-gray-300 text-sm rounded-lg px-3 py-2 border border-gray-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="">All methods</option>
              {["cash_usd", "cash_zig", "ecocash", "onemoney", "innbucks", "omari", "swipe", "bank"].map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-500 text-[10px] uppercase tracking-wider mb-1">From</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => { setDateFrom(e.target.value); setPage(1); }}
              className="bg-gray-800 text-gray-300 text-sm rounded-lg px-3 py-2 border border-gray-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-500 text-[10px] uppercase tracking-wider mb-1">To</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => { setDateTo(e.target.value); setPage(1); }}
              className="bg-gray-800 text-gray-300 text-sm rounded-lg px-3 py-2 border border-gray-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          {(filterBiz || filterMethod || dateFrom || dateTo) && (
            <button
              onClick={clearFilters}
              className="text-gray-400 hover:text-red-400 text-sm font-medium px-3 py-2 transition"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-900 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-emerald-500 border-t-transparent" />
          </div>
        ) : sales.length === 0 ? (
          <div className="p-10 text-center text-gray-600 text-sm">No sales match your filters.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 text-[11px] uppercase tracking-wider border-b border-gray-800">
                  <th className="text-left px-5 py-3 font-medium">Product</th>
                  <th className="text-left px-5 py-3 font-medium">Qty</th>
                  <th className="text-left px-5 py-3 font-medium">USD</th>
                  <th className="text-left px-5 py-3 font-medium">ZiG</th>
                  <th className="text-left px-5 py-3 font-medium">Method</th>
                  <th className="text-left px-5 py-3 font-medium">Employee</th>
                  <th className="text-left px-5 py-3 font-medium">Paynow Ref</th>
                  <th className="text-right px-5 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50">
                {sales.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-800/30">
                    <td className="px-5 py-3 text-white">{s.product_name || "—"}</td>
                    <td className="px-5 py-3 text-gray-400">{s.quantity || 1}</td>
                    <td className="px-5 py-3 text-emerald-400 font-medium">{usd(s.total_usd)}</td>
                    <td className="px-5 py-3 text-gray-400">{s.total_zig ? s.total_zig.toFixed(2) : "—"}</td>
                    <td className="px-5 py-3">
                      <span className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded text-xs">{s.payment_method}</span>
                    </td>
                    <td className="px-5 py-3 text-gray-400">{s.employee_name || "—"}</td>
                    <td className="px-5 py-3 text-gray-500 font-mono text-xs">{s.paynow_reference || "—"}</td>
                    <td className="px-5 py-3 text-gray-500 text-right text-xs">{fullDate(s.created)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-800">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="text-gray-400 hover:text-white disabled:opacity-30 text-sm font-medium transition"
            >
              Previous
            </button>
            <span className="text-gray-500 text-xs">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="text-gray-400 hover:text-white disabled:opacity-30 text-sm font-medium transition"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
