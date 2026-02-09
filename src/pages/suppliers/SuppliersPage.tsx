import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { useStore } from "@/store/StoreContext";
import { formatCurrency } from "@/lib/utils";

export function SuppliersPage() {
  const { state } = useStore();

  return (
    <Card>
      <h2 className="text-lg font-semibold">Suppliers</h2>
      <p className="text-sm text-slate-500">Supplier balances and statements.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Balance</th>
            </tr>
          </thead>
          <tbody>
            {state.suppliers.map((supplier) => (
              <tr key={supplier.id} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  <Link to={`/suppliers/${supplier.id}`} className="text-brand-600">
                    {supplier.name}
                  </Link>
                </td>
                <td className="px-4 py-3">{supplier.phone}</td>
                <td className="px-4 py-3">{formatCurrency(supplier.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
