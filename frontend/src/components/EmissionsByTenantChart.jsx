import { useEffect, useState } from "react";
import api from "../api/client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function EmissionsByTenantChart() {

  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("emissions/by-tenant/")
      .then((response) => {
        setData(response.data);
      });
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">
        Emissions by Tenant
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis
            dataKey="normalized_record__dataset__tenant__name"
          />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total_emissions" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EmissionsByTenantChart;