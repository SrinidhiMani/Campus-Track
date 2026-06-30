import { useEffect, useState } from "react";
import { api } from "../api";
import ItemCard from "../components/ItemCard.jsx";

// Convert a file to base64 data URL for simple storage
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("lost"); // lost or found
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState("");

  async function loadItems() {
    try {
      setError("");
      setLoading(true);
      const res = await api.get("/items");
      setItems(res.data.items || []);
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to load items");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function onFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    // Keep images small for demos (base64 grows quickly)
    if (file.size > 1024 * 1024) {
      setError("Please upload an image under 1MB (for base64 demo).");
      return;
    }
    setError("");
    const b64 = await fileToBase64(file);
    setImage(b64);
  }

  async function addItem(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const payload = { name, description, type, location, date, image };
      const res = await api.post("/items/add", payload);
      setMessage(res.data.message || "Item added");

      // Reset form
      setName("");
      setDescription("");
      setType("lost");
      setLocation("");
      setDate("");
      setImage("");

      // Refresh list
      await loadItems();
    } catch (e2) {
      setError(e2?.response?.data?.message || "Failed to add item");
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Dashboard</h2>
        <p className="mt-2 text-sm text-slate-600">
          Post a lost item or found item. Images are stored as base64 for simplicity.
        </p>

        <form className="mt-5 grid gap-4 md:grid-cols-2" onSubmit={addItem}>
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Item name</label>
            <input
              className="mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Wallet, ID card, Earbuds..."
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea
              className="mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Any details like color, brand, marks..."
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Type</label>
            <select
              className="mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Location</label>
            <input
              className="mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Library, CSE Block, Cafeteria..."
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Date</label>
            <input
              className="mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type="date"
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Image (optional)</label>
            <input
              className="mt-1 w-full rounded-xl border bg-white px-4 py-3 text-sm"
              type="file"
              accept="image/*"
              onChange={onFileChange}
            />
          </div>

          {image ? (
            <div className="md:col-span-2">
              <div className="text-sm font-semibold text-slate-700">Preview</div>
              <img src={image} alt="preview" className="mt-2 h-48 w-full rounded-xl object-cover" />
            </div>
          ) : null}

          <div className="md:col-span-2">
            {error ? <div className="text-sm font-semibold text-rose-700">{error}</div> : null}
            {message ? <div className="text-sm font-semibold text-emerald-700">{message}</div> : null}
          </div>

          <div className="md:col-span-2">
            <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
              Add item
            </button>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-900">All items</h3>
        <button
          className="rounded-xl border px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          onClick={loadItems}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <ItemCard key={it._id} item={it} />
        ))}
      </section>
    </div>
  );
}

