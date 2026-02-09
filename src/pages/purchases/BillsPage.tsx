import React, { useState } from "react";
import { Link } from "react-router-dom";
import { DataTable } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { useStore } from "@/store/StoreContext";
import { formatCurrency, formatDate } from "@/lib/utils";

export function BillsPage() {
  const { state } = useStore();
  const [status, setStatus] = useState("All");

  const filtered = state.bills.filter((bill) =>
    status === "All" ? true : bill.status === status
  );

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Bills</h2>
          <p className="text-sm text-slate-500">Manage supplier bills and payables.</p>
        </div>
        <div className="flex gap-2">
          <Select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="All">All Status</option>
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Partial">Partial</option>
          </Select>
          <Link to="/purchases/bills/new">
            <Button>Create Bill</Button>
          </Link>
        </div>
      </Card>
      <DataTable
        data={filtered}
        columns={[
          {
            header: "Bill",
            accessor: "id",
            render: (item) => <Link to={`/purchases/bills/${item.id}`}>{item.id}</Link>
          },
          {
            header: "Supplier",
            accessor: "supplierId",
            render: (item) =>
              state.suppliers.find((supplier) => supplier.id === item.supplierId)?.name ??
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
            header: "Amount",
            accessor: "total",
            render: (item) => formatCurrency(item.total)
          }
        ]}
      />
    </div>
  );
}
