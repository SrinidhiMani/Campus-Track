export default function ItemCard({ item }) {
  const badge =
    item.type === "lost"
      ? "bg-rose-50 text-rose-700 border-rose-200"
      : "bg-emerald-50 text-emerald-700 border-emerald-200";

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      {item.image ? (
        <img
          src={item.image}
          alt={item.name}
          className="h-44 w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex h-44 items-center justify-center bg-slate-100 text-sm text-slate-500">
          No image
        </div>
      )}

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
          <span className={`shrink-0 rounded-full border px-2 py-1 text-xs font-semibold ${badge}`}>
            {item.type.toUpperCase()}
          </span>
        </div>

        <p className="mt-2 line-clamp-3 text-sm text-slate-700">
          {item.description || "No description"}
        </p>

        <div className="mt-3 grid gap-1 text-xs text-slate-600">
          <div>
            <span className="font-semibold">Location:</span> {item.location}
          </div>
          <div>
            <span className="font-semibold">Date:</span>{" "}
            {item.date ? new Date(item.date).toLocaleDateString() : "-"}
          </div>
          <div>
            <span className="font-semibold">Posted by:</span>{" "}
            {item.userId?.name ? `${item.userId.name} (${item.userId.email})` : "Unknown"}
          </div>
        </div>
      </div>
    </div>
  );
}

