import React, { useState } from "react";
import { Bell, ChevronDown, Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { getStoredRole, setStoredRole } from "@/lib/auth";
import { Role } from "@/store/types";

export function Topbar() {
  const [role, setRole] = useState<Role>(getStoredRole());

  const handleRoleChange = (newRole: Role) => {
    setRole(newRole);
    setStoredRole(newRole);
    window.location.reload();
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
      <div className="flex flex-1 items-center gap-3">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search invoices, products, customers..."
            className="pl-9"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-100">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-rose-500" />
        </button>
        <div className="relative flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700">
          <span className="h-8 w-8 rounded-full bg-brand-600 text-center text-sm leading-8 text-white">
            OG
          </span>
          <div>
            <p>Olivia Grant</p>
            <p className="text-xs text-slate-400">{role}</p>
          </div>
          <ChevronDown className="h-4 w-4 text-slate-400" />
          <select
            className="absolute inset-0 cursor-pointer opacity-0"
            value={role}
            onChange={(event) => handleRoleChange(event.target.value as Role)}
            aria-label="Select role"
          >
            <option value="Admin">Admin</option>
            <option value="Cashier">Cashier</option>
            <option value="Accountant">Accountant</option>
          </select>
        </div>
      </div>
    </header>
  );
}
