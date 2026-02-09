import {
  Account,
  AuditLog,
  Bill,
  Customer,
  Expense,
  Invoice,
  Payment,
  Product,
  Sale,
  StockMovement,
  Supplier,
  User
} from "@/store/types";

export const products: Product[] = [
  {
    id: "prod-01",
    name: "Fresh Tomatoes 1kg",
    sku: "VEG-1001",
    barcode: "880100100101",
    category: "Produce",
    cost: 1.2,
    price: 2.5,
    stock: 120,
    reorderLevel: 30
  },
  {
    id: "prod-02",
    name: "Red Apples 1kg",
    sku: "FRU-1002",
    barcode: "880100100102",
    category: "Produce",
    cost: 1.6,
    price: 3.2,
    stock: 80,
    reorderLevel: 25
  },
  {
    id: "prod-03",
    name: "Bananas Bunch",
    sku: "FRU-1003",
    barcode: "880100100103",
    category: "Produce",
    cost: 1.1,
    price: 2.1,
    stock: 95,
    reorderLevel: 20
  },
  {
    id: "prod-04",
    name: "Whole Milk 1L",
    sku: "DRY-2001",
    barcode: "880200100201",
    category: "Dairy",
    cost: 0.8,
    price: 1.6,
    stock: 140,
    reorderLevel: 40
  },
  {
    id: "prod-05",
    name: "Greek Yogurt Cup",
    sku: "DRY-2002",
    barcode: "880200100202",
    category: "Dairy",
    cost: 0.7,
    price: 1.5,
    stock: 70,
    reorderLevel: 20
  },
  {
    id: "prod-06",
    name: "Cheddar Cheese 250g",
    sku: "DRY-2003",
    barcode: "880200100203",
    category: "Dairy",
    cost: 2.4,
    price: 4.5,
    stock: 50,
    reorderLevel: 15
  },
  {
    id: "prod-07",
    name: "Brown Bread Loaf",
    sku: "BAK-3001",
    barcode: "880300100301",
    category: "Bakery",
    cost: 1.0,
    price: 2.2,
    stock: 55,
    reorderLevel: 15
  },
  {
    id: "prod-08",
    name: "Croissant Pack",
    sku: "BAK-3002",
    barcode: "880300100302",
    category: "Bakery",
    cost: 1.3,
    price: 2.8,
    stock: 40,
    reorderLevel: 12
  },
  {
    id: "prod-09",
    name: "Eggs 12 Pack",
    sku: "DRY-2004",
    barcode: "880200100204",
    category: "Dairy",
    cost: 1.9,
    price: 3.5,
    stock: 90,
    reorderLevel: 25
  },
  {
    id: "prod-10",
    name: "Rice 5kg",
    sku: "GRC-4001",
    barcode: "880400100401",
    category: "Grocery",
    cost: 6.5,
    price: 9.9,
    stock: 60,
    reorderLevel: 15
  },
  {
    id: "prod-11",
    name: "Pasta Penne 500g",
    sku: "GRC-4002",
    barcode: "880400100402",
    category: "Grocery",
    cost: 0.9,
    price: 1.8,
    stock: 130,
    reorderLevel: 30
  },
  {
    id: "prod-12",
    name: "Tomato Sauce Jar",
    sku: "GRC-4003",
    barcode: "880400100403",
    category: "Grocery",
    cost: 1.2,
    price: 2.4,
    stock: 90,
    reorderLevel: 20
  },
  {
    id: "prod-13",
    name: "Olive Oil 1L",
    sku: "GRC-4004",
    barcode: "880400100404",
    category: "Grocery",
    cost: 5.4,
    price: 8.9,
    stock: 35,
    reorderLevel: 12
  },
  {
    id: "prod-14",
    name: "Breakfast Cereal",
    sku: "GRC-4005",
    barcode: "880400100405",
    category: "Grocery",
    cost: 2.3,
    price: 4.2,
    stock: 45,
    reorderLevel: 15
  },
  {
    id: "prod-15",
    name: "Chicken Breast 1kg",
    sku: "MEA-5001",
    barcode: "880500100501",
    category: "Meat",
    cost: 4.6,
    price: 7.9,
    stock: 35,
    reorderLevel: 10
  },
  {
    id: "prod-16",
    name: "Beef Mince 1kg",
    sku: "MEA-5002",
    barcode: "880500100502",
    category: "Meat",
    cost: 6.0,
    price: 9.9,
    stock: 25,
    reorderLevel: 8
  },
  {
    id: "prod-17",
    name: "Salmon Fillet 500g",
    sku: "SEA-6001",
    barcode: "880600100601",
    category: "Seafood",
    cost: 5.5,
    price: 9.2,
    stock: 18,
    reorderLevel: 6
  },
  {
    id: "prod-18",
    name: "Orange Juice 1L",
    sku: "BEV-7001",
    barcode: "880700100701",
    category: "Beverages",
    cost: 1.7,
    price: 3.1,
    stock: 75,
    reorderLevel: 20
  },
  {
    id: "prod-19",
    name: "Sparkling Water 6pk",
    sku: "BEV-7002",
    barcode: "880700100702",
    category: "Beverages",
    cost: 2.0,
    price: 3.8,
    stock: 65,
    reorderLevel: 18
  },
  {
    id: "prod-20",
    name: "Coffee Beans 500g",
    sku: "BEV-7003",
    barcode: "880700100703",
    category: "Beverages",
    cost: 4.5,
    price: 7.6,
    stock: 38,
    reorderLevel: 12
  },
  {
    id: "prod-21",
    name: "Laundry Detergent",
    sku: "HOM-8001",
    barcode: "880800100801",
    category: "Household",
    cost: 4.1,
    price: 7.2,
    stock: 40,
    reorderLevel: 10
  },
  {
    id: "prod-22",
    name: "Dish Soap 750ml",
    sku: "HOM-8002",
    barcode: "880800100802",
    category: "Household",
    cost: 1.5,
    price: 2.9,
    stock: 85,
    reorderLevel: 20
  },
  {
    id: "prod-23",
    name: "Paper Towels 4pk",
    sku: "HOM-8003",
    barcode: "880800100803",
    category: "Household",
    cost: 2.2,
    price: 4.1,
    stock: 44,
    reorderLevel: 12
  },
  {
    id: "prod-24",
    name: "Toilet Paper 12pk",
    sku: "HOM-8004",
    barcode: "880800100804",
    category: "Household",
    cost: 4.8,
    price: 8.5,
    stock: 30,
    reorderLevel: 10
  },
  {
    id: "prod-25",
    name: "Baby Diapers M",
    sku: "HOM-8005",
    barcode: "880800100805",
    category: "Household",
    cost: 7.5,
    price: 12.9,
    stock: 22,
    reorderLevel: 8
  },
  {
    id: "prod-26",
    name: "Potato Chips",
    sku: "SNK-9001",
    barcode: "880900100901",
    category: "Snacks",
    cost: 1.0,
    price: 2.0,
    stock: 120,
    reorderLevel: 30
  },
  {
    id: "prod-27",
    name: "Chocolate Bar",
    sku: "SNK-9002",
    barcode: "880900100902",
    category: "Snacks",
    cost: 0.6,
    price: 1.4,
    stock: 150,
    reorderLevel: 40
  },
  {
    id: "prod-28",
    name: "Mixed Nuts 250g",
    sku: "SNK-9003",
    barcode: "880900100903",
    category: "Snacks",
    cost: 2.1,
    price: 3.9,
    stock: 60,
    reorderLevel: 15
  },
  {
    id: "prod-29",
    name: "Ice Cream Tub",
    sku: "FRO-1001",
    barcode: "881000100101",
    category: "Frozen",
    cost: 2.8,
    price: 5.3,
    stock: 25,
    reorderLevel: 8
  },
  {
    id: "prod-30",
    name: "Frozen Peas 1kg",
    sku: "FRO-1002",
    barcode: "881000100102",
    category: "Frozen",
    cost: 1.6,
    price: 3.0,
    stock: 35,
    reorderLevel: 10
  }
];

