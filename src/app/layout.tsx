import "../styles/globals.css";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";

export const metadata = {
  title: "Stock Management",
  description: "Stock dashboard",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main style={{ padding: 16 }}>{children}</main>
      </body>
    </html>
  );
}
