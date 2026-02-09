import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { useStore } from "@/store/StoreContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";

export function BillDetailPage() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const { toast } = useToast();
  const bill = state.bills.find((item) => item.id === id);
  const [payment, setPayment] = useState(0);

  if (!bill) {
    return (
      <Card>
        <p className="text-sm text-slate-500">Bill not found.</p>
      </Card>
    );
  }

  const supplier = state.suppliers.find((sup) => sup.id === bill.supplierId);

  const addPayment = () => {
    const updated = {
      ...bill,
      paid: Math.min(bill.total, bill.paid + payment),
      status:
        bill.paid + payment >= bill.total
          ? "Paid"
          : bill.paid + payment > 0
            ? "Partial"
            : "Unpaid"
    } as typeof bill;
    dispatch({ type: "UPDATE_BILL", payload: updated });
    dispatch({
      type: "ADD_PAYMENT",
      payload: {
        id: `pay-${Date.now()}`,
        refId: bill.id,
        type: "Bill",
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
            <h2 className="text-lg font-semibold">Bill {bill.id}</h2>
            <p className="text-sm text-slate-500">{supplier?.name}</p>
          </div>
          <Badge
            variant={
              bill.status === "Paid"
                ? "success"
                : bill.status === "Partial"
                  ? "warning"
                  : "danger"
            }
          >
            {bill.status}
          </Badge>
        </div>
        <p className="text-xs text-slate-500">Issued {formatDate(bill.date)}</p>
        <p className="text-xs text-slate-500">Due {formatDate(bill.dueDate)}</p>
      </Card>

      <Card>
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Cost</th>
              <th className="px-4 py-3">Amount</th>
            </tr>
          </thead>
          <tbody>
            {bill.items.map((item, index) => (
              <tr key={`${item.description}-${index}`} className="border-t border-slate-100">
                <td className="px-4 py-3">{item.description}</td>
                <td className="px-4 py-3">{item.qty}</td>
                <td className="px-4 py-3">{formatCurrency(item.cost)}</td>
                <td className="px-4 py-3">{formatCurrency(item.cost * item.qty)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end border-t border-slate-100 pt-4 text-sm">
          <div>
            <p>Total: {formatCurrency(bill.total)}</p>
            <p>Paid: {formatCurrency(bill.paid)}</p>
            <p className="font-semibold">Balance: {formatCurrency(bill.total - bill.paid)}</p>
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
        </div>
      </Card>
    </div>
  );
}