export const customers: Customer[] = [
  { id: "cust-01", name: "Green Valley Cafe", phone: "+1 555-0101", balance: 520.4 },
  { id: "cust-02", name: "Sunrise Hostel", phone: "+1 555-0102", balance: 210.0 },
  { id: "cust-03", name: "Metro Mart", phone: "+1 555-0103", balance: 0 },
  { id: "cust-04", name: "Lakeside Hotel", phone: "+1 555-0104", balance: 1200.25 },
  { id: "cust-05", name: "Downtown Deli", phone: "+1 555-0105", balance: 325.1 },
  { id: "cust-06", name: "Skyline Gym", phone: "+1 555-0106", balance: 0 },
  { id: "cust-07", name: "Eden Offices", phone: "+1 555-0107", balance: 720.7 },
  { id: "cust-08", name: "Corner Bistro", phone: "+1 555-0108", balance: 210.45 },
  { id: "cust-09", name: "Bloom Catering", phone: "+1 555-0109", balance: 0 },
  { id: "cust-10", name: "Central School", phone: "+1 555-0110", balance: 430.9 }
];

export const suppliers: Supplier[] = [
  { id: "sup-01", name: "Fresh Farms Produce", phone: "+1 555-0201", balance: 820.55 },
  { id: "sup-02", name: "Dairyland Co-op", phone: "+1 555-0202", balance: 420.0 },
  { id: "sup-03", name: "Oceanic Seafood", phone: "+1 555-0203", balance: 610.9 },
  { id: "sup-04", name: "Prime Meats", phone: "+1 555-0204", balance: 980.25 },
  { id: "sup-05", name: "Sunrise Bakery", phone: "+1 555-0205", balance: 210.6 },
  { id: "sup-06", name: "Happy Household Supplies", phone: "+1 555-0206", balance: 0 },
  { id: "sup-07", name: "Golden Beverage Co", phone: "+1 555-0207", balance: 320.5 },
  { id: "sup-08", name: "Snacks & Co", phone: "+1 555-0208", balance: 150.0 }
];

