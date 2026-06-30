import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, setToken } from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (mode === "signup") {
        const res = await api.post("/auth/signup", { name, email, password });
        setMessage(res.data.message || "Signup successful. Now login.");
        setMode("login");
      } else {
        const res = await api.post("/auth/login", { email, password });
        setToken(res.data.token);
        setMessage(res.data.message || "Login successful");
        navigate("/dashboard");
      }
    } catch (e2) {
      setError(e2?.response?.data?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">
          {mode === "login" ? "Login" : "Create account"}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {mode === "login"
            ? "Login to add lost/found items."
            : "Sign up to start posting lost/found items."}
        </p>

        <form className="mt-5 space-y-3" onSubmit={submit}>
          {mode === "signup" ? (
            <div>
              <label className="text-sm font-semibold text-slate-700">Name</label>
              <input
                className="mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>
          ) : null}

          <div>
            <label className="text-sm font-semibold text-slate-700">Email</label>
            <input
              className="mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              type="email"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Password</label>
            <input
              className="mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              type="password"
            />
          </div>

          {error ? <div className="text-sm font-semibold text-rose-700">{error}</div> : null}
          {message ? <div className="text-sm font-semibold text-emerald-700">{message}</div> : null}

          <button
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Sign up"}
          </button>
        </form>

        <div className="mt-4 text-sm text-slate-700">
          {mode === "login" ? "New here?" : "Already have an account?"}{" "}
          <button
            className="font-semibold text-indigo-700 hover:underline"
            onClick={() => {
              setError("");
              setMessage("");
              setMode(mode === "login" ? "signup" : "login");
            }}
          >
            {mode === "login" ? "Create one" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

