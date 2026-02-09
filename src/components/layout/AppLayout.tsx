import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Drawer } from "@/components/ui/Drawer";
import { useStore } from "@/store/StoreContext";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function AppLayout() {
  const [auditOpen, setAuditOpen] = useState(false);
  const { state } = useStore();

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs />
            <Button variant="outline" onClick={() => setAuditOpen(true)}>
              View Audit Log
            </Button>
          </div>
          <Outlet />
        </main>
      </div>
      <Drawer open={auditOpen} onClose={() => setAuditOpen(false)} title="Audit Log">
        <div className="space-y-4">
          {state.auditLogs.map((log) => (
            <div
              key={log.id}
              className="rounded-xl border border-slate-100 bg-slate-50 p-4"
            >
              <p className="text-sm font-semibold text-slate-700">{log.actor}</p>
              <p className="text-sm text-slate-600">
                {log.action} - <span className="font-medium">{log.target}</span>
              </p>
              <p className="text-xs text-slate-400">{formatDate(log.timestamp)}</p>
            </div>
          ))}
        </div>
      </Drawer>
    </div>
  );
}
