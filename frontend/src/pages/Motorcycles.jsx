import { useEffect, useState } from "react";
import api from "../services/api";

export default function Motorcycles() {
  const [motorcycles, setMotorcycles] = useState([]);
  const [name, setName] = useState("");

  async function loadMotorcycles() {
    const res = await api.get("/motorcycles");
    setMotorcycles(res.data);
  }

  async function createMotorcycle() {
    await api.post("/motorcycles", { name });
    setName("");
    loadMotorcycles();
  }

  async function deleteMotorcycle(id) {
    await api.delete(`/motorcycles/${id}`);
    loadMotorcycles();
  }

  useEffect(() => {
    loadMotorcycles();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Motorcycles</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={createMotorcycle}
          className="bg-blue-500 text-white px-4"
        >
          Criar
        </button>
      </div>

      <ul>
        {motorcycles.map((u) => (
          <li key={u.id} className="flex justify-between mb-2">
            {u.name}

            <button
              onClick={() => deleteMotorcycle(u.id)}
              className="text-red-500"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}