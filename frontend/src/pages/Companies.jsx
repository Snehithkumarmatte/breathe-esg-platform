import { useEffect, useState } from "react";
import api from "../api/client";

function Companies() {

  const [companies, setCompanies] = useState([]);

  useEffect(() => {

    api.get("tenants/")
      .then((response) => {
        setCompanies(response.data);
      });

  }, []);

  return (
    <div>

      <h1 className="text-4xl font-bold mb-6">
        Companies
      </h1>

      <table className="w-full bg-white shadow">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
          </tr>
        </thead>

        <tbody>

          {companies.map((company) => (

            <tr key={company.id}>

              <td>{company.id}</td>

              <td>{company.name}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Companies;