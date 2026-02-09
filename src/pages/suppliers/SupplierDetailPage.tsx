import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { useStore } from "@/store/StoreContext";
import { formatCurrency, formatDate } from "@/lib/utils";

export function SupplierDetailPage() {
  const { id } = useParams();
  const { state } = useStore();
  const supplier = state.suppliers.find((item) => item.id === id);
  const [tab, setTab] = useState("overview");

  const bills = useMemo(() => state.bills.filter((bill) => bill.supplierId === id), [state.bills, id]);

  if (!supplier) {
    return (
      <Card>
        <p className="text-sm text-slate-500">Supplier not found.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-lg font-semibold">{supplier.name}</h2>
        <p className="text-sm text-slate-500">Balance: {formatCurrency(supplier.balance)}</p>
      </Card>
      <Tabs
        tabs={[
          { id: "overview", label: "Overview" },
          { id: "bills", label: "Bills" },
          { id: "payments", label: "Payments" },
          { id: "statement", label: "Statement" }
        ]}
        active={tab}
        onChange={setTab}
      />
      {tab === "overview" && (
        <Card>
          <p className="text-sm text-slate-600">Phone: {supplier.phone}</p>
          <p className="text-sm text-slate-600">Open bills: {bills.length}</p>
        </Card>
      )}
      {tab === "bills" && (
        <Card>
          <table className="min-w-full text-sm">
            <thead className="text-left text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Bill</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Total</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((bill) => (
                <tr key={bill.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">{bill.id}</td>
                  <td className="px-4 py-3">{formatDate(bill.date)}</td>
                  <td className="px-4 py-3">{formatCurrency(bill.total)}</td>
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
            {bills.map((bill) => (
              <div key={bill.id} className="flex justify-between">
                <span>{bill.id}</span>
                <span>{formatCurrency(bill.total - bill.paid)}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
