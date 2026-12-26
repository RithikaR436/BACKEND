import { useState } from "react";
import { EditIcon, TrashIcon } from "../../components/Icons";

export const Day9GridCrud = () => {
  const [myformdatas, setMyFormDatas] = useState({
    username: "",
    userage: "",
    useremail: "",
  });
  const [arr, setArr] = useState([
    { username: "Rithika", userage: "21", useremail: "rithika@devverse.io" },
  ]);
  const [editId, setEditId] = useState(null);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setMyFormDatas({ ...myformdatas, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!myformdatas.username.trim()) {
      setStatus("Please enter a user name.");
      return;
    }
    setArr((p) => [...p, myformdatas]);
    setMyFormDatas({ username: "", userage: "", useremail: "" });
    setStatus("Successfully Added to Grid");
  };

  const editDatas = (user, index) => {
    setMyFormDatas(user);
    setEditId(index);
    setStatus(`Editing record #${index + 1}`);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    setArr((p) => p.map((el, i) => (i === editId ? { ...el, ...myformdatas } : el)));
    setMyFormDatas({ username: "", userage: "", useremail: "" });
    setEditId(null);
    setStatus("Record Updated Successfully");
  };

  const deleteDatas = (index) => {
    setArr((p) => p.filter((_, i) => i !== index));
    if (editId === index) {
      setEditId(null);
      setMyFormDatas({ username: "", userage: "", useremail: "" });
    }
    setStatus("Record Deleted");
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={editId === null ? handleSubmit : handleUpdate}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        <input
          type="text"
          name="username"
          onChange={handleChange}
          placeholder="Enter the Name"
          value={myformdatas.username}
          className="rounded-xl bg-white border border-violet-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="text"
          name="userage"
          onChange={handleChange}
          placeholder="Enter the User Age"
          value={myformdatas.userage}
          className="rounded-xl bg-white border border-violet-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="text"
          name="useremail"
          onChange={handleChange}
          placeholder="Enter the User Email"
          value={myformdatas.useremail}
          className="rounded-xl bg-white border border-violet-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="submit"
          value={editId === null ? "Adding" : "Update"}
          className={`rounded-xl text-sm font-semibold px-4 py-2.5 cursor-pointer transition ${
            editId === null
              ? "btn-launch text-white"
              : "bg-[#F59E0B] hover:bg-amber-600 text-white shadow-md shadow-amber-500/25"
          }`}
        />
      </form>

      {status && (
        <p className="text-xs font-mono-tech font-semibold text-[#059669] bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2">
          {status}
        </p>
      )}

      {arr.length === 0 ? (
        <div className="rounded-xl border border-dashed border-violet-200 bg-violet-50/40 p-8 text-center text-slate-500">
          Data Not Found
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {arr.map((e, i) => (
            <div
              key={i}
              className={`rounded-xl border p-4 space-y-2 transition shadow-sm ${
                editId === i
                  ? "border-amber-300 bg-amber-50"
                  : "border-violet-200 bg-violet-50/40"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-display text-base font-bold text-slate-900 truncate">
                  {e.username}
                </h4>
                <span className="font-mono-tech text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-100 text-[#7C3AED] border border-violet-200">
                  Age {e.userage || "—"}
                </span>
              </div>
              <p className="text-xs font-mono-tech font-medium text-[#2563EB] truncate">
                {e.useremail || "no-email"}
              </p>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => editDatas(e, i)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-blue-50 border border-blue-200 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-blue-100 transition cursor-pointer"
                >
                  <EditIcon className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  onClick={() => deleteDatas(i)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-pink-50 border border-pink-200 py-1.5 text-xs font-semibold text-[#DB2777] hover:bg-pink-100 transition cursor-pointer"
                >
                  <TrashIcon className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
