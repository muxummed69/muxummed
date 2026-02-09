import React from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableSkeleton } from "@/components/ui/DataTable";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useStore } from "@/store/StoreContext";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar
} from "recharts";

const salesTrend = [
  { name: "Mon", sales: 1200 },
  { name: "Tue", sales: 1650 },
  { name: "Wed", sales: 1420 },
  { name: "Thu", sales: 2100 },
  { name: "Fri", sales: 2400 },
  { name: "Sat", sales: 3200 },
  { name: "Sun", sales: 2900 }
];

const topProducts = [
  { name: "Milk 1L", sold: 420 },
  { name: "Tomatoes", sold: 380 },
  { name: "Rice 5kg", sold: 310 },
  { name: "Bread", sold: 280 },
  { name: "Chicken", sold: 240 }
];

export function DashboardPage() {
  const { state } = useStore();

  const totalSales = state.sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalExpenses = state.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const cashBalance = totalSales - totalExpenses;
  const lowStock = state.products.filter((product) => product.stock <= product.reorderLevel);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          { label: "Today Sales", value: formatCurrency(3420) },
          { label: "Month Sales", value: formatCurrency(64500) },
          { label: "Expenses", value: formatCurrency(totalExpenses) },
          { label: "Net Profit", value: formatCurrency(23200) },
          { label: "Cash Balance", value: formatCurrency(cashBalance) },
          { label: "Low Stock Items", value: `${lowStock.length} items` }
        ].map((card) => (
          <Card key={card.label}>
            <CardDescription>{card.label}</CardDescription>
            <CardTitle className="mt-2 text-2xl">{card.value}</CardTitle>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Sales trend</CardTitle>
              <CardDescription>Daily revenue for the past week</CardDescription>
            </div>
          </CardHeader>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesTrend}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Top selling products</CardTitle>
              <CardDescription>Top 5 items this month</CardDescription>
            </div>
          </CardHeader>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProducts}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sold" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Recent transactions</CardTitle>
            <CardDescription>Sales, purchases, and expenses</CardDescription>
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {state.sales.slice(0, 4).map((sale) => (
                <tr key={sale.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">Sale</td>
                  <td className="px-4 py-3">{sale.id}</td>
                  <td className="px-4 py-3">{formatDate(sale.date)}</td>
                  <td className="px-4 py-3">{formatCurrency(sale.total)}</td>
                </tr>
              ))}
              {state.bills.slice(0, 2).map((bill) => (
                <tr key={bill.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">Purchase</td>
                  <td className="px-4 py-3">{bill.id}</td>
                  <td className="px-4 py-3">{formatDate(bill.date)}</td>
                  <td className="px-4 py-3">{formatCurrency(bill.total)}</td>
                </tr>
              ))}
              {state.expenses.slice(0, 2).map((expense) => (
                <tr key={expense.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">Expense</td>
                  <td className="px-4 py-3">{expense.category}</td>
                  <td className="px-4 py-3">{formatDate(expense.date)}</td>
                  <td className="px-4 py-3">{formatCurrency(expense.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Button variant="secondary">New Sale (POS)</Button>
        <Button variant="outline">Add Expense</Button>
        <Button variant="outline">Add Product</Button>
        <Button variant="outline">Create Purchase Bill</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Loading state</CardTitle>
              <CardDescription>Mock sync in progress</CardDescription>
            </div>
          </CardHeader>
          <TableSkeleton />
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Error state</CardTitle>
              <CardDescription>Sample API alert</CardDescription>
            </div>
          </CardHeader>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
            Failed to sync supplier data. Retry in 5 minutes.
          </div>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Empty state</CardTitle>
              <CardDescription>Tasks queue</CardDescription>
            </div>
          </CardHeader>
          <div className="rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-500">
            No pending approvals. You're all caught up.
          </div>
        </Card>
      </div>
    </div>
  );
}