export const sales: Sale[] = [
  {
    id: "sale-001",
    date: "2024-07-22",
    cashier: "Amara",
    items: [
      { productId: "prod-01", name: "Fresh Tomatoes 1kg", qty: 4, price: 2.5, discount: 0 },
      { productId: "prod-11", name: "Pasta Penne 500g", qty: 2, price: 1.8, discount: 0.2 }
    ],
    total: 12.4,
    paymentMethod: "Cash",
    status: "Completed"
  },
  {
    id: "sale-002",
    date: "2024-07-22",
    cashier: "Liam",
    items: [
      { productId: "prod-20", name: "Coffee Beans 500g", qty: 1, price: 7.6, discount: 0 },
      { productId: "prod-27", name: "Chocolate Bar", qty: 5, price: 1.4, discount: 0.1 }
    ],
    total: 13.1,
    paymentMethod: "Mobile",
    status: "Completed"
  },
  {
    id: "sale-003",
    date: "2024-07-21",
    cashier: "Nora",
    items: [
      { productId: "prod-10", name: "Rice 5kg", qty: 1, price: 9.9, discount: 0 },
      { productId: "prod-22", name: "Dish Soap 750ml", qty: 2, price: 2.9, discount: 0 }
    ],
    total: 15.7,
    paymentMethod: "Bank",
    status: "Completed"
  }
];

