import React, { useState } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../contex/authContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let response = await axios.post("http://localhost:5600/api/auth/login", {
        email,
        password,
      });
      if (response.data.sucess) {
        login(response.data.user);
        console.log(response);
        localStorage.setItem("token", response.data.token);
        if (response.data.user.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/employee-dashboard");
        }
      }
    } catch (err) {
      const message = err.response?.data?.error || "Server Error";
      setError(message);
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="h-[40vh] bg-teal-700 flex items-center justify-center">
        <h1 className="text-white text-2xl font-medium">
          Employee Management System
        </h1>
      </div>

      <div className="max-w-sm mx-auto bg-white shadow-lg rounded-md p-6 -mt-28">
        <h2 className="text-xl font-medium mb-5">Login</h2>
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Username"
              autoComplete="off"
              required
              className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-teal-600"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              autoComplete="new-password"
              required
              className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-teal-600"
            />
          </div>

          <div className="flex items-center justify-between text-sm mb-5">
            <label className="flex items-center gap-1">
              <input type="checkbox" className="accent-teal-700" />
              Remember me
            </label>
            <span className="text-teal-700 cursor-pointer">
              Forgot password?
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-teal-700 text-white py-2 rounded hover:bg-teal-800 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
