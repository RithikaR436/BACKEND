import { useState } from "react";
import studentImg from "../../assets/images/image1.jpg";

// Original DAY1 Navbar adapted inside a scoped relative container
const PortalNavbar = () => (
  <div className="bg-slate-200 text-slate-900 font-semibold px-4 py-2.5 text-center rounded-t-xl shadow-sm">
    Student Portal
  </div>
);

const Welcome = () => (
  <div className="py-5 px-4 text-center">
    <h1 className="text-2xl font-bold text-slate-900 tracking-wide">Welcome to React</h1>
    <p className="text-xs text-[#7C3AED] mt-1 font-mono-tech font-semibold">
      &lt;Welcome /&gt; functional component
    </p>
  </div>
);

const Studentprofile = () => (
  <div className="mx-auto max-w-sm rounded-xl border border-violet-200 bg-violet-50/70 p-5 text-center space-y-1.5 shadow-sm">
    <p className="text-slate-700">
      <span className="text-[#7C3AED] font-semibold">Name:</span> Rithika
    </p>
    <p className="text-slate-700">
      <span className="text-[#2563EB] font-semibold">Course:</span> Mern Stack
    </p>
    <p className="text-slate-700">
      <span className="text-[#0891B2] font-semibold">Classtiming:</span> 12.00 to 2.00
    </p>
  </div>
);

const PortalFooter = () => (
  <div className="bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white text-center py-2.5 px-4 text-sm rounded-b-xl font-medium">
    © Student Portal
  </div>
);

// Sub-task 1A: Full composed portal
export const Day1Portal = () => (
  <div className="rounded-xl overflow-hidden border border-violet-200 bg-white shadow-md">
    <PortalNavbar />
    <div className="px-4 py-6 space-y-4">
      <Welcome />
      <Studentprofile />
    </div>
    <PortalFooter />
    <p className="px-4 py-2 text-[11px] font-mono-tech text-slate-500 bg-violet-50/70 border-t border-violet-100">
      Note: Original Navbar & Footer used <code className="text-[#7C3AED] font-semibold">position: fixed</code> — scoped inside this preview frame so it stays cleanly contained.
    </p>
  </div>
);

// Sub-task 1B: Student image asset (fixing named import to default import)
export const Day1StudentImage = () => (
  <div className="flex flex-col items-center gap-4 py-4">
    <div className="relative rounded-2xl overflow-hidden border border-violet-200 p-2 bg-white shadow-[0_12px_28px_rgba(124,58,237,0.12)]">
      <img
        src={studentImg}
        alt="Student asset preview"
        className="h-48 w-48 object-cover rounded-xl"
      />
    </div>
    <div className="text-center max-w-md">
      <p className="text-sm font-bold text-slate-900">Local Asset Import (`image1.jpg`)</p>
      <p className="text-xs text-slate-600 mt-1">
        Rendered from <code className="text-[#2563EB] font-semibold">src/assets/images/image1.jpg</code>. Original{" "}
        <code className="text-[#7C3AED] font-semibold">Student.jsx</code> used a named import{" "}
        <code className="text-[#DB2777]">{"import { imageone }"}</code> and missed{" "}
        <code className="text-[#DB2777]">return</code> inside <code>Images</code> — fixed to a default import here.
      </p>
    </div>
  </div>
);

// Sub-task 1C: Component Explorer
export const Day1Explorer = () => {
  const [selected, setSelected] = useState("Welcome");
  const components = {
    Navbar: {
      desc: "Top portal header bar displaying 'Student Portal'.",
      view: <PortalNavbar />,
    },
    Welcome: {
      desc: "Greeting hero component rendering 'Welcome to React'.",
      view: <Welcome />,
    },
    Studentprofile: {
      desc: "Profile block displaying student name, course, and class timing.",
      view: <Studentprofile />,
    },
    Footer: {
      desc: "Bottom copyright bar rendering '© Student Portal'.",
      view: <PortalFooter />,
    },
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.keys(components).map((name) => (
          <button
            key={name}
            onClick={() => setSelected(name)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono-tech font-semibold transition cursor-pointer border ${
              selected === name
                ? "bg-gradient-to-r from-[#7C3AED] to-[#2563EB] border-transparent text-white shadow-sm"
                : "bg-white border-violet-200 text-slate-600 hover:text-[#7C3AED] hover:border-[#7C3AED]/45"
            }`}
          >
            &lt;{name} /&gt;
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-violet-200 bg-violet-50/45 p-6">
        <p className="text-xs text-slate-500 mb-4 font-mono-tech">
          {components[selected].desc}
        </p>
        {components[selected].view}
      </div>
    </div>
  );
};
