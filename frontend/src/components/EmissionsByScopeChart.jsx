import { useEffect, useState } from "react";
import api from "../api/client";

import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";

function EmissionsByScopeChart() {

  const [data, setData] = useState([]);

  useEffect(() => {

    api.get("emissions/by-scope/")
      .then((response) => {
        setData(response.data);
      })
      .catch(console.error);

  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-xl font-bold mb-4">
        Emissions by Scope
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            dataKey="total_emissions"
            nameKey="scope"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell key={index} />
            ))}
          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default EmissionsByScopeChart;