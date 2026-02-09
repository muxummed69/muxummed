import React, { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Receipt } from "@/components/pos/Receipt";
import { useStore } from "@/store/StoreContext";
import { formatCurrency } from "@/lib/utils";
import { Sale, SaleItem } from "@/store/types";
import { useToast } from "@/components/ui/Toast";

export function PosPage() {
  const { state, dispatch } = useStore();
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [barcode, setBarcode] = useState("");
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"Cash" | "Mobile" | "Bank">("Cash");
  const [amountReceived, setAmountReceived] = useState(0);
  const [cart, setCart] = useState<SaleItem[]>(state.heldSale?.items ?? []);
  const [completedSale, setCompletedSale] = useState<Sale | null>(null);

  const categories = ["All", ...new Set(state.products.map((product) => product.category))];

  const filtered = useMemo(() => {
    return state.products.filter((product) => {
      const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "All" || product.category === category;
      const matchesBarcode = !barcode || product.barcode.includes(barcode);
      return matchesQuery && matchesCategory && matchesBarcode;
    });
  }, [state.products, query, category, barcode]);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty - item.discount,
    0
  );
  const total = subtotal;

  const handleAddToCart = (itemId: string) => {
    const product = state.products.find((prod) => prod.id === itemId);
    if (!product) return;
    setCart((prev) => {
      const existing = prev.find((line) => line.productId === product.id);
      if (existing) {
        return prev.map((line) =>
          line.productId === product.id
            ? { ...line, qty: line.qty + 1 }
            : line
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          qty: 1,
          price: product.price,
          discount: 0
        }
      ];
    });
  };

  const updateQty = (productId: string, qty: number) => {
    setCart((prev) =>
      prev.map((line) =>
        line.productId === productId ? { ...line, qty: Math.max(1, qty) } : line
      )
    );
  };

  const updateDiscount = (productId: string, discount: number) => {
    setCart((prev) =>
      prev.map((line) =>
        line.productId === productId ? { ...line, discount: Math.max(0, discount) } : line
      )
    );
  };

  const removeItem = (productId: string) => {
    setCart((prev) => prev.filter((line) => line.productId !== productId));
  };

  const handleCompleteSale = () => {
    const newSale: Sale = {
      id: `sale-${Date.now()}`,
      date: new Date().toISOString(),
      cashier: "Amara",
      items: cart,
      total,
      paymentMethod,
      status: "Completed"
    };
    dispatch({ type: "ADD_SALE", payload: newSale });
    dispatch({ type: "ADD_AUDIT", payload: {
      id: `log-${Date.now()}`,
      actor: "Amara",
      action: "Completed sale",
      target: newSale.id,
      timestamp: new Date().toISOString()
    }});
    setCompletedSale(newSale);
    setReceiptOpen(true);
    setPaymentOpen(false);
    setCart([]);
    dispatch({ type: "SET_HELD_SALE", payload: undefined });
    toast({ type: "success", title: "Sale completed", message: "Receipt generated." });
  };

  const handleHoldSale = () => {
    const hold: Sale = {
      id: `hold-${Date.now()}`,
      date: new Date().toISOString(),
      cashier: "Amara",
      items: cart,
      total,
      paymentMethod: "Cash",
      status: "Held"
    };
    dispatch({ type: "SET_HELD_SALE", payload: hold });
    toast({ type: "info", title: "Sale held", message: "You can resume this later." });
  };

  const handleResumeHold = () => {
    if (state.heldSale) {
      setCart(state.heldSale.items);
      toast({ type: "success", title: "Held sale resumed" });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <Card className="space-y-4">
        <div className="flex flex-wrap gap-3">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            className="max-w-sm"
          />
          <Select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </Select>
          <Input
            value={barcode}
            onChange={(event) => setBarcode(event.target.value)}
            placeholder="Scan barcode"
            className="max-w-xs"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <button
              key={product.id}
              onClick={() => handleAddToCart(product.id)}
              className="rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-brand-500 hover:shadow-soft"
            >
              <p className="text-sm font-semibold text-slate-800">{product.name}</p>
              <p className="text-xs text-slate-500">{product.category}</p>
              <p className="mt-2 text-sm font-semibold text-brand-600">
                {formatCurrency(product.price)}
              </p>
              <p className="text-xs text-slate-400">Stock {product.stock}</p>
            </button>
          ))}
        </div>
      </Card>

      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Cart</h2>
          <Button variant="ghost" onClick={() => setCart([])}>
            Clear
          </Button>
        </div>
        <div className="space-y-3">
          {cart.length === 0 && (
            <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-400">
              No items in cart. Add products to start.
            </p>
          )}
          {cart.map((item) => (
            <div
              key={item.productId}
              className="rounded-xl border border-slate-100 bg-slate-50 p-3"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-700">{item.name}</p>
                <button
                  onClick={() => removeItem(item.productId)}
                  className="text-xs text-rose-500"
                >
                  Remove
                </button>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                <Input
                  type="number"
                  value={item.qty}
                  min={1}
                  onChange={(event) => updateQty(item.productId, Number(event.target.value))}
                  className="w-20"
                />
                <span>Qty</span>
                <Input
                  type="number"
                  value={item.discount}
                  min={0}
                  onChange={(event) =>
                    updateDiscount(item.productId, Number(event.target.value))
                  }
                  className="w-20"
                />
                <span>Discount</span>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Tax</span>
            <span>Included</span>
          </div>
          <div className="mt-2 flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={handleHoldSale} disabled={cart.length === 0}>
            Hold Sale
          </Button>
          <Button variant="outline" onClick={handleResumeHold} disabled={!state.heldSale}>
            Resume Held
          </Button>
        </div>
        <Button onClick={() => setPaymentOpen(true)} disabled={cart.length === 0}>
          Complete Sale
        </Button>
      </Card>

      <Modal
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        title="Payment"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setPaymentOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCompleteSale}>Complete Sale</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-600">Payment Method</label>
            <Select
              value={paymentMethod}
              onChange={(event) =>
                setPaymentMethod(event.target.value as "Cash" | "Mobile" | "Bank")
              }
            >
              <option value="Cash">Cash</option>
              <option value="Mobile">Mobile</option>
              <option value="Bank">Bank</option>
            </Select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Amount Received</label>
            <Input
              type="number"
              value={amountReceived}
              onChange={(event) => setAmountReceived(Number(event.target.value))}
            />
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm">
            <p>Change due: {formatCurrency(Math.max(amountReceived - total, 0))}</p>
          </div>
        </div>
      </Modal>

      <Modal open={receiptOpen} onClose={() => setReceiptOpen(false)} title="Receipt">
        {completedSale && <Receipt sale={completedSale} />}
      </Modal>
    </div>
  );
}
