import { Bell, User } from "lucide-react";

function Navbar() {

  return (

    <div className="bg-slate-900 border-b border-slate-700 px-8 py-4 flex justify-between items-center">

      <div>

        <h1 className="text-2xl font-bold text-white">
          Breathe ESG
        </h1>

        <p className="text-slate-400">
          Sustainability Intelligence Platform
        </p>

      </div>

      <div className="flex gap-4">

        <Bell className="text-white" />

        <User className="text-white" />

      </div>

    </div>
  );
}

export default Navbar;