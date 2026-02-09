import React from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

export function CompanySettingsPage() {
  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Company Profile</h2>
        <p className="text-sm text-slate-500">Update company settings and fiscal year.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Input placeholder="Company name" defaultValue="Muxummed Retail" />
        <Input placeholder="Address" defaultValue="24 Market Street, Springfield" />
        <Select defaultValue="USD">
          <option value="USD">USD - US Dollar</option>
          <option value="EUR">EUR - Euro</option>
          <option value="GBP">GBP - British Pound</option>
        </Select>
        <Input type="file" />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-600">Fiscal year start</label>
        <Input type="date" defaultValue="2024-01-01" className="max-w-xs" />
      </div>
      <Button>Save Changes</Button>
    </Card>
  );
}
