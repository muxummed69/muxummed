import React, { useState } from "react";
import { Link } from "react-router-dom";
import { DataTable } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { useStore } from "@/store/StoreContext";
import { formatCurrency, formatDate } from "@/lib/utils";

export function InvoicesPage() {
  const { state } = useStore();
  const [status, setStatus] = useState("All");

  const filtered = state.invoices.filter((invoice) =>
    status === "All" ? true : invoice.status === status
  );

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Invoices</h2>
          <p className="text-sm text-slate-500">Track receivables and customer balances.</p>
        </div>
        <div className="flex gap-2">
          <Select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="All">All Status</option>
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Partial">Partial</option>
          </Select>
          <Link to="/sales/invoices/new">
            <Button>Create Invoice</Button>
          </Link>
        </div>
      </Card>
      <DataTable
        data={filtered}
        columns={[
          {
            header: "Invoice",
            accessor: "id",
            render: (item) => <Link to={`/sales/invoices/${item.id}`}>{item.id}</Link>
          },
          {
            header: "Customer",
            accessor: "customerId",
            render: (item) =>
              state.customers.find((customer) => customer.id === item.customerId)?.name ??
              "Unknown"
          },
          { header: "Date", accessor: "date", render: (item) => formatDate(item.date) },
          {
            header: "Status",
            accessor: "status",
            render: (item) => (
              <Badge
                variant={
                  item.status === "Paid"
                    ? "success"
                    : item.status === "Partial"
                      ? "warning"
                      : "danger"
                }
              >
                {item.status}
              </Badge>
            )
          },
          {
            header: "Total",
            accessor: "total",
            render: (item) => formatCurrency(item.total)
          }
        ]}
      />
    </div>
  );
}
