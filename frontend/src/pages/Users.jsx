import { useEffect, useState } from "react";
import api from "../services/api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  async function loadUsers() {
    const res = await api.get("/users");
    setUsers(res.data);
  }

  async function createUser() {
    await api.post("/users", { name });
    setName("");
    loadUsers();
  }

  async function deleteUser(id) {
    await api.delete(`/users/${id}`);
    loadUsers();
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Users</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={createUser}
          className="bg-blue-500 text-white px-4"
        >
          Criar
        </button>
      </div>

      <ul>
        {users.map((u) => (
          <li key={u.id} className="flex justify-between mb-2">
            {u.name}

            <button
              onClick={() => deleteUser(u.id)}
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