import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import { setToken } from "../utils/auth";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await API.post("/auth/signup", { name, email, password });
      setToken(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
    setLoading(false);
  };
  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://wallpaperaccess.com/full/2637581.jpg')", // same as login bg
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-xl border border-white/30 p-10 rounded-2xl shadow-lg w-[400px] text-center"
      >
        <h2 className="text-3xl font-bold text-white mb-6">Sign Up</h2>

        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        {/* Name */}
        <div className="relative mb-4">
          <FaUser className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-300" />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-10 py-2 rounded-lg bg-white/30 text-white placeholder-gray-200 focus:ring-2 focus:ring-purple-400 outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        {/* Email */}
        <div className="relative mb-4">
          <FaEnvelope className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-300" />
          <input
            type="email"
            placeholder="Email ID"
            className="w-full px-10 py-2 rounded-lg bg-white/30 text-white placeholder-gray-200 focus:ring-2 focus:ring-purple-400 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        {/* Password */}
        <div className="relative mb-4">
          <FaLock className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-300" />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-10 py-2 rounded-lg bg-white/30 text-white placeholder-gray-200 focus:ring-2 focus:ring-purple-400 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg bg-purple-600 text-white font-semibold shadow-md hover:bg-purple-700 transition ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Signing up..." : "Sign Up"}
        </button>
        <p className="text-sm text-gray-200 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-300 font-medium hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
