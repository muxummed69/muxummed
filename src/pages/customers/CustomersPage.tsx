import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { useStore } from "@/store/StoreContext";
import { formatCurrency } from "@/lib/utils";

export function CustomersPage() {
  const { state } = useStore();

  return (
    <Card>
      <h2 className="text-lg font-semibold">Customers</h2>
      <p className="text-sm text-slate-500">Customer balances and statements.</p>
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
            {state.customers.map((customer) => (
              <tr key={customer.id} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  <Link to={`/customers/${customer.id}`} className="text-brand-600">
                    {customer.name}
                  </Link>
                </td>
                <td className="px-4 py-3">{customer.phone}</td>
                <td className="px-4 py-3">{formatCurrency(customer.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
