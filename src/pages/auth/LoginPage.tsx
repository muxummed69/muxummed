import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { setStoredRole } from "@/lib/auth";
import { Role } from "@/store/types";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  remember: z.boolean().optional(),
  role: z.enum(["Admin", "Cashier", "Accountant"])
});

type FormValues = z.infer<typeof schema>;

export function LoginPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      remember: true,
      role: "Admin"
    }
  });

  const onSubmit = (values: FormValues) => {
    setStoredRole(values.role as Role);
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-soft">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="text-sm text-slate-500">
            Sign in to manage sales, inventory, and finances.
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="text-xs font-semibold text-slate-600">Email</label>
            <Input type="email" {...register("email")} placeholder="name@company.com" />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Password</label>
            <Input type="password" {...register("password")} placeholder="••••••••" />
            {errors.password && (
              <p className="mt-1 text-xs text-rose-500">{errors.password.message}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Role</label>
            <Select {...register("role")}>
              <option value="Admin">Admin</option>
              <option value="Cashier">Cashier</option>
              <option value="Accountant">Accountant</option>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" {...register("remember")} />
              Remember me
            </label>
            <button type="button" className="text-sm text-brand-600">
              Forgot password?
            </button>
          </div>
          <Button type="submit" className="w-full">
            Sign in
          </Button>
        </form>
      </div>
    </div>
  );
}
