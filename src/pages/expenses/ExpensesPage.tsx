import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useStore } from "@/store/StoreContext";
import { Expense } from "@/store/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";

const emptyExpense: Expense = {
  id: "",
  category: "Utilities",
  amount: 0,
  paidFrom: "Cash",
  date: "",
  note: "",
  attachmentName: ""
};

export function ExpensesPage() {
  const { state, dispatch } = useStore();
  const { toast } = useToast();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<Expense | null>(null);
  const [expense, setExpense] = useState<Expense>(emptyExpense);

  const handleSave = () => {
    const newExpense = { ...expense, id: `exp-${Date.now()}`, date: expense.date || new Date().toISOString() };
    dispatch({ type: "ADD_EXPENSE", payload: newExpense });
    toast({ type: "success", title: "Expense added" });
    setDrawerOpen(false);
    setExpense(emptyExpense);
  };

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Expenses</h2>
          <p className="text-sm text-slate-500">Track operational costs and receipts.</p>
        </div>
        <Button onClick={() => setDrawerOpen(true)}>Add Expense</Button>
      </Card>
      <Card>
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Paid From</th>
              <th className="px-4 py-3">Amount</th>
            </tr>
          </thead>
          <tbody>
            {state.expenses.map((item) => (
              <tr
                key={item.id}
                className="cursor-pointer border-t border-slate-100 hover:bg-slate-50"
                onClick={() => {
                  setSelected(item);
                  setDetailOpen(true);
                }}
              >
                <td className="px-4 py-3">{item.category}</td>
                <td className="px-4 py-3">{formatDate(item.date)}</td>
                <td className="px-4 py-3">{item.paidFrom}</td>
                <td className="px-4 py-3">{formatCurrency(item.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Add Expense">
        <div className="space-y-3">
          <Select value={expense.category} onChange={(event) => setExpense({ ...expense, category: event.target.value })}>
            <option value="Utilities">Utilities</option>
            <option value="Logistics">Logistics</option>
            <option value="Rent">Rent</option>
            <option value="Maintenance">Maintenance</option>
          </Select>
          <Input
            type="number"
            placeholder="Amount"
            value={expense.amount}
            onChange={(event) => setExpense({ ...expense, amount: Number(event.target.value) })}
          />
          <Select
            value={expense.paidFrom}
            onChange={(event) => setExpense({ ...expense, paidFrom: event.target.value as Expense["paidFrom"] })}
          >
            <option value="Cash">Cash</option>
            <option value="Bank">Bank</option>
            <option value="Mobile">Mobile</option>
          </Select>
          <Input
            type="date"
            value={expense.date}
            onChange={(event) => setExpense({ ...expense, date: event.target.value })}
          />
          <Input
            placeholder="Note"
            value={expense.note}
            onChange={(event) => setExpense({ ...expense, note: event.target.value })}
          />
          <Input
            type="file"
            onChange={(event) =>
              setExpense({ ...expense, attachmentName: event.target.files?.[0]?.name ?? "" })
            }
          />
          <Button onClick={handleSave}>Save Expense</Button>
        </div>
      </Drawer>

      <Drawer open={detailOpen} onClose={() => setDetailOpen(false)} title="Expense Detail">
        {selected && (
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-slate-700">{selected.category}</p>
            <p>Date: {formatDate(selected.date)}</p>
            <p>Amount: {formatCurrency(selected.amount)}</p>
            <p>Paid from: {selected.paidFrom}</p>
            <p>Note: {selected.note}</p>
            <p>Attachment: {selected.attachmentName || "None"}</p>
          </div>
        )}
      </Drawer>
    </div>
  );
}
