import { useState } from "react";
import { EditIcon, PlusIcon, TrashIcon } from "../../components/Icons";

export const Day8FormFruit = () => {
  const [mydata, setMyData] = useState("");
  const [fruits, setFruits] = useState(["Mango", "Kiwi"]);
  const [editID, setEditID] = useState(null);

  const handleClick = (e) => {
    e.preventDefault();
    const trimmed = mydata.trim();
    if (!trimmed) return;
    setFruits((p) => [...p, trimmed]);
    setMyData("");
  };

  const handleEdit = (data, index) => {
    setMyData(data);
    setEditID(index);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const trimmed = mydata.trim();
    if (!trimmed) return;
    setFruits((p) => p.map((el, i) => (i === editID ? trimmed : el)));
    setMyData("");
    setEditID(null);
  };

  const handleDelete = (index) => {
    setFruits((p) => p.filter((_, i) => i !== index));
    if (editID === index) {
      setEditID(null);
      setMyData("");
    }
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={editID === null ? handleClick : handleUpdate}
        className="flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={mydata}
          onChange={(e) => setMyData(e.target.value)}
          placeholder="Enter a fruit name..."
          className="flex-1 rounded-xl bg-white border border-violet-200 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <button
          type="submit"
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
            editID === null
              ? "btn-launch text-white"
              : "bg-[#F59E0B] hover:bg-amber-600 text-white shadow-md shadow-amber-500/25"
          }`}
        >
          <PlusIcon className="w-4 h-4" />
          {editID === null ? "Add Fruit" : "Update Fruit"}
        </button>
      </form>

      {fruits.length === 0 ? (
        <div className="rounded-xl border border-dashed border-violet-200 bg-violet-50/40 p-8 text-center text-sm text-slate-500">
          No fruits in list yet. Add one above!
        </div>
      ) : (
        <ul className="space-y-2.5">
          {fruits.map((fruit, i) => (
            <li
              key={`${fruit}-${i}`}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition ${
                editID === i
                  ? "border-amber-300 bg-amber-50"
                  : "border-violet-200 bg-violet-50/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs font-bold text-[#7C3AED]">#{i + 1}</span>
                <span className="text-sm font-bold text-slate-900">{fruit}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEdit(fruit, i)}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-50 border border-blue-200 px-3 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-blue-100 transition cursor-pointer"
                >
                  <EditIcon className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(i)}
                  className="inline-flex items-center gap-1 rounded-lg bg-pink-50 border border-pink-200 px-3 py-1.5 text-xs font-semibold text-[#DB2777] hover:bg-pink-100 transition cursor-pointer"
                >
                  <TrashIcon className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
