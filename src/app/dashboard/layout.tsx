import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "70vh" }}>
      {/* <aside style={{ width: 220, borderRight: "1px solid #eee", padding: 16 }}>
        <strong>Dashboard</strong>
        <nav style={{ marginTop: 12 }}>
          <a href="/inventory">Inventory</a>
          <br />
          <a href="/products">Products</a>
        </nav>
      </aside> */}
      <section style={{ padding: 24, flex: 1 }}>{children}</section>
    </div>
  );
}
