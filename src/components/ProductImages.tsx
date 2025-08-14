"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductImages({ images }: { images: string[] }) {
  const list = Array.isArray(images) ? images : [];
  const [current, setCurrent] = useState(list[0] || "/placeholder.png");

  if (list.length === 0) return <div>No images available</div>;

  return (
    <div className="flex gap-4">
      {/* Thumbnails */}
      <div className="flex flex-col gap-2">
        {list.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(src)}
            className={`group w-20 h-20 rounded-md overflow-hidden border transition-all duration-200 cursor-pointer
              ${current === src ? "border-blue-500 ring-2 ring-blue-200"
                                 : "border-gray-200 hover:border-blue-400"}`}
          >
            {/* bg-gray-50 to make hover visible */}
            <div className="w-full h-full bg-gray-50">
              <Image
                src={src}
                alt={`Thumb ${i + 1}`}
                width={120}
                height={120}
                className="w-full h-full object-contain opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-200"
                draggable={false}
              />
            </div>
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="flex-1 rounded-md bg-gray-100 p-4">
        <Image
          src={current}
          alt="Product image"
          width={600}
          height={600}
          className="w-full h-auto max-h-[550px] object-contain"
          priority
        />
      </div>
    </div>
  );
}
