import React from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/utils";

export function BalanceSheetPage() {
  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Balance Sheet</h2>
          <p className="text-sm text-slate-500">Assets, liabilities, and equity.</p>
        </div>
        <Input type="date" />
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <h3 className="text-sm font-semibold">Assets</h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Cash</span>
              <span>{formatCurrency(34000)}</span>
            </div>
            <div className="flex justify-between">
              <span>Inventory</span>
              <span>{formatCurrency(52000)}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total Assets</span>
              <span>{formatCurrency(86000)}</span>
            </div>
          </div>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold">Liabilities</h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Accounts Payable</span>
              <span>{formatCurrency(12000)}</span>
            </div>
            <div className="flex justify-between">
              <span>Short-term Loans</span>
              <span>{formatCurrency(8000)}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total Liabilities</span>
              <span>{formatCurrency(20000)}</span>
            </div>
          </div>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold">Equity</h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Owner's Equity</span>
              <span>{formatCurrency(40000)}</span>
            </div>
            <div className="flex justify-between">
              <span>Retained Earnings</span>
              <span>{formatCurrency(26000)}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total Equity</span>
              <span>{formatCurrency(66000)}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
