import React from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/utils";

export function CashFlowPage() {
  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Cash Flow</h2>
          <p className="text-sm text-slate-500">Operating, investing, financing.</p>
        </div>
        <div className="flex gap-2">
          <Input type="date" />
          <Input type="date" />
        </div>
      </Card>
      <Card>
        <h3 className="text-sm font-semibold">Operating Activities</h3>
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Cash from sales</span>
            <span>{formatCurrency(62000)}</span>
          </div>
          <div className="flex justify-between">
            <span>Payments to suppliers</span>
            <span>-{formatCurrency(38000)}</span>
          </div>
        </div>
      </Card>
      <Card>
        <h3 className="text-sm font-semibold">Investing Activities</h3>
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>New equipment</span>
            <span>-{formatCurrency(8000)}</span>
          </div>
        </div>
      </Card>
      <Card>
        <h3 className="text-sm font-semibold">Financing Activities</h3>
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Owner investment</span>
            <span>{formatCurrency(15000)}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
