import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useStore } from "@/store/StoreContext";
import { User } from "@/store/types";
import { useToast } from "@/components/ui/Toast";

const emptyUser: User = {
  id: "",
  name: "",
  email: "",
  role: "Cashier",
  status: "Invited"
};

export function UsersSettingsPage() {
  const { state, dispatch } = useStore();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User>(emptyUser);

  const handleSave = () => {
    if (user.id) {
      dispatch({ type: "UPDATE_USER", payload: user });
    } else {
      dispatch({ type: "ADD_USER", payload: { ...user, id: `user-${Date.now()}` } });
    }
    toast({ type: "success", title: "User saved" });
    setOpen(false);
    setUser(emptyUser);
  };

  return (
    <div className="space-y-4">
      <Card className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Users & Roles</h2>
          <p className="text-sm text-slate-500">Manage access permissions.</p>
        </div>
        <Button onClick={() => setOpen(true)}>Add User</Button>
      </Card>
      <Card>
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {state.users.map((userItem) => (
              <tr key={userItem.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{userItem.name}</td>
                <td className="px-4 py-3">{userItem.email}</td>
                <td className="px-4 py-3">{userItem.role}</td>
                <td className="px-4 py-3">{userItem.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card>
        <h3 className="text-sm font-semibold">Permissions matrix</h3>
        <div className="mt-3 grid gap-2 text-xs text-slate-500">
          {["Sales", "Purchases", "Inventory", "Reports", "Settings"].map((area) => (
            <div key={area} className="flex items-center gap-4">
              <span className="w-24 text-sm text-slate-600">{area}</span>
              {["Admin", "Accountant", "Cashier"].map((role) => (
                <label key={`${area}-${role}`} className="flex items-center gap-1">
                  <input type="checkbox" defaultChecked={role !== "Cashier" || area === "Sales"} />
                  {role}
                </label>
              ))}
            </div>
          ))}
        </div>
      </Card>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={user.id ? "Edit User" : "Add User"}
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
            placeholder="Name"
            value={user.name}
            onChange={(event) => setUser({ ...user, name: event.target.value })}
          />
          <Input
            placeholder="Email"
            value={user.email}
            onChange={(event) => setUser({ ...user, email: event.target.value })}
          />
          <Select
            value={user.role}
            onChange={(event) => setUser({ ...user, role: event.target.value as User["role"] })}
          >
            <option value="Admin">Admin</option>
            <option value="Accountant">Accountant</option>
            <option value="Cashier">Cashier</option>
          </Select>
        </div>
      </Modal>
    </div>
  );
}
