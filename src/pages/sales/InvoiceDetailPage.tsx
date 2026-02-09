import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { useStore } from "@/store/StoreContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";

export function InvoiceDetailPage() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const { toast } = useToast();
  const invoice = state.invoices.find((item) => item.id === id);
  const [payment, setPayment] = useState(0);

  if (!invoice) {
    return (
      <Card>
        <p className="text-sm text-slate-500">Invoice not found.</p>
      </Card>
    );
  }

  const customer = state.customers.find((cust) => cust.id === invoice.customerId);

  const addPayment = () => {
    const updated = {
      ...invoice,
      paid: Math.min(invoice.total, invoice.paid + payment),
      status:
        invoice.paid + payment >= invoice.total
          ? "Paid"
          : invoice.paid + payment > 0
            ? "Partial"
            : "Unpaid"
    } as typeof invoice;
    dispatch({ type: "UPDATE_INVOICE", payload: updated });
    dispatch({
      type: "ADD_PAYMENT",
      payload: {
        id: `pay-${Date.now()}`,
        refId: invoice.id,
        type: "Invoice",
        amount: payment,
        date: new Date().toISOString(),
        method: "Bank"
      }
    });
    toast({ type: "success", title: "Payment recorded" });
    setPayment(0);
  };

  return (
    <div className="space-y-4">
      <Card className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Invoice {invoice.id}</h2>
            <p className="text-sm text-slate-500">{customer?.name}</p>
          </div>
          <Badge
            variant={
              invoice.status === "Paid"
                ? "success"
                : invoice.status === "Partial"
                  ? "warning"
                  : "danger"
            }
          >
            {invoice.status}
          </Badge>
        </div>
        <p className="text-xs text-slate-500">Issued {formatDate(invoice.date)}</p>
        <p className="text-xs text-slate-500">Due {formatDate(invoice.dueDate)}</p>
      </Card>

      <Card>
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={`${item.description}-${index}`} className="border-t border-slate-100">
                <td className="px-4 py-3">{item.description}</td>
                <td className="px-4 py-3">{item.qty}</td>
                <td className="px-4 py-3">{formatCurrency(item.price)}</td>
                <td className="px-4 py-3">{formatCurrency(item.price * item.qty)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end border-t border-slate-100 pt-4 text-sm">
          <div>
            <p>Total: {formatCurrency(invoice.total)}</p>
            <p>Paid: {formatCurrency(invoice.paid)}</p>
            <p className="font-semibold">Balance: {formatCurrency(invoice.total - invoice.paid)}</p>
          </div>
        </div>
      </Card>

      <Card className="space-y-3">
        <h3 className="text-sm font-semibold">Add payment</h3>
        <div className="flex flex-wrap gap-3">
          <Input
            type="number"
            value={payment}
            onChange={(event) => setPayment(Number(event.target.value))}
            className="max-w-xs"
          />
          <Button onClick={addPayment}>Record Payment</Button>
          <Button variant="outline">Download PDF</Button>
        </div>
      </Card>
    </div>
  );
}
