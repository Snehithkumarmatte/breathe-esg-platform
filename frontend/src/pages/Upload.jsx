import { useEffect, useState } from "react";
import api from "../api/client";

function Upload() {

  const [file, setFile] = useState(null);

  const [tenants, setTenants] = useState([]);

  const [selectedTenant, setSelectedTenant] = useState("");

  const [message, setMessage] = useState("");

  useEffect(() => {

    api.get("tenants/")
      .then((response) => {
        setTenants(response.data);
      })
      .catch(console.error);

  }, []);

  const uploadFile = async () => {

    if (!file || !selectedTenant) {

      alert("Select tenant and file");

      return;
    }

    const formData = new FormData();

    formData.append("tenant", selectedTenant);

    formData.append("file", file);

    try {

      await api.post(
        "ingestion/upload/",
        formData
      );

      setMessage("Upload Successful");

    } catch (error) {

      console.error(error);

      setMessage("Upload Failed");
    }
  };

  return (

    <div>

      <h1 className="text-4xl font-bold mb-6">
        Upload Dataset
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">

        <select
          className="border p-2 w-full mb-4"
          value={selectedTenant}
          onChange={(e) =>
            setSelectedTenant(e.target.value)
          }
        >

          <option value="">
            Select Tenant
          </option>

          {tenants.map((tenant) => (

            <option
              key={tenant.id}
              value={tenant.id}
            >

              {tenant.name}

            </option>

          ))}

        </select>

        <input
          type="file"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
        />

        <button
          onClick={uploadFile}
          className="ml-4 bg-green-700 text-white px-4 py-2 rounded"
        >
          Upload
        </button>

        {message && (

          <p className="mt-4 font-bold">
            {message}
          </p>

        )}

      </div>

    </div>
  );
}

export default Upload;