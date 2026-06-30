import { Link, useNavigate } from "react-router-dom";
import { clearToken, getToken } from "../api";

export default function Navbar() {
  const navigate = useNavigate();
  const loggedIn = Boolean(getToken());

  function logout() {
    clearToken();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-20 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-semibold tracking-tight text-slate-900">
          Campus Track
          <span className="ml-2 rounded bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700">
            Lost & Found
          </span>
        </Link>

        <nav className="flex items-center gap-3">
          <Link className="text-sm font-medium text-slate-700 hover:text-slate-900" to="/">
            Home
          </Link>
          <Link className="text-sm font-medium text-slate-700 hover:text-slate-900" to="/dashboard">
            Dashboard
          </Link>
          {!loggedIn ? (
            <Link
              className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              to="/login"
            >
              Login
            </Link>
          ) : (
            <button
              className="rounded-lg border px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              onClick={logout}
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

