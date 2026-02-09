import React from "react";
import { Card } from "@/components/ui/Card";
import { useStore } from "@/store/StoreContext";
import { formatCurrency, formatDate } from "@/lib/utils";

export function PaymentsPage() {
  const { state } = useStore();

  return (
    <Card>
      <h2 className="text-lg font-semibold">Supplier Payments</h2>
      <p className="text-sm text-slate-500">Track outgoing payments to suppliers.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Method</th>
            </tr>
          </thead>
          <tbody>
            {state.payments.map((payment) => (
              <tr key={payment.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{payment.refId}</td>
                <td className="px-4 py-3">{payment.type}</td>
                <td className="px-4 py-3">{formatDate(payment.date)}</td>
                <td className="px-4 py-3">{formatCurrency(payment.amount)}</td>
                <td className="px-4 py-3">{payment.method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
