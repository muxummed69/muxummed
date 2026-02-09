import React, { useMemo, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useStore } from "@/store/StoreContext";
import { formatCurrency } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";

const schema = z.object({
  customerId: z.string().min(1),
  dueDate: z.string().min(1),
  notes: z.string().optional(),
  items: z
    .array(
      z.object({
        description: z.string().min(1),
        qty: z.coerce.number().min(1),
        price: z.coerce.number().min(0)
      })
    )
    .min(1)
});

type FormValues = z.infer<typeof schema>;

export function NewInvoicePage() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      customerId: "",
      dueDate: "",
      notes: "",
      items: [{ description: "", qty: 1, price: 0 }]
    }
  });

  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = watch("items");
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.qty * item.price, 0),
    [items]
  );

  const onSubmit = (values: FormValues) => {
    setLoading(true);
    const newInvoice = {
      id: `inv-${Date.now()}`,
      customerId: values.customerId,
      date: new Date().toISOString(),
      dueDate: values.dueDate,
      status: "Unpaid" as const,
      items: values.items,
      notes: values.notes,
      total,
      paid: 0
    };
    dispatch({ type: "ADD_INVOICE", payload: newInvoice });
    dispatch({
      type: "ADD_AUDIT",
      payload: {
        id: `log-${Date.now()}`,
        actor: "Olivia",
        action: "Created invoice",
        target: newInvoice.id,
        timestamp: new Date().toISOString()
      }
    });
    toast({ type: "success", title: "Invoice created" });
    setTimeout(() => {
      setLoading(false);
      navigate(`/sales/invoices/${newInvoice.id}`);
    }, 600);
  };

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">New Invoice</h2>
        <p className="text-sm text-slate-500">Create a new customer invoice.</p>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-slate-600">Customer</label>
            <Select {...register("customerId")}>
              <option value="">Select customer</option>
              {state.customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </Select>
            {errors.customerId && (
              <p className="text-xs text-rose-500">Customer is required.</p>
            )}
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Due date</label>
            <Input type="date" {...register("dueDate")} />
            {errors.dueDate && (
              <p className="text-xs text-rose-500">Due date is required.</p>
            )}
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Notes</label>
          <Input {...register("notes")} placeholder="Add delivery instructions" />
        </div>
        <div className="space-y-3">
          {fields.map((field, index) => (
            <div key={field.id} className="grid gap-3 md:grid-cols-4">
              <Input
                {...register(`items.${index}.description` as const)}
                placeholder="Item description"
              />
              <Input
                type="number"
                min={1}
                {...register(`items.${index}.qty` as const)}
                placeholder="Qty"
              />
              <Input
                type="number"
                min={0}
                {...register(`items.${index}.price` as const)}
                placeholder="Price"
              />
              <div className="flex items-center gap-2">
                <Button type="button" variant="outline" onClick={() => remove(index)}>
                  Remove
                </Button>
                {index === fields.length - 1 && (
                  <Button type="button" variant="ghost" onClick={() => append({ description: "", qty: 1, price: 0 })}>
                    Add Item
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <p className="text-sm text-slate-600">Total</p>
          <p className="text-lg font-semibold">{formatCurrency(total)}</p>
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Invoice"}
        </Button>
      </form>
    </Card>
  );
}
