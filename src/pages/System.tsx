import { useEffect, useState } from "react";
import pb from "../lib/pb";

interface HealthResponse {
  code: number;
  message: string;
}

interface CollectionStat {
  name: string;
  count: number;
}

export default function System() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [healthError, setHealthError] = useState("");
  const [collections, setCollections] = useState<CollectionStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [pbUrl] = useState(pb.baseURL);

  useEffect(() => {
    loadSystem();
  }, []);

  async function loadSystem() {
    try {
      const h = await pb.health.check();
      setHealth(h as unknown as HealthResponse);
    } catch {
      setHealthError("Cannot reach PocketBase server");
    }

    const names = ["businesses", "sales", "products", "customers", "employees", "expenses", "repayments"];
    const stats: CollectionStat[] = [];

    for (const name of names) {
      try {
        const result = await pb.collection(name).getList(1, 1);
        stats.push({ name, count: result.totalItems });
      } catch {
        stats.push({ name, count: -1 });
      }
    }
    setCollections(stats);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">System</h1>
        <p className="text-gray-500 text-sm mt-0.5">
          Server health and collection statistics
        </p>
      </div>

      {/* Server health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-900 rounded-2xl p-5">
          <div className="text-gray-500 text-[11px] uppercase tracking-wider">Status</div>
          {healthError ? (
            <div className="text-red-400 text-xl font-bold mt-1">Offline</div>
          ) : health ? (
            <div className="text-emerald-400 text-xl font-bold mt-1">Healthy</div>
          ) : (
            <div className="text-gray-600 text-xl font-bold mt-1">Checking...</div>
          )}
        </div>

        <div className="bg-gray-900 rounded-2xl p-5">
          <div className="text-gray-500 text-[11px] uppercase tracking-wider">Server</div>
          <div className="text-white text-sm font-medium mt-1 break-all">{pbUrl}</div>
        </div>

        <div className="bg-gray-900 rounded-2xl p-5">
          <div className="text-gray-500 text-[11px] uppercase tracking-wider">Admin Panel</div>
          <a
            href={`${pbUrl}/_/`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 text-sm font-medium mt-1 inline-block transition"
          >
            Open PocketBase Admin &rarr;
          </a>
        </div>
      </div>

      {/* Collection stats */}
      <div className="bg-gray-900 rounded-2xl p-5">
        <h2 className="text-white text-sm font-semibold mb-4">Collections</h2>
        {loading ? (
          <div className="flex items-center justify-center h-20">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-emerald-500 border-t-transparent" />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {collections.map((col) => (
              <div key={col.name} className="bg-gray-800 rounded-xl p-4">
                <div className="text-gray-400 text-xs font-medium">{col.name}</div>
                <div className={`text-xl font-bold mt-1 ${col.count < 0 ? "text-red-400" : "text-white"}`}>
                  {col.count < 0 ? "Error" : col.count.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="bg-gray-900 rounded-2xl p-5">
        <h2 className="text-white text-sm font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <a
            href={`${pbUrl}/_/`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium px-4 py-2.5 rounded-xl transition"
          >
            PocketBase Admin
          </a>
          <button
            onClick={loadSystem}
            className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium px-4 py-2.5 rounded-xl transition"
          >
            Refresh Stats
          </button>
          <button
            onClick={() => {
              pb.authStore.clear();
            }}
            className="bg-red-900/30 hover:bg-red-900/50 text-red-400 text-sm font-medium px-4 py-2.5 rounded-xl transition"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Server info */}
      <div className="bg-gray-900/50 rounded-xl p-4">
        <p className="text-gray-600 text-xs leading-5">
          PocketBase handles authentication, data storage, and real-time sync for all KeyStone BI
          mobile apps. The admin dashboard you're viewing now connects to the same PocketBase instance.
          For server logs and advanced management, use the PocketBase Admin panel.
        </p>
      </div>
    </div>
  );
}
