import React from "react";
import { Card } from "@/components/ui/Card";
import { useStore } from "@/store/StoreContext";
import { formatCurrency, formatDate } from "@/lib/utils";

export function ReceiptsPage() {
  const { state } = useStore();

  return (
    <Card>
      <h2 className="text-lg font-semibold">Receipts</h2>
      <p className="text-sm text-slate-500">Completed POS receipts.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Receipt</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Cashier</th>
              <th className="px-4 py-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {state.sales.map((sale) => (
              <tr key={sale.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{sale.id}</td>
                <td className="px-4 py-3">{formatDate(sale.date)}</td>
                <td className="px-4 py-3">{sale.cashier}</td>
                <td className="px-4 py-3">{formatCurrency(sale.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
