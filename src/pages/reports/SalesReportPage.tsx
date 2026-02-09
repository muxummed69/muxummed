import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { formatCurrency } from "@/lib/utils";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { name: "Produce", total: 4200 },
  { name: "Dairy", total: 3200 },
  { name: "Grocery", total: 5200 },
  { name: "Bakery", total: 2100 }
];

export function SalesReportPage() {
  const [groupBy, setGroupBy] = useState("product");

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Sales Report</h2>
          <p className="text-sm text-slate-500">Analyze sales by segment.</p>
        </div>
        <Select value={groupBy} onChange={(event) => setGroupBy(event.target.value)}>
          <option value="product">By Product</option>
          <option value="category">By Category</option>
          <option value="cashier">By Cashier</option>
          <option value="day">By Day</option>
        </Select>
      </Card>
      <Card>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card>
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Segment</th>
              <th className="px-4 py-3">Total Sales</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.name} className="border-t border-slate-100">
                <td className="px-4 py-3">{row.name}</td>
                <td className="px-4 py-3">{formatCurrency(row.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
