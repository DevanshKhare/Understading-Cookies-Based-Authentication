"use client";

import axios from "axios";
import { useState, useEffect } from "react";

axios.defaults.withCredentials = true; // 🔥 allows cookies in requests

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const login = async () => {
    await axios.post("http://localhost:8000/login");
    fetchUser();
  };

  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:8000/me");
      setUser(res.data.user);
    } catch (e) {
      setUser(null);
    }
  };

  const logout = async () => {
    await axios.post("http://localhost:8000/logout");
    setUser(null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Session-Based Auth Demo 🔐</h1>
      {user ? (
        <>
          <p>Welcome, {user}!</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
}
