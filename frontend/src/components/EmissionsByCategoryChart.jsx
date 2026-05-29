import { useEffect, useState } from "react";
import api from "../api/client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function EmissionsByCategoryChart() {

  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("emissions/by-category/")
      .then((response) => {
        setData(response.data);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-xl font-bold mb-4">
        Emissions by Category
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="normalized_record__category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total_emissions" />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default EmissionsByCategoryChart;