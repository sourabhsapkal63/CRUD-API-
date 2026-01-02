"use client";
import React, { useEffect, useState } from 'react';

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  


  // Create User
   const addUser = async () => {
    if (!name || !email) return alert("Fill all fields");

    await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email }),
    });

    setName("");
    setEmail("");
    getUsers();
  };

  // useEffect(() => {
  //   fetch('/api/users')
  //     .then((res) => res.json())
  //     .then((data) => setUsers(data));
  // }, []);


  //Read Users
  const getUsers = async () => {
    const res = await fetch('/api/users');
    const data = await res.json();
    setUsers(data);   
  };

  useEffect(() => {
    getUsers();
  }, []);

  // Update ueer
  const updateUser = async () => {
  if (editId === null) return;

  await fetch("/api/users", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: editId,
      name,
      email,
    }),
  });

  setEditId(null);
  setName("");
  setEmail("");
  getUsers();
};


  // Delete User
  const deleteUser = async (id: number) => {
    await fetch('/api/users', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    });
    getUsers();
  };


   return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
    <div className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl p-6">

      <h2 className="text-3xl font-bold text-white text-center mb-1">
        User Management
      </h2>
      <p className="text-white/80 text-center mb-6">
        Add, update & delete users
      </p>

      {/* Inputs */}
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full mb-3 px-4 py-3 rounded-xl bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full mb-4 px-4 py-3 rounded-xl bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />

      {/* Add / Update Button */}
      <button
        onClick={editId ? updateUser : addUser}
        className={`w-full py-3 rounded-xl font-semibold text-white transition-transform hover:scale-105
          ${
            editId
              ? "bg-gradient-to-r from-blue-500 to-indigo-500"
              : "bg-gradient-to-r from-green-500 to-emerald-500"
          }`}
      >
        {editId ? "Update User" : "Add User"}
      </button>

      <hr className="my-6 border-white/30" />

      {/* User List */}
      <div className="space-y-3">
        {users.length === 0 && (
          <p className="text-center text-white/80">
            No users found 🚀
          </p>
        )}

        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white/90 rounded-xl p-4 flex justify-between items-center shadow"
          >
            <div>
              <p className="font-semibold text-gray-800">
                {user.name}
              </p>
              <p className="text-sm text-gray-600">
                {user.email}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditId(user.id);
                  setName(user.name);
                  setEmail(user.email);
                }}
                className="px-3 py-1 text-sm rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
              >
                Edit
              </button>

              <button
                onClick={() => deleteUser(user.id)}
                className="px-3 py-1 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
  );
}


//   return (
//     <div>
//       <h1>User List</h1>
//       {users.map((u) => (
//         <p key={u.id}>
//           {u.name} - {u.email}
//         </p>

        
//       ))}
//     </div>
//   );
// }
  