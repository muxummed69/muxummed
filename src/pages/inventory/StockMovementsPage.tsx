import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { useStore } from "@/store/StoreContext";
import { formatDate } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";

export function StockMovementsPage() {
  const { state, dispatch } = useStore();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [productId, setProductId] = useState(state.products[0]?.id ?? "");
  const [type, setType] = useState("Adjustment");
  const [qty, setQty] = useState(0);
  const [reason, setReason] = useState("");

  const handleSave = () => {
    const movement = {
      id: `stk-${Date.now()}`,
      productId,
      type: type as "In" | "Out" | "Adjustment",
      qty,
      reason,
      date: new Date().toISOString()
    };
    dispatch({ type: "ADD_STOCK_MOVEMENT", payload: movement });
    toast({ type: "success", title: "Stock movement added" });
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <Card className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Stock Movements</h2>
          <p className="text-sm text-slate-500">Track inventory adjustments.</p>
        </div>
        <Button onClick={() => setOpen(true)}>New Adjustment</Button>
      </Card>
      <Card>
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Reason</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {state.stockMovements.map((movement) => (
              <tr key={movement.id} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  {state.products.find((product) => product.id === movement.productId)?.name}
                </td>
                <td className="px-4 py-3">{movement.type}</td>
                <td className="px-4 py-3">{movement.qty}</td>
                <td className="px-4 py-3">{movement.reason}</td>
                <td className="px-4 py-3">{formatDate(movement.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create Adjustment"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </div>
        }
      >
        <div className="space-y-3">
          <Select value={productId} onChange={(event) => setProductId(event.target.value)}>
            {state.products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </Select>
          <Select value={type} onChange={(event) => setType(event.target.value)}>
            <option value="In">Stock In</option>
            <option value="Out">Stock Out</option>
            <option value="Adjustment">Adjustment</option>
          </Select>
          <Input type="number" value={qty} onChange={(event) => setQty(Number(event.target.value))} />
          <Input value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Reason" />
        </div>
      </Modal>
    </div>
  );
}
