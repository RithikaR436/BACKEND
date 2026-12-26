import { useMemo, useState } from "react";
import { PlusIcon, SearchIcon, TrashIcon } from "../../components/Icons";

const INITIAL_USERS = [
  { id: 1700000000001, userName: "Rithika", userEmail: "rithika@orbit.dev", userAge: "21" },
  { id: 1700000000002, userName: "Arjun", userEmail: "arjun@cosmos.dev", userAge: "26" },
  { id: 1700000000003, userName: "Maya", userEmail: "maya@nebula.dev", userAge: "19" },
];

// Sub-task 10A: Original Add Task with Date.now() IDs
export const Day10OriginalCrud = () => {
  const [userData, setUserData] = useState({ userName: "", userEmail: "", userAge: "" });
  const [arr, setArr] = useState([]);
  const [toast, setToast] = useState("");

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleClick = (e) => {
    e.preventDefault();
    if (!userData.userName.trim()) {
      setToast("Enter a name before adding a task.");
      return;
    }
    const obj = {
      id: Date.now(),
      userName: userData.userName,
      userEmail: userData.userEmail,
      userAge: userData.userAge,
    };
    setArr((prev) => [...prev, obj]);
    setToast(`Successfully Task Added (id: ${obj.id})`);
    setUserData({ userName: "", userEmail: "", userAge: "" });
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleClick} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          name="userName"
          placeholder="Enter Name"
          onChange={handleChange}
          value={userData.userName}
          className="rounded-xl bg-white border border-violet-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="text"
          name="userEmail"
          placeholder="Enter Email"
          onChange={handleChange}
          value={userData.userEmail}
          className="rounded-xl bg-white border border-violet-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="text"
          name="userAge"
          placeholder="Enter Age"
          onChange={handleChange}
          value={userData.userAge}
          className="rounded-xl bg-white border border-violet-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <button
          type="submit"
          className="btn-launch inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          <PlusIcon className="w-4 h-4" />
          Add Task
        </button>
      </form>

      {toast && (
        <p className="text-xs font-mono-tech font-semibold text-[#059669] bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2">
          {toast}
        </p>
      )}

      {arr.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-6 border border-dashed border-violet-200 bg-violet-50/35 rounded-xl">
          Submit the form above to append timestamp-keyed records.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {arr.map((e) => (
            <div key={e.id} className="rounded-xl border border-violet-200 bg-violet-50/45 p-4 space-y-1 shadow-sm">
              <p className="text-sm font-bold text-slate-900">{e.userName}</p>
              <p className="text-xs text-[#2563EB] font-mono-tech font-medium">{e.userEmail || "—"}</p>
              <p className="text-xs text-slate-600">Age: {e.userAge || "—"}</p>
              <p className="text-[10px] font-mono-tech text-slate-400 pt-1">id: {e.id}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Sub-task 10B: Enhanced Search & Filter Explorer
export const Day10SearchFilter = () => {
  const [records, setRecords] = useState(INITIAL_USERS);
  const [query, setQuery] = useState("");
  const [ageFilter, setAgeFilter] = useState("all");

  const filtered = useMemo(() => {
    return records.filter((r) => {
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        r.userName.toLowerCase().includes(q) ||
        r.userEmail.toLowerCase().includes(q) ||
        String(r.userAge).includes(q);
      const age = Number(r.userAge);
      const matchAge =
        ageFilter === "all" ||
        (ageFilter === "under22" && age < 22) ||
        (ageFilter === "22plus" && age >= 22);
      return matchQuery && matchAge;
    });
  }, [records, query, ageFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <SearchIcon className="w-4 h-4 text-[#7C3AED] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, or age..."
            className="w-full rounded-xl bg-white border border-violet-200 pl-10 pr-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All Ages" },
            { id: "under22", label: "Under 22" },
            { id: "22plus", label: "22+" },
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setAgeFilter(pill.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                ageFilter === pill.id
                  ? "bg-gradient-to-r from-[#7C3AED] to-[#2563EB] border-transparent text-white shadow-sm"
                  : "bg-white border-violet-200 text-slate-600 hover:text-[#7C3AED]"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-violet-200 bg-violet-50/40 p-8 text-center text-sm text-slate-500">
          No matching records for &quot;{query}&quot;.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-violet-200 bg-violet-50/45 p-4 flex items-start justify-between gap-2 shadow-sm"
            >
              <div className="min-w-0">
                <p className="font-bold text-slate-900 truncate">{item.userName}</p>
                <p className="text-xs font-mono-tech font-medium text-[#2563EB] truncate">
                  {item.userEmail}
                </p>
                <p className="text-xs text-slate-600 mt-1">Age: {item.userAge}</p>
              </div>
              <button
                onClick={() => setRecords((prev) => prev.filter((r) => r.id !== item.id))}
                aria-label={`Remove ${item.userName}`}
                className="text-slate-400 hover:text-[#EC4899] transition cursor-pointer p-1"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
