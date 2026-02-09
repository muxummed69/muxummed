import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/utils";

export function ProfitLossPage() {
  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Profit & Loss</h2>
          <p className="text-sm text-slate-500">Overview of income and expenses.</p>
        </div>
        <div className="flex gap-2">
          <Input type="date" />
          <Input type="date" />
          <Button variant="outline">Export CSV</Button>
          <Button variant="outline">Export PDF</Button>
        </div>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <p className="text-sm text-slate-500">Total Income</p>
          <p className="text-2xl font-semibold">{formatCurrency(128000)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Total Expenses</p>
          <p className="text-2xl font-semibold">{formatCurrency(82400)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Gross Profit</p>
          <p className="text-2xl font-semibold">{formatCurrency(45600)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Net Profit</p>
          <p className="text-2xl font-semibold">{formatCurrency(28600)}</p>
        </Card>
      </div>
      <Card>
        <h3 className="text-sm font-semibold">Income Breakdown</h3>
        <table className="mt-3 min-w-full text-sm">
          <tbody>
            <tr className="border-t border-slate-100">
              <td className="px-4 py-3">Retail Sales</td>
              <td className="px-4 py-3 text-right">{formatCurrency(92000)}</td>
            </tr>
            <tr className="border-t border-slate-100">
              <td className="px-4 py-3">Wholesale Invoices</td>
              <td className="px-4 py-3 text-right">{formatCurrency(36000)}</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}
