import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/store/StoreContext";
import { formatCurrency } from "@/lib/utils";

export function InventoryReportPage() {
  const { state } = useStore();

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Inventory Report</h2>
          <p className="text-sm text-slate-500">Stock on hand and valuation.</p>
        </div>
        <Button variant="outline">Export Report</Button>
      </Card>
      <Card>
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Value</th>
            </tr>
          </thead>
          <tbody>
            {state.products.slice(0, 12).map((product) => (
              <tr key={product.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{product.name}</td>
                <td className="px-4 py-3">{product.stock}</td>
                <td className="px-4 py-3">{formatCurrency(product.stock * product.cost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
