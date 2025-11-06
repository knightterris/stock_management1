"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function AddIcon({ href }: { href: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Link
        href={href}
        className="grid h-14 w-14 place-items-center rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
        aria-label="Add new product"
      >
        <span className="text-2xl leading-none">+</span>
      </Link>
    </motion.div>
  );
}
