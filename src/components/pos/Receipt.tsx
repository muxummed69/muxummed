import React from "react";
import { Sale } from "@/store/types";
import { formatCurrency, formatDate } from "@/lib/utils";

export function Receipt({ sale }: { sale: Sale }) {
  return (
    <div className="space-y-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm">
      <div className="text-center">
        <p className="text-base font-semibold">Muxummed Supermarket</p>
        <p className="text-xs text-slate-500">Retail Invoice #{sale.id}</p>
        <p className="text-xs text-slate-500">{formatDate(sale.date)}</p>
      </div>
      <div className="space-y-2">
        {sale.items.map((item) => (
          <div key={item.productId} className="flex justify-between">
            <span>
              {item.name} x{item.qty}
            </span>
            <span>{formatCurrency(item.price * item.qty - item.discount)}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200 pt-3">
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>{formatCurrency(sale.total)}</span>
        </div>
        <p className="mt-2 text-xs text-slate-500">Paid via {sale.paymentMethod}</p>
      </div>
    </div>
  );
}
