import React, { createContext, useContext, useMemo, useReducer } from "react";
import {
  Account,
  AppState,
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
import {
  accounts,
  auditLogs,
  bills,
  customers,
  expenses,
  invoices,
  payments,
  products,
  sales,
  stockMovements,
  suppliers,
  users
} from "@/data/mockData";

const initialState: AppState = {
  products,
  customers,
  suppliers,
  sales,
  invoices,
  bills,
  expenses,
  stockMovements,
  payments,
  auditLogs,
  users,
  accounts,
  heldSale: undefined
};

type Action =
  | { type: "ADD_SALE"; payload: Sale }
  | { type: "ADD_INVOICE"; payload: Invoice }
  | { type: "ADD_BILL"; payload: Bill }
  | { type: "ADD_EXPENSE"; payload: Expense }
  | { type: "UPDATE_PRODUCTS"; payload: Product[] }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "ADD_STOCK_MOVEMENT"; payload: StockMovement }
  | { type: "ADD_CUSTOMER"; payload: Customer }
  | { type: "ADD_SUPPLIER"; payload: Supplier }
  | { type: "ADD_PAYMENT"; payload: Payment }
  | { type: "ADD_AUDIT"; payload: AuditLog }
  | { type: "UPDATE_INVOICE"; payload: Invoice }
  | { type: "UPDATE_BILL"; payload: Bill }
  | { type: "SET_HELD_SALE"; payload?: Sale }
  | { type: "ADD_USER"; payload: User }
  | { type: "UPDATE_USER"; payload: User }
  | { type: "ADD_ACCOUNT"; payload: Account }
  | { type: "UPDATE_ACCOUNT"; payload: Account };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "ADD_SALE":
      return { ...state, sales: [action.payload, ...state.sales] };
    case "ADD_INVOICE":
      return { ...state, invoices: [action.payload, ...state.invoices] };
    case "ADD_BILL":
      return { ...state, bills: [action.payload, ...state.bills] };
    case "ADD_EXPENSE":
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case "UPDATE_PRODUCTS":
      return { ...state, products: action.payload };
    case "ADD_PRODUCT":
      return { ...state, products: [action.payload, ...state.products] };
    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: state.products.map((item) =>
          item.id === action.payload.id ? action.payload : item
        )
      };
    case "ADD_STOCK_MOVEMENT":
      return {
        ...state,
        stockMovements: [action.payload, ...state.stockMovements]
      };
    case "ADD_CUSTOMER":
      return { ...state, customers: [action.payload, ...state.customers] };
    case "ADD_SUPPLIER":
      return { ...state, suppliers: [action.payload, ...state.suppliers] };
    case "ADD_PAYMENT":
      return { ...state, payments: [action.payload, ...state.payments] };
    case "ADD_AUDIT":
      return { ...state, auditLogs: [action.payload, ...state.auditLogs] };
    case "UPDATE_INVOICE":
      return {
        ...state,
        invoices: state.invoices.map((item) =>
          item.id === action.payload.id ? action.payload : item
        )
      };
    case "UPDATE_BILL":
      return {
        ...state,
        bills: state.bills.map((item) =>
          item.id === action.payload.id ? action.payload : item
        )
      };
    case "SET_HELD_SALE":
      return { ...state, heldSale: action.payload };
    case "ADD_USER":
      return { ...state, users: [action.payload, ...state.users] };
    case "UPDATE_USER":
      return {
        ...state,
        users: state.users.map((item) =>
          item.id === action.payload.id ? action.payload : item
        )
      };
    case "ADD_ACCOUNT":
      return { ...state, accounts: [action.payload, ...state.accounts] };
    case "UPDATE_ACCOUNT":
      return {
        ...state,
        accounts: state.accounts.map((item) =>
          item.id === action.payload.id ? action.payload : item
        )
      };
    default:
      return state;
  }
}

const StoreContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null
});

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}
