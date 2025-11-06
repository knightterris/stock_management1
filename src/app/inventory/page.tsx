import InventoryGrid from "@/components/inventory/InventoryGrid";
import AddIcon from "@/components/ui/Add";
import type { InventoryItem } from "@/components/inventory/InventoryCard";

const demo: InventoryItem[] = [
  {
    id: "SKU-AX1",
    imageUrl: "https://picsum.photos/seed/ax1/600/400",
    name: "Apple Watch Band",
    price: 19.9,
    stock: 12,
    active: true,
  },
  {
    id: "SKU-BB9",
    imageUrl: "https://picsum.photos/seed/bb9/600/400",
    name: "Bluetooth Speaker",
    price: 59.0,
    stock: 3,
    active: true,
  },
  {
    id: "SKU-CC2",
    imageUrl: "https://picsum.photos/seed/cc2/600/400",
    name: "USB-C Cable 1m",
    price: 8.0,
    stock: 80,
    active: true,
  },
  {
    id: "SKU-DD5",
    imageUrl: "https://picsum.photos/seed/dd5/600/400",
    name: "Laptop Stand",
    price: 29.0,
    stock: 9,
    active: false,
  },
  {
    id: "SKU-EE7",
    imageUrl: "https://picsum.photos/seed/ee7/600/400",
    name: "Wireless Mouse",
    price: 24.5,
    stock: 45,
    active: true,
  },
];

export default async function InventoryPage() {
  // Replace demo with DB fetch later
  return (
    <>
      <div className="mb-4">
        <h1 className="text-2xl font-semibold">Inventory</h1>
        <p className="text-sm text-gray-600">
          Manage stock levels and products.
        </p>
      </div>

      <InventoryGrid items={demo} />
      <AddIcon href="/products/new" />
    </>
  );
}
