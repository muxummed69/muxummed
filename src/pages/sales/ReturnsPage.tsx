import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { useStore } from "@/store/StoreContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";

export function ReturnsPage() {
  const { state } = useStore();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [saleId, setSaleId] = useState(state.sales[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [method, setMethod] = useState("Cash");

  const handleCreate = () => {
    toast({ type: "success", title: "Return created" });
    setOpen(false);
  };

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Returns</h2>
          <p className="text-sm text-slate-500">Process refunds and exchanges.</p>
        </div>
        <Button onClick={() => setOpen(true)}>Create Return</Button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Sale</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Refund</th>
            </tr>
          </thead>
          <tbody>
            {state.sales.map((sale) => (
              <tr key={sale.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{sale.id}</td>
                <td className="px-4 py-3">{formatDate(sale.date)}</td>
                <td className="px-4 py-3">{formatCurrency(sale.total * 0.2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create Return"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate}>Save Return</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-600">Sale / Invoice</label>
            <Select value={saleId} onChange={(event) => setSaleId(event.target.value)}>
              {state.sales.map((sale) => (
                <option key={sale.id} value={sale.id}>
                  {sale.id}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Quantity to return</label>
            <Input type="number" value={qty} onChange={(event) => setQty(Number(event.target.value))} />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Refund method</label>
            <Select value={method} onChange={(event) => setMethod(event.target.value)}>
              <option value="Cash">Cash</option>
              <option value="Mobile">Mobile</option>
              <option value="Bank">Bank</option>
            </Select>
          </div>
        </div>
      </Modal>
    </Card>
  );
}