export const invoices: Invoice[] = [
  {
    id: "inv-101",
    customerId: "cust-01",
    date: "2024-07-18",
    dueDate: "2024-08-02",
    status: "Partial",
    items: [
      { description: "Fresh produce bundle", qty: 12, price: 4.5 },
      { description: "Bakery assortment", qty: 6, price: 3.2 }
    ],
    notes: "Deliver before 9 AM",
    total: 86.4,
    paid: 40
  },
  {
    id: "inv-102",
    customerId: "cust-04",
    date: "2024-07-12",
    dueDate: "2024-07-26",
    status: "Unpaid",
    items: [
      { description: "Daily dairy restock", qty: 20, price: 2.4 }
    ],
    total: 48,
    paid: 0
  }
];

export const bills: Bill[] = [
  {
    id: "bill-201",
    supplierId: "sup-01",
    date: "2024-07-15",
    dueDate: "2024-07-29",
    status: "Partial",
    items: [
      { description: "Seasonal vegetables", qty: 40, cost: 1.4 },
      { description: "Fruit crates", qty: 30, cost: 1.8 }
    ],
    notes: "Payment split in two",
    total: 104,
    paid: 40
  },
  {
    id: "bill-202",
    supplierId: "sup-03",
    date: "2024-07-10",
    dueDate: "2024-07-24",
    status: "Unpaid",
    items: [{ description: "Salmon fillets", qty: 15, cost: 5.2 }],
    total: 78,
    paid: 0
  }
];

export const expenses: Expense[] = [
  {
    id: "exp-301",
    category: "Utilities",
    amount: 320,
    paidFrom: "Bank",
    date: "2024-07-20",
    note: "Monthly electricity bill"
  },
  {
    id: "exp-302",
    category: "Logistics",
    amount: 150,
    paidFrom: "Mobile",
    date: "2024-07-19",
    note: "Delivery van fuel"
  }
];

export const stockMovements: StockMovement[] = [
  {
    id: "stk-401",
    productId: "prod-17",
    type: "Adjustment",
    qty: -3,
    reason: "Damaged during delivery",
    date: "2024-07-21"
  },
  {
    id: "stk-402",
    productId: "prod-04",
    type: "In",
    qty: 30,
    reason: "Weekly dairy restock",
    date: "2024-07-20"
  }
];

export const payments: Payment[] = [
  {
    id: "pay-501",
    refId: "inv-101",
    type: "Invoice",
    amount: 40,
    date: "2024-07-19",
    method: "Bank"
  }
];

export const auditLogs: AuditLog[] = [
  {
    id: "log-01",
    actor: "Admin",
    action: "Created invoice",
    target: "inv-101",
    timestamp: "2024-07-18T10:30:00"
  },
  {
    id: "log-02",
    actor: "Liam",
    action: "Completed sale",
    target: "sale-002",
    timestamp: "2024-07-22T12:05:00"
  }
];

export const users: User[] = [
  {
    id: "user-01",
    name: "Olivia Grant",
    email: "olivia@muxummed.com",
    role: "Admin",
    status: "Active"
  },
  {
    id: "user-02",
    name: "Amara Rose",
    email: "amara@muxummed.com",
    role: "Cashier",
    status: "Active"
  },
  {
    id: "user-03",
    name: "James Forde",
    email: "james@muxummed.com",
    role: "Accountant",
    status: "Active"
  }
];

export const accounts: Account[] = [
  { id: "acc-01", name: "Cash on Hand", type: "Asset", enabled: true },
  { id: "acc-02", name: "Bank - Operating", type: "Asset", enabled: true },
  { id: "acc-03", name: "Accounts Receivable", type: "Asset", enabled: true },
  { id: "acc-04", name: "Inventory", type: "Asset", enabled: true },
  { id: "acc-05", name: "Accounts Payable", type: "Liability", enabled: true },
  { id: "acc-06", name: "Sales Revenue", type: "Income", enabled: true },
  { id: "acc-07", name: "Cost of Goods Sold", type: "Expense", enabled: true },
  { id: "acc-08", name: "Rent Expense", type: "Expense", enabled: true }
];
