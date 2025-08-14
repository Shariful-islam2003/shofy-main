"use client";

export default function StarRating({
  rating,
  count,
}: {
  rating: number;
  count?: number;
}) {
  const r = Math.max(0, Math.min(5, rating || 0));

  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`text-xl ${i < Math.round(r) ? "text-amber-500" : "text-gray-300"}`}
          >
            ★
          </span>
        ))}
      </div>
      <span className="text-sm text-gray-700">
        ({r.toFixed(1)} reviews{count ? ` • ${count}` : ""})
      </span>
    </div>
  );
}
