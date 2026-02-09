import { AppState, Bill, Expense, Invoice, Product, Sale } from "@/store/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProducts(state: AppState): Promise<Product[]> {
  await delay(500);
  return state.products;
}

export async function createSale(state: AppState, sale: Sale): Promise<Sale> {
  await delay(600);
  return sale;
}

export async function createInvoice(state: AppState, invoice: Invoice): Promise<Invoice> {
  await delay(600);
  return invoice;
}

export async function createBill(state: AppState, bill: Bill): Promise<Bill> {
  await delay(600);
  return bill;
}

export async function addExpense(state: AppState, expense: Expense): Promise<Expense> {
  await delay(600);
  return expense;
}
