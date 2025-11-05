"use client";

import { useState } from "react";
import axios from "axios";

export default function LoginPage() {
  const [method, setMethod] = useState("cookie");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    const res = await axios.post("http://localhost:8000/login", {}, { withCredentials: true });
    const token = res.data.token;

    if (method === "localStorage") {
      localStorage.setItem("auth_token", token);
    } else if (method === "sessionStorage") {
      sessionStorage.setItem("auth_token", token);
    }

    setMessage(`Logged in using ${method}`);
  };

  const handleProfile = async () => {
    let headers = {};
    if (method !== "cookie") {
      const token =
        method === "localStorage"
          ? localStorage.getItem("auth_token")
          : sessionStorage.getItem("auth_token");
      headers = { Authorization: `Bearer ${token}` };
    }

    const res = await axios.get("http://localhost:8000/profile", {
      withCredentials: true,
      headers,
    });

    setMessage(JSON.stringify(res.data, null, 2));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-3">Storage Type Demo</h2>

      <select
        onChange={(e) => setMethod(e.target.value)}
        className="border p-2 rounded mb-3"
      >
        <option value="cookie">Cookie</option>
        <option value="localStorage">LocalStorage</option>
        <option value="sessionStorage">SessionStorage</option>
      </select>

      <div className="flex gap-2">
        <button onClick={handleLogin} className="bg-blue-600 text-white p-2 rounded">
          Login
        </button>
        <button onClick={handleProfile} className="bg-green-600 text-white p-2 rounded">
          Get Profile
        </button>
      </div>

      <pre className="mt-4 bg-zinc-800 p-3 rounded">{message}</pre>
    </div>
  );
}
