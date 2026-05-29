import { useEffect, useState } from "react";

import api from "../api/client";

import KPICard from "../components/KPICard";
import EmissionsByCategoryChart from "../components/EmissionsByCategoryChart";
import EmissionsByScopeChart from "../components/EmissionsByScopeChart";

function Dashboard() {

  const [summary, setSummary] = useState(null);

  useEffect(() => {

    api.get("emissions/summary/")
      .then((response) => {
        setSummary(response.data);
      })
      .catch((error) => {
        console.error(error);
      });

  }, []);

  if (!summary) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <h2 className="text-white text-3xl">
          Loading ESG Analytics...
        </h2>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* HERO SECTION */}

      <div className="bg-gradient-to-r from-green-500 via-emerald-600 to-green-700 rounded-3xl p-10 shadow-2xl">

        <h1 className="text-5xl font-bold text-white">
          ESG Intelligence Dashboard
        </h1>

        <p className="text-green-100 mt-4 text-lg">
          Monitor sustainability metrics, emissions,
          compliance reviews and audit trails across
          all organizations.
        </p>

        <div className="mt-6 flex gap-4">

          <button className="bg-white text-green-700 font-semibold px-6 py-3 rounded-xl hover:scale-105 transition">
            Upload Dataset
          </button>

          <button className="bg-slate-900 text-white px-6 py-3 rounded-xl hover:scale-105 transition">
            Generate Report
          </button>

        </div>

      </div>

      {/* KPI SECTION */}

      <div>

        <h2 className="text-2xl font-bold text-white mb-4">
          ESG Key Performance Indicators
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          <KPICard
            title="Total Companies"
            value={summary.total_companies}
          />

          <KPICard
            title="Total Datasets"
            value={summary.total_datasets}
          />

          <KPICard
            title="Total Emissions (kg CO₂e)"
            value={summary.total_emissions_kg_co2e}
          />

          <KPICard
            title="Scope 1 Emissions"
            value={summary.scope_1_emissions}
          />

          <KPICard
            title="Scope 2 Emissions"
            value={summary.scope_2_emissions}
          />

          <KPICard
            title="Scope 3 Emissions"
            value={summary.scope_3_emissions}
          />

        </div>

      </div>

      {/* CHARTS SECTION */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        <div className="bg-slate-800 rounded-3xl p-6 shadow-lg">

          <h2 className="text-xl font-bold text-white mb-4">
            Emissions by Category
          </h2>

          <EmissionsByCategoryChart />

        </div>

        <div className="bg-slate-800 rounded-3xl p-6 shadow-lg">

          <h2 className="text-xl font-bold text-white mb-4">
            Scope Distribution
          </h2>

          <EmissionsByScopeChart />

        </div>

      </div>

      {/* RECENT ACTIVITY */}

      <div className="bg-slate-800 rounded-3xl p-8 shadow-lg">

        <h2 className="text-2xl font-bold text-white mb-6">
          Recent ESG Activity
        </h2>

        <div className="space-y-4">

          <div className="bg-slate-700 p-4 rounded-xl">
            Dataset uploaded successfully
          </div>

          <div className="bg-slate-700 p-4 rounded-xl">
            Emission calculations completed
          </div>

          <div className="bg-slate-700 p-4 rounded-xl">
            Review workflow initiated
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;