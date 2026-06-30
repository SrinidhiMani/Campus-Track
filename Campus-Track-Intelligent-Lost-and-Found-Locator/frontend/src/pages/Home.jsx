import { useEffect, useMemo, useState } from "react";
import { api } from "../api";
import ItemCard from "../components/ItemCard.jsx";

export default function Home() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadItems(searchText = "") {
    try {
      setError("");
      setLoading(true);
      const res = await api.get("/items", {
        params: searchText ? { search: searchText } : {}
      });
      setItems(res.data.items || []);
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to load items");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems("");
  }, []);

  const countText = useMemo(() => {
    if (loading) return "Loading...";
    return `${items.length} item(s) found`;
  }, [items.length, loading]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Campus Track Intelligent Lost and Found Locator
        </h1>
        <p className="mt-2 text-slate-700">
          Search posted lost/found items and help return them to the right owner.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            className="w-full rounded-xl border px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring"
            placeholder="Search by item name (e.g., ID card, wallet...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            onClick={() => loadItems(search)}
          >
            Search
          </button>
          <button
            className="rounded-xl border px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            onClick={() => {
              setSearch("");
              loadItems("");
            }}
          >
            Reset
          </button>
        </div>

        <div className="mt-4 text-sm text-slate-600">{countText}</div>
        {error ? <div className="mt-2 text-sm font-semibold text-rose-700">{error}</div> : null}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <ItemCard key={it._id} item={it} />
        ))}
      </section>
    </div>
  );
}

