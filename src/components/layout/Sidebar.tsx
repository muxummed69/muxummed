import React, { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Receipt,
  ShoppingCart,
  FileText,
  RotateCcw,
  Truck,
  Boxes,
  PackageSearch,
  Wallet,
  Users,
  Building2,
  BarChart3,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getStoredRole } from "@/lib/auth";

const navGroups = [
  {
    label: "Dashboard",
    items: [{ label: "Overview", icon: LayoutGrid, to: "/dashboard" }]
  },
  {
    label: "Sales",
    items: [
      { label: "POS", icon: ShoppingCart, to: "/pos" },
      { label: "Invoices", icon: FileText, to: "/sales/invoices" },
      { label: "Receipts", icon: Receipt, to: "/sales/receipts" },
      { label: "Returns", icon: RotateCcw, to: "/sales/returns" }
    ]
  },
  {
    label: "Purchases",
    items: [
      { label: "Bills", icon: Truck, to: "/purchases/bills" },
      { label: "Payments", icon: Wallet, to: "/purchases/payments" }
    ]
  },
  {
    label: "Inventory",
    items: [
      { label: "Products", icon: Boxes, to: "/inventory/products" },
      { label: "Stock Movements", icon: PackageSearch, to: "/inventory/stock-movements" }
    ]
  },
  {
    label: "Expenses",
    items: [{ label: "Expenses", icon: Wallet, to: "/expenses" }]
  },
  {
    label: "Customers",
    items: [{ label: "Customers", icon: Users, to: "/customers" }]
  },
  {
    label: "Suppliers",
    items: [{ label: "Suppliers", icon: Building2, to: "/suppliers" }]
  },
  {
    label: "Reports",
    items: [
      { label: "Profit & Loss", icon: BarChart3, to: "/reports/profit-loss" },
      { label: "Balance Sheet", icon: BarChart3, to: "/reports/balance-sheet" },
      { label: "Cash Flow", icon: BarChart3, to: "/reports/cash-flow" },
      { label: "Sales Report", icon: BarChart3, to: "/reports/sales" },
      { label: "Inventory Report", icon: BarChart3, to: "/reports/inventory" }
    ]
  },
  {
    label: "Settings",
    items: [
      { label: "Company", icon: Settings, to: "/settings/company" },
      { label: "Users & Roles", icon: Settings, to: "/settings/users" },
      { label: "Chart of Accounts", icon: Settings, to: "/settings/chart-of-accounts" }
    ]
  }
];

const roleAccess: Record<string, string[]> = {
  Admin: navGroups.flatMap((group) => group.items.map((item) => item.to)),
  Cashier: ["/dashboard", "/pos", "/sales/invoices", "/sales/returns", "/sales/receipts"],
  Accountant: [
    "/dashboard",
    "/reports/profit-loss",
    "/reports/balance-sheet",
    "/reports/cash-flow",
    "/reports/sales",
    "/reports/inventory",
    "/settings/company",
    "/settings/users",
    "/settings/chart-of-accounts"
  ]
};

export function Sidebar() {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const role = getStoredRole();

  const availableGroups = useMemo(() => {
    return navGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => roleAccess[role].includes(item.to))
      }))
      .filter((group) => group.items.length > 0);
  }, [role]);

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2 px-6 py-6">
        <div className="h-10 w-10 rounded-xl bg-brand-600 text-center text-lg font-bold leading-10 text-white">
          MQ
        </div>
        <div>
          <p className="text-base font-semibold text-slate-900">Muxummed Retail</p>
          <p className="text-xs text-slate-500">Supermarket Accounting</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-6">
        {availableGroups.map((group) => {
          const isOpen = openGroups[group.label] ?? true;
          return (
            <div key={group.label} className="mb-4">
              <button
                className="flex w-full items-center justify-between px-2 text-xs font-semibold uppercase tracking-wide text-slate-400"
                onClick={() =>
                  setOpenGroups((prev) => ({
                    ...prev,
                    [group.label]: !isOpen
                  }))
                }
              >
                <span>{group.label}</span>
                <span className="text-sm">{isOpen ? "-" : "+"}</span>
              </button>
              {isOpen && (
                <nav className="mt-2 space-y-1">
                  {group.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100",
                          isActive && "bg-brand-50 text-brand-700"
                        )
                      }
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
