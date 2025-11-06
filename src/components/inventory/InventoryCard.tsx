"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export type InventoryItem = {
  id: string;
  imageUrl: string;
  name: string;
  price: number;
  stock: number;
  active?: boolean;
};

export default function InventoryCard({ item }: { item: InventoryItem }) {
  const [enabled, setEnabled] = useState(Boolean(item.active));

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:flex-row"
    >
      {/* Left: long/rect image area */}
      <div className="relative w-full overflow-hidden rounded-lg bg-gray-100 md:w-[360px] md:shrink-0">
        {/* 16:9 rectangle; adjusts to any image orientation */}
        <div className="relative aspect-[1/1]">
          <Image
            alt={item.name}
            src={item.imageUrl}
            fill
            className="object-cover"
            sizes="(min-width:1280px) 360px, (min-width:768px) 320px, 100vw"
          />
        </div>
      </div>

      {/* Right: content */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold">{item.name}</h3>
            <p className="text-xs text-gray-500">SKU: {item.id}</p>
          </div>

          {/* Toggle */}
          <button
            onClick={() => setEnabled((v) => !v)}
            className={[
              "inline-flex h-6 w-11 items-center rounded-full border transition-colors",
              enabled
                ? "border-green-200 bg-green-500"
                : "border-gray-300 bg-gray-200",
            ].join(" ")}
            aria-pressed={enabled}
            aria-label="Toggle active"
          >
            <span
              className={[
                "h-5 w-5 transform rounded-full bg-white shadow transition-transform",
                enabled ? "translate-x-5" : "translate-x-1",
              ].join(" ")}
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-lg font-bold">${item.price.toFixed(2)}</span>
          <span
            className={[
              "rounded-full px-2 py-0.5 text-xs font-medium",
              item.stock <= 0
                ? "bg-red-100 text-red-700"
                : item.stock < 10
                ? "bg-yellow-100 text-yellow-800"
                : "bg-emerald-100 text-emerald-700",
            ].join(" ")}
          >
            Stock: {item.stock}
          </span>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Action href={`/products/${item.id}`} label="View" variant="ghost" />
          <Action href={`/products/${item.id}/edit`} label="Quick Edit" />
          <Action href={`/products/${item.id}/edit`} label="Edit" />
          <Danger
            onClick={() =>
              confirm(`Delete ${item.name}?`) && alert("TODO: delete")
            }
          >
            Delete
          </Danger>
        </div>
      </div>
    </motion.article>
  );
}

function Action({
  href,
  label,
  variant = "primary",
}: {
  href: string;
  label: string;
  variant?: "primary" | "ghost";
}) {
  return (
    <motion.span whileTap={{ scale: 0.96 }}>
      <Link
        href={href}
        className={[
          "rounded-md px-3 py-1 text-sm",
          variant === "ghost"
            ? "text-gray-700 hover:bg-gray-100"
            : "bg-blue-600 text-white hover:bg-blue-700",
        ].join(" ")}
      >
        {label}
      </Link>
    </motion.span>
  );
}

function Danger({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="rounded-md bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
    >
      {children}
    </motion.button>
  );
}
