import { Link } from "react-router-dom";

import {
  LayoutDashboard,
  Upload,
  Building2,
  ClipboardCheck,
  FileClock,
} from "lucide-react";

function Sidebar() {

  return (

    <div className="w-72 min-h-screen bg-slate-950 border-r border-slate-800 text-white">

      <div className="p-6">

        <h1 className="text-3xl font-bold text-green-400">
          ESG
        </h1>

      </div>

      <div className="flex flex-col gap-4 px-4">

        <Link className="flex gap-3 p-3 rounded-xl hover:bg-slate-800" to="/">
          <LayoutDashboard />
          Dashboard
        </Link>

        <Link className="flex gap-3 p-3 rounded-xl hover:bg-slate-800" to="/upload">
          <Upload />
          Upload
        </Link>

        <Link className="flex gap-3 p-3 rounded-xl hover:bg-slate-800" to="/companies">
          <Building2 />
          Companies
        </Link>

        <Link className="flex gap-3 p-3 rounded-xl hover:bg-slate-800" to="/reviews">
          <ClipboardCheck />
          Reviews
        </Link>

        <Link className="flex gap-3 p-3 rounded-xl hover:bg-slate-800" to="/audits">
          <FileClock />
          Audit Logs
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;