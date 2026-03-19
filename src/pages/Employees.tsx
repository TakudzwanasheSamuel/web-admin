import { useEffect, useState } from "react";
import pb from "../lib/pb";
import { fullDate } from "../lib/format";

interface Employee {
  id: string;
  business_id: string;
  name: string;
  role: string;
  active: boolean;
  created: string;
}

interface BusinessLookup { business_id: string; name: string }

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [bizMap, setBizMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [filterActive, setFilterActive] = useState<"all" | "active" | "inactive">("all");

  useEffect(() => {
    Promise.all([
      pb.collection("employees").getFullList({ sort: "-created" }),
      pb.collection("businesses").getFullList({ fields: "business_id,name" }),
    ]).then(([emps, bizs]) => {
      setEmployees(emps as unknown as Employee[]);
      const map: Record<string, string> = {};
      for (const b of bizs as unknown as BusinessLookup[]) {
        map[b.business_id] = b.name;
      }
      setBizMap(map);
    }).finally(() => setLoading(false));
  }, []);

  const filtered = employees.filter((e) => {
    if (filterActive === "active") return e.active;
    if (filterActive === "inactive") return !e.active;
    return true;
  });

  const activeCount = employees.filter((e) => e.active).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Employees</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {employees.length} total &middot; {activeCount} active
          </p>
        </div>

        <div className="flex bg-gray-900 rounded-lg p-0.5">
          {(["all", "active", "inactive"] as const).map((opt) => (
            <button
              key={opt}
              onClick={() => setFilterActive(opt)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition capitalize ${
                filterActive === opt
                  ? "bg-gray-800 text-white"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-emerald-500 border-t-transparent" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-gray-900 rounded-2xl p-10 text-center">
          <p className="text-gray-500">No employees found.</p>
        </div>
      ) : (
        <div className="bg-gray-900 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 text-[11px] uppercase tracking-wider border-b border-gray-800">
                  <th className="text-left px-5 py-3 font-medium">Name</th>
                  <th className="text-left px-5 py-3 font-medium">Role</th>
                  <th className="text-left px-5 py-3 font-medium">Business</th>
                  <th className="text-left px-5 py-3 font-medium">Status</th>
                  <th className="text-right px-5 py-3 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50">
                {filtered.map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-800/30">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
                          <span className="text-gray-400 text-xs font-bold">
                            {emp.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="text-white font-medium">{emp.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        emp.role === "owner"
                          ? "bg-emerald-900/50 text-emerald-400"
                          : emp.role === "manager"
                          ? "bg-blue-900/50 text-blue-400"
                          : "bg-gray-800 text-gray-400"
                      }`}>
                        {emp.role}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-gray-400">
                      {bizMap[emp.business_id] || emp.business_id.slice(0, 8)}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        emp.active ? "text-emerald-400" : "text-gray-500"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${emp.active ? "bg-emerald-400" : "bg-gray-600"}`} />
                        {emp.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-gray-500 text-right text-xs">{fullDate(emp.created)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
