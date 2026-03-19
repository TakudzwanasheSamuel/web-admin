import { useEffect, useState } from "react";
import pb from "../lib/pb";
import { fullDate } from "../lib/format";

interface Business {
  id: string;
  business_id: string;
  name: string;
  join_code: string;
  created: string;
}

interface BizDetail {
  biz: Business;
  employeeCount: number;
  saleCount: number;
}

export default function Businesses() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [selected, setSelected] = useState<BizDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pb.collection("businesses")
      .getFullList({ sort: "-created" })
      .then((res) => setBusinesses(res as unknown as Business[]))
      .finally(() => setLoading(false));
  }, []);

  const selectBiz = async (biz: Business) => {
    const [emps, sales] = await Promise.all([
      pb.collection("employees").getList(1, 1, { filter: `business_id = "${biz.business_id}"` }),
      pb.collection("sales").getList(1, 1, { filter: `business_id = "${biz.business_id}"` }),
    ]);
    setSelected({ biz, employeeCount: emps.totalItems, saleCount: sales.totalItems });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Businesses</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            All registered businesses using KeyStone BI
          </p>
        </div>
        <span className="bg-gray-800 text-gray-300 text-sm font-medium px-3 py-1.5 rounded-lg">
          {businesses.length} total
        </span>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-emerald-500 border-t-transparent" />
        </div>
      ) : businesses.length === 0 ? (
        <div className="bg-gray-900 rounded-2xl p-10 text-center">
          <p className="text-gray-500">No businesses registered yet.</p>
          <p className="text-gray-600 text-sm mt-1">
            Businesses appear here when users create accounts in the app.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* List */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden">
            <div className="divide-y divide-gray-800/50">
              {businesses.map((biz) => (
                <button
                  key={biz.id}
                  onClick={() => selectBiz(biz)}
                  className={`w-full text-left px-5 py-4 hover:bg-gray-800/40 transition ${
                    selected?.biz.id === biz.id ? "bg-gray-800/40" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium">{biz.name}</div>
                      <div className="text-gray-500 text-xs mt-0.5">
                        Code: <span className="text-emerald-400 font-mono font-bold">{biz.join_code}</span>
                      </div>
                    </div>
                    <div className="text-gray-600 text-xs">{fullDate(biz.created)}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Detail panel */}
          {selected ? (
            <div className="bg-gray-900 rounded-2xl p-6 space-y-5">
              <h2 className="text-xl font-bold text-white">{selected.biz.name}</h2>

              <div className="grid grid-cols-2 gap-3">
                <InfoCard label="Business ID" value={selected.biz.business_id} mono />
                <InfoCard label="Join Code" value={selected.biz.join_code} mono accent />
                <InfoCard label="Employees" value={String(selected.employeeCount)} />
                <InfoCard label="Total Sales" value={String(selected.saleCount)} />
              </div>

              <div>
                <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Registered</div>
                <div className="text-gray-300 text-sm">{fullDate(selected.biz.created)}</div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-900 rounded-2xl p-6 flex items-center justify-center">
              <p className="text-gray-600 text-sm">Select a business to see details</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function InfoCard({ label, value, mono, accent }: { label: string; value: string; mono?: boolean; accent?: boolean }) {
  return (
    <div className="bg-gray-800 rounded-xl p-3">
      <div className="text-gray-500 text-[10px] uppercase tracking-wider">{label}</div>
      <div className={`mt-1 font-semibold text-sm ${accent ? "text-emerald-400" : "text-white"} ${mono ? "font-mono" : ""}`}>
        {value}
      </div>
    </div>
  );
}
