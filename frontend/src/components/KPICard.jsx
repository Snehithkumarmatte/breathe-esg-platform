import { TrendingUp } from "lucide-react";

function KPICard({ title, value }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-lg hover:scale-105 transition-all">

      <div className="flex justify-between items-center">

        <h3 className="text-slate-400 text-sm">
          {title}
        </h3>

        <TrendingUp size={20} className="text-green-400" />

      </div>

      <h2 className="text-4xl font-bold text-white mt-4">
        {value}
      </h2>

      <p className="text-green-400 mt-2 text-sm">
        +12% from last month
      </p>

    </div>
  );
}

export default KPICard;