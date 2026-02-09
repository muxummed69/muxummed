import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { useStore } from "@/store/StoreContext";
import { formatCurrency, formatDate } from "@/lib/utils";

export function CustomerDetailPage() {
  const { id } = useParams();
  const { state } = useStore();
  const customer = state.customers.find((item) => item.id === id);
  const [tab, setTab] = useState("overview");

  const invoices = useMemo(
    () => state.invoices.filter((inv) => inv.customerId === id),
    [state.invoices, id]
  );

  if (!customer) {
    return (
      <Card>
        <p className="text-sm text-slate-500">Customer not found.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-lg font-semibold">{customer.name}</h2>
        <p className="text-sm text-slate-500">Balance: {formatCurrency(customer.balance)}</p>
      </Card>
      <Tabs
        tabs={[
          { id: "overview", label: "Overview" },
          { id: "invoices", label: "Invoices" },
          { id: "payments", label: "Payments" },
          { id: "statement", label: "Statement" }
        ]}
        active={tab}
        onChange={setTab}
      />
      {tab === "overview" && (
        <Card>
          <p className="text-sm text-slate-600">Phone: {customer.phone}</p>
          <p className="text-sm text-slate-600">Open invoices: {invoices.length}</p>
        </Card>
      )}
      {tab === "invoices" && (
        <Card>
          <table className="min-w-full text-sm">
            <thead className="text-left text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Invoice</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">{invoice.id}</td>
                  <td className="px-4 py-3">{formatDate(invoice.date)}</td>
                  <td className="px-4 py-3">{formatCurrency(invoice.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      {tab === "payments" && (
        <Card>
          <p className="text-sm text-slate-500">Payments history will appear here.</p>
        </Card>
      )}
      {tab === "statement" && (
        <Card>
          <p className="text-sm text-slate-500">Running balance statement (mocked).</p>
          <div className="mt-4 space-y-2 text-sm">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex justify-between">
                <span>{invoice.id}</span>
                <span>{formatCurrency(invoice.total - invoice.paid)}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
