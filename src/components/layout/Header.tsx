"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { routes } from "@/config/routes";

const navItems = [
  { href: routes.dashboard, label: "Dashboard" },
  { href: routes.inventory, label: "Inventory" },
  { href: routes.products, label: "Products" },
  { href: routes.orders, label: "Orders" },
  { href: routes.suppliers, label: "Suppliers" },
  { href: routes.alerts, label: "Alerts" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // close mobile menu when navigating
    setOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="header"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        backdropFilter: "saturate(180%) blur(8px)",
        background: "rgba(255,255,255,0.7)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
        boxShadow: scrolled ? "0 6px 18px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 16,
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link
          href={routes.home}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <motion.div
            layoutId="logo"
            style={{ fontWeight: 700, letterSpacing: 0.2 }}
          >
            Stock<span style={{ opacity: 0.7 }}>Management</span>
          </motion.div>
        </Link>

        {/* Desktop nav */}
        <nav className="nav-desktop" style={{ display: "none" }}>
          <ul
            style={{
              display: "flex",
              gap: 18,
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href} style={{ position: "relative" }}>
                  <Link
                    href={item.href}
                    style={{
                      textDecoration: "none",
                      color: "#111",
                      fontSize: 14,
                    }}
                  >
                    {item.label}
                  </Link>
                  <AnimatePresence>
                    {active && (
                      <motion.div
                        layoutId="nav-underline"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          height: 2,
                          bottom: -6,
                          borderRadius: 2,
                          background: "#111",
                        }}
                      />
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right side actions */}
        <div
          className="actions"
          style={{ display: "flex", gap: 8, alignItems: "center" }}
        >
          <Link href={routes.login ?? "/"} style={{ fontSize: 14 }}>
            Login
          </Link>
          <Link href={routes.register ?? "/"} style={{ fontSize: 14 }}>
            Register
          </Link>
        </div>
      </div>

      {/* small responsive CSS without Tailwind */}
      <style>{`
        @media (min-width: 900px) {
          .nav-desktop { display: block !important; }
          .menu-btn { display: none !important; }
        }
      `}</style>
    </motion.header>
  );
}
