import { useState } from "react";

// Sub-task 7A: Practice — Tech Stack Array (fixing original unfinished update line)
export const Day7ArrayPractice = () => {
  const [arr, setArr] = useState(["React", "Node", "Js"]);

  const handleAdd = () => setArr((p) => [...p, "HTML"]);
  const handleUpdate = () => setArr((p) => p.map((e, i) => (i === 1 ? "Express" : e)));
  const handleReset = () => setArr(["React", "Node", "Js"]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        {arr.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="rounded-xl border border-cyan-200 bg-cyan-50/60 px-5 py-3 flex items-center gap-2.5 shadow-sm"
          >
            <span className="font-mono-tech text-[10px] font-bold text-[#0891B2]">[{i}]</span>
            <span className="text-base font-bold text-slate-900">{item}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2.5">
        <button
          onClick={handleAdd}
          className="px-4 py-2 rounded-xl bg-cyan-50 border border-cyan-300 text-[#0891B2] text-sm font-semibold hover:bg-cyan-100 transition cursor-pointer"
        >
          Add (&quot;HTML&quot;)
        </button>
        <button
          onClick={handleUpdate}
          className="px-4 py-2 rounded-xl bg-violet-50 border border-violet-300 text-[#7C3AED] text-sm font-semibold hover:bg-violet-100 transition cursor-pointer"
        >
          Update [1] → &quot;Express&quot;
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition cursor-pointer"
        >
          Reset
        </button>
      </div>
      <p className="text-[11px] font-mono-tech text-slate-500">
        Fixed original unfinished <code className="text-[#DB2777]">copy.map((e,i)=i===1?&quot;&quot;)</code> inside DAY7/PRACTICE/arrayprocessing.
      </p>
    </div>
  );
};

// Sub-task 7B: Fruit Management
export const Day7FruitManagement = () => {
  const [fruits, setFruits] = useState(["Apple", "Mango", "Banana"]);
  const [note, setNote] = useState("Ready — click any operation below.");

  const handleAdd = () => {
    setFruits([...fruits, "Orange"]);
    setNote('Added "Orange" to the end using spread operator [...fruits, "Orange"].');
  };
  const handleUpdate = () => {
    const updated = fruits.map((e, i) => (i === 1 ? "Grapes" : e));
    setFruits(updated);
    setNote('Updated index [1] to "Grapes" using .map().');
  };
  const handleDelete = () => {
    if (fruits.length <= 1) {
      setNote("Index [1] does not exist — add more fruits or reset.");
      return;
    }
    const updated = fruits.filter((_, i) => i !== 1);
    setFruits(updated);
    setNote("Removed index [1] using .filter().");
  };
  const handleReset = () => {
    setFruits(["Apple", "Mango", "Banana"]);
    setNote("Reset to initial fruits array.");
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {fruits.map((fruit, i) => (
          <div
            key={`${fruit}-${i}`}
            className="rounded-xl border border-violet-200 bg-violet-50/55 p-4 text-center shadow-sm"
          >
            <span className="text-[10px] font-mono-tech font-semibold text-[#7C3AED] block">
              Index {i}
            </span>
            <span className="text-lg font-bold text-slate-900 mt-1 block">{fruit}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2.5">
        <button
          onClick={handleAdd}
          className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-[#059669] text-sm font-semibold hover:bg-emerald-100 transition cursor-pointer"
        >
          Add Fruit
        </button>
        <button
          onClick={handleUpdate}
          className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-300 text-[#2563EB] text-sm font-semibold hover:bg-blue-100 transition cursor-pointer"
        >
          Update Fruits
        </button>
        <button
          onClick={handleDelete}
          className="px-4 py-2 rounded-xl bg-pink-50 border border-pink-300 text-[#DB2777] text-sm font-semibold hover:bg-pink-100 transition cursor-pointer"
        >
          Delete Fruits
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition cursor-pointer"
        >
          Reset
        </button>
      </div>
      <p className="text-xs font-mono-tech font-medium text-[#2563EB] bg-blue-50/70 border border-blue-200 rounded-lg px-3.5 py-2">
        {note}
      </p>
    </div>
  );
};

// Sub-task 7C: Number Management (fixing original clasonClick typo)
export const Day7NumberManagement = () => {
  const [numbers, setNumbers] = useState([10, 20, 30, 40, 50]);
  const [sumDisplay, setSumDisplay] = useState(null);

  const handleAdd = () => {
    setNumbers([...numbers, 60]);
    setSumDisplay(null);
  };
  const handleIncrease = () => {
    setNumbers(numbers.map((num) => num + 10));
    setSumDisplay(null);
  };
  const handleUpdate = () => {
    setNumbers(numbers.map((num) => (num === 20 ? 100 : num)));
    setSumDisplay(null);
  };
  const handleDeleteEven = () => {
    setNumbers(numbers.filter((num) => num % 2 !== 0));
    setSumDisplay(null);
  };
  const handleSum = () => {
    const total = numbers.reduce((a, b) => a + b, 0);
    setSumDisplay(total);
  };
  const handleReset = () => {
    setNumbers([10, 20, 30, 40, 50]);
    setSumDisplay(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 min-h-14">
        {numbers.length === 0 ? (
          <p className="text-sm text-slate-500 italic">
            All numbers were even and removed! Click Reset or Add to populate.
          </p>
        ) : (
          numbers.map((num, idx) => (
            <div
              key={`${num}-${idx}`}
              className="rounded-xl border border-violet-200 bg-gradient-to-br from-white to-violet-50 px-5 py-3 text-center shadow-sm"
            >
              <span className="font-display text-xl font-bold text-[#7C3AED]">{num}</span>
            </div>
          ))
        )}
      </div>

      {sumDisplay !== null && (
        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-[#B45309]">
          Total Sum (.reduce): <span className="font-display text-lg text-[#7C3AED]">{sumDisplay}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2.5">
        <button onClick={handleAdd} className="px-4 py-2 rounded-xl bg-cyan-50 border border-cyan-300 text-[#0891B2] text-sm font-semibold hover:bg-cyan-100 transition cursor-pointer">
          Add (60)
        </button>
        <button onClick={handleIncrease} className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-300 text-[#2563EB] text-sm font-semibold hover:bg-blue-100 transition cursor-pointer">
          Increase (+10)
        </button>
        <button onClick={handleUpdate} className="px-4 py-2 rounded-xl bg-violet-50 border border-violet-300 text-[#7C3AED] text-sm font-semibold hover:bg-violet-100 transition cursor-pointer">
          Update (20→100)
        </button>
        <button onClick={handleDeleteEven} className="px-4 py-2 rounded-xl bg-pink-50 border border-pink-300 text-[#DB2777] text-sm font-semibold hover:bg-pink-100 transition cursor-pointer">
          Delete Even
        </button>
        <button onClick={handleSum} className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-300 text-[#B45309] text-sm font-semibold hover:bg-amber-100 transition cursor-pointer">
          Sum
        </button>
        <button onClick={handleReset} className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition cursor-pointer">
          Reset
        </button>
      </div>
      <p className="text-[11px] font-mono-tech text-slate-500">
        Fixed original <code className="text-[#DB2777]">clasonClick=&#123;handleAdd&#125;</code> typo to <code className="text-[#10B981] font-semibold">onClick=&#123;handleAdd&#125;</code>.
      </p>
    </div>
  );
};

// Sub-task 7D: Overview of all 9 routes declared in DAY7 Navbar/Approutes
const PLANNED_ROUTES = [
  { label: "Fruit Management", path: "/", done: true },
  { label: "Number Management", path: "/numbermanagement", done: true },
  { label: "Shopping List", path: "/shoppinglist", done: false },
  { label: "Ecommerce Shopping Cart", path: "/ecommerceshoppingcart", done: false },
  { label: "Employee Management System", path: "/employeemanagementsystem", done: false },
  { label: "Employee Profile Editor", path: "/employeeprofileeditor", done: false },
  { label: "Product Management", path: "/productmanagement", done: false },
  { label: "Student Management System", path: "/studentmanagementsystem", done: false },
  { label: "User Profile Management", path: "/userprofilemanagement", done: false },
];

export const Day7RoutesMap = () => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
    {PLANNED_ROUTES.map((r) => (
      <div
        key={r.path}
        className={`rounded-xl border p-3.5 ${
          r.done
            ? "border-emerald-200 bg-emerald-50/70"
            : "border-slate-200 bg-slate-50/80"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-900">{r.label}</span>
          <span
            className={`text-[10px] font-mono-tech font-bold px-2 py-0.5 rounded-full ${
              r.done
                ? "bg-emerald-100 text-[#059669]"
                : "bg-slate-200 text-slate-500"
            }`}
          >
            {r.done ? "Built" : "Missing file"}
          </span>
        </div>
        <p className="font-mono-tech text-[11px] text-slate-500 mt-1.5">{r.path}</p>
      </div>
    ))}
  </div>
);
