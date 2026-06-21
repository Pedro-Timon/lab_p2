import { useEffect, useState } from "react";
import api from "../services/api";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [name, setName] = useState("");

  async function loadBrands() {
    const res = await api.get("/brands");
    setBrands(res.data);
  }

  async function createBrand() {
    await api.post("/brands", { name });
    setName("");
    loadBrands();
  }

  async function deleteBrand(id) {
    await api.delete(`/brands/${id}`);
    loadBrands();
  }

  useEffect(() => {
    loadBrands();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Brands</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={createBrand}
          className="bg-blue-500 text-white px-4"
        >
          Criar
        </button>
      </div>

      <ul>
        {brands.map((u) => (
          <li key={u.id} className="flex justify-between mb-2">
            {u.name}

            <button
              onClick={() => deleteBrand(u.id)}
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