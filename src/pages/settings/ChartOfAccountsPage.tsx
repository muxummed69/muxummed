import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useStore } from "@/store/StoreContext";
import { Account } from "@/store/types";
import { useToast } from "@/components/ui/Toast";

const emptyAccount: Account = {
  id: "",
  name: "",
  type: "Asset",
  enabled: true
};

export function ChartOfAccountsPage() {
  const { state, dispatch } = useStore();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [account, setAccount] = useState<Account>(emptyAccount);

  const handleSave = () => {
    if (account.id) {
      dispatch({ type: "UPDATE_ACCOUNT", payload: account });
    } else {
      dispatch({ type: "ADD_ACCOUNT", payload: { ...account, id: `acc-${Date.now()}` } });
    }
    toast({ type: "success", title: "Account saved" });
    setOpen(false);
    setAccount(emptyAccount);
  };

  return (
    <div className="space-y-4">
      <Card className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Chart of Accounts</h2>
          <p className="text-sm text-slate-500">Manage your accounting structure.</p>
        </div>
        <Button onClick={() => setOpen(true)}>Add Account</Button>
      </Card>
      <Card>
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Account</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {state.accounts.map((item) => (
              <tr key={item.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{item.name}</td>
                <td className="px-4 py-3">{item.type}</td>
                <td className="px-4 py-3">
                  <label className="flex items-center gap-2 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      checked={item.enabled}
                      onChange={(event) =>
                        dispatch({
                          type: "UPDATE_ACCOUNT",
                          payload: { ...item, enabled: event.target.checked }
                        })
                      }
                    />
                    {item.enabled ? "Enabled" : "Disabled"}
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={account.id ? "Edit Account" : "Add Account"}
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
          <Input
            placeholder="Account name"
            value={account.name}
            onChange={(event) => setAccount({ ...account, name: event.target.value })}
          />
          <Select
            value={account.type}
            onChange={(event) =>
              setAccount({ ...account, type: event.target.value as Account["type"] })
            }
          >
            <option value="Asset">Asset</option>
            <option value="Liability">Liability</option>
            <option value="Equity">Equity</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </Select>
        </div>
      </Modal>
    </div>
  );
}
