import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import { setToken } from "../utils/auth";
import { FaEnvelope, FaLock } from "react-icons/fa";
export default function Login() {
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
      const res = await API.post("/auth/login", { email, password });
      setToken(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
    setLoading(false);
  };
  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80')",
      }}
    >
      <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-10 rounded-2xl shadow-lg w-[380px] text-center">
        <h2 className="text-2xl font-bold text-white mb-6">Login</h2>

        {error && (
          <p className="text-red-300 text-sm bg-red-900/40 py-2 rounded mb-4">
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute top-3 left-3 text-gray-300" />
            <input
              type="email"
              placeholder="Email ID"
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/30 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute top-3 left-3 text-gray-300" />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/30 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Remember me + Forgot password */}
          <div className="flex justify-between items-center text-sm text-white/80">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="accent-indigo-500" />
              <span>Remember me</span>
            </label>
            <button type="button" className="hover:underline">
              Forgot Password?
            </button>
          </div>
          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-md hover:bg-gray-100 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        {/* Sign up link */}
        <p className="text-sm text-white/80 mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-white font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
