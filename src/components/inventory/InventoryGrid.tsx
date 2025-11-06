"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import InventoryRowCard, { type InventoryItem } from "./InventoryCard";

export default function InventoryGrid({ items }: { items: InventoryItem[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.name.toLowerCase().includes(q) || i.id.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or SKU…"
          className="w-full max-w-sm rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
        <div className="text-sm text-gray-600">
          Showing {filtered.length} of {items.length}
        </div>
      </div>

      {/* Single-column list */}
      <motion.div layout className="flex flex-col gap-4">
        <AnimatePresence>
          {filtered.map((item) => (
            <InventoryRowCard key={item.id} item={item} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
