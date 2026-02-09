export type Role = "Admin" | "Cashier" | "Accountant";

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  cost: number;
  price: number;
  stock: number;
  reorderLevel: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  balance: number;
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  balance: number;
}

export interface SaleItem {
  productId: string;
  name: string;
  qty: number;
  price: number;
  discount: number;
}

export interface Sale {
  id: string;
  date: string;
  cashier: string;
  items: SaleItem[];
  total: number;
  paymentMethod: "Cash" | "Mobile" | "Bank";
  status: "Completed" | "Held" | "Refunded";
}

export interface Invoice {
  id: string;
  customerId: string;
  date: string;
  dueDate: string;
  status: "Paid" | "Unpaid" | "Partial";
  items: Array<{ description: string; qty: number; price: number }>;
  notes?: string;
  total: number;
  paid: number;
}

export interface Bill {
  id: string;
  supplierId: string;
  date: string;
  dueDate: string;
  status: "Paid" | "Unpaid" | "Partial";
  items: Array<{ description: string; qty: number; cost: number }>;
  notes?: string;
  total: number;
  paid: number;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  paidFrom: "Cash" | "Bank" | "Mobile";
  date: string;
  note?: string;
  attachmentName?: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  type: "In" | "Out" | "Adjustment";
  qty: number;
  reason: string;
  date: string;
}

export interface Payment {
  id: string;
  refId: string;
  type: "Invoice" | "Bill" | "Sale" | "Expense";
  amount: number;
  date: string;
  method: "Cash" | "Bank" | "Mobile";
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: "Active" | "Invited";
}

export interface Account {
  id: string;
  name: string;
  type: "Asset" | "Liability" | "Equity" | "Income" | "Expense";
  enabled: boolean;
}

export interface AppState {
  products: Product[];
  customers: Customer[];
  suppliers: Supplier[];
  sales: Sale[];
  invoices: Invoice[];
  bills: Bill[];
  expenses: Expense[];
  stockMovements: StockMovement[];
  payments: Payment[];
  auditLogs: AuditLog[];
  users: User[];
  accounts: Account[];
  heldSale?: Sale;
}
