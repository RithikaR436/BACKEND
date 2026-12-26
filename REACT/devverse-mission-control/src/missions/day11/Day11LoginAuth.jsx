import { useState } from "react";
import { EyeIcon, EyeOffIcon, ShieldIcon } from "../../components/Icons";

// Sub-task 11A: Original Login Reveal
export const Day11OriginalLogin = () => {
  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    userPassword: "",
  });
  const [show, setShow] = useState(false);

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-5 max-w-xl mx-auto">
      <div className="grid gap-3">
        <input
          type="text"
          name="userName"
          value={userData.userName}
          onChange={handleChange}
          placeholder="Enter Name"
          className="rounded-xl bg-white border border-violet-200 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="email"
          name="userEmail"
          value={userData.userEmail}
          onChange={handleChange}
          placeholder="Enter Email"
          className="rounded-xl bg-white border border-violet-200 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="password"
          name="userPassword"
          value={userData.userPassword}
          onChange={handleChange}
          placeholder="Enter Password"
          className="rounded-xl bg-white border border-violet-200 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <button
          onClick={() => setShow(true)}
          className="btn-launch rounded-xl py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          Show Data
        </button>
      </div>

      {show && (
        <div className="rounded-xl border border-cyan-200 bg-cyan-50/70 p-4 space-y-1.5 font-mono-tech text-xs">
          <p className="text-slate-700">
            <span className="text-[#0891B2] font-bold">Name:</span> {userData.userName || "(empty)"}
          </p>
          <p className="text-slate-700">
            <span className="text-[#0891B2] font-bold">Email:</span> {userData.userEmail || "(empty)"}
          </p>
          <p className="text-slate-700">
            <span className="text-[#0891B2] font-bold">Password:</span> {userData.userPassword || "(empty)"}
          </p>
        </div>
      )}
    </div>
  );
};

// Sub-task 11B: Auth Mission Console (interactive client-side auth flow)
export const Day11AuthConsole = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [revealPw, setRevealPw] = useState(false);
  const [error, setError] = useState("");
  const [session, setSession] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!form.email.includes("@") || form.password.length < 4) {
      setError("Enter a valid email and a password with at least 4 characters.");
      return;
    }
    setError("");
    setSession({
      pilot: form.email.split("@")[0],
      email: form.email,
      clearance: "LEVEL-4 DEVELOPER",
      loginTime: new Date().toLocaleTimeString(),
    });
  };

  if (session) {
    return (
      <div className="max-w-md mx-auto rounded-2xl border border-emerald-200 bg-emerald-50/75 p-6 text-center space-y-4 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981] text-white shadow-lg shadow-emerald-500/25">
          <ShieldIcon className="w-7 h-7" />
        </div>
        <div>
          <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.22em] text-[#059669]">
            Access Granted
          </p>
          <h4 className="font-display text-xl font-bold text-slate-900 mt-1 capitalize">
            Welcome, {session.pilot}
          </h4>
          <p className="text-xs font-mono-tech text-slate-600 mt-1">{session.email}</p>
        </div>
        <div className="flex items-center justify-center gap-3 text-[11px] font-mono-tech">
          <span className="rounded-full bg-white border border-emerald-200 px-3 py-1 font-bold text-[#059669]">
            {session.clearance}
          </span>
          <span className="text-slate-500">Since {session.loginTime}</span>
        </div>
        <button
          onClick={() => {
            setSession(null);
            setForm({ email: "", password: "" });
          }}
          className="w-full rounded-xl border border-violet-200 bg-white py-2 text-xs font-bold uppercase tracking-widest text-slate-700 hover:bg-violet-50 hover:text-[#7C3AED] transition cursor-pointer"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleLogin} className="max-w-md mx-auto space-y-4">
      <div className="text-center">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.25em] text-[#7C3AED]">
          DevVerse Security Gate (Demo)
        </span>
        <p className="text-xs text-slate-500 mt-1">
          Client-side state simulation — use any valid email &amp; 4+ char password.
        </p>
      </div>
      <input
        type="email"
        placeholder="pilot@devverse.io"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full rounded-xl bg-white border border-violet-200 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
      />
      <div className="relative">
        <input
          type={revealPw ? "text" : "password"}
          placeholder="Access passphrase (min 4 chars)"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full rounded-xl bg-white border border-violet-200 px-4 py-2.5 pr-11 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
        />
        <button
          type="button"
          onClick={() => setRevealPw(!revealPw)}
          aria-label="Toggle password visibility"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#7C3AED] cursor-pointer"
        >
          {revealPw ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
        </button>
      </div>
      {error && (
        <p className="text-xs font-medium text-[#DB2777] bg-pink-50 border border-pink-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="btn-launch w-full rounded-xl py-2.5 text-sm font-semibold text-white cursor-pointer"
      >
        Authenticate Session
      </button>
    </form>
  );
};
