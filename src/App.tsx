import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { LoginPage } from "@/pages/auth/LoginPage";
import { DashboardPage } from "@/pages/dashboard/DashboardPage";
import { PosPage } from "@/pages/pos/PosPage";
import { InvoicesPage } from "@/pages/sales/InvoicesPage";
import { NewInvoicePage } from "@/pages/sales/NewInvoicePage";
import { InvoiceDetailPage } from "@/pages/sales/InvoiceDetailPage";
import { ReturnsPage } from "@/pages/sales/ReturnsPage";
import { ReceiptsPage } from "@/pages/sales/ReceiptsPage";
import { BillsPage } from "@/pages/purchases/BillsPage";
import { NewBillPage } from "@/pages/purchases/NewBillPage";
import { BillDetailPage } from "@/pages/purchases/BillDetailPage";
import { PaymentsPage } from "@/pages/purchases/PaymentsPage";
import { ProductsPage } from "@/pages/inventory/ProductsPage";
import { StockMovementsPage } from "@/pages/inventory/StockMovementsPage";
import { ExpensesPage } from "@/pages/expenses/ExpensesPage";
import { CustomersPage } from "@/pages/customers/CustomersPage";
import { CustomerDetailPage } from "@/pages/customers/CustomerDetailPage";
import { SuppliersPage } from "@/pages/suppliers/SuppliersPage";
import { SupplierDetailPage } from "@/pages/suppliers/SupplierDetailPage";
import { ProfitLossPage } from "@/pages/reports/ProfitLossPage";
import { BalanceSheetPage } from "@/pages/reports/BalanceSheetPage";
import { CashFlowPage } from "@/pages/reports/CashFlowPage";
import { SalesReportPage } from "@/pages/reports/SalesReportPage";
import { InventoryReportPage } from "@/pages/reports/InventoryReportPage";
import { CompanySettingsPage } from "@/pages/settings/CompanySettingsPage";
import { UsersSettingsPage } from "@/pages/settings/UsersSettingsPage";
import { ChartOfAccountsPage } from "@/pages/settings/ChartOfAccountsPage";
import { hasStoredRole } from "@/lib/auth";

function RequireAuth({ children }: { children: JSX.Element }) {
  if (!hasStoredRole()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="pos" element={<PosPage />} />
          <Route path="sales">
            <Route path="invoices" element={<InvoicesPage />} />
            <Route path="invoices/new" element={<NewInvoicePage />} />
            <Route path="invoices/:id" element={<InvoiceDetailPage />} />
            <Route path="returns" element={<ReturnsPage />} />
            <Route path="receipts" element={<ReceiptsPage />} />
          </Route>
          <Route path="purchases">
            <Route path="bills" element={<BillsPage />} />
            <Route path="bills/new" element={<NewBillPage />} />
            <Route path="bills/:id" element={<BillDetailPage />} />
            <Route path="payments" element={<PaymentsPage />} />
          </Route>
          <Route path="inventory">
            <Route path="products" element={<ProductsPage />} />
            <Route path="stock-movements" element={<StockMovementsPage />} />
          </Route>
          <Route path="expenses" element={<ExpensesPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="customers/:id" element={<CustomerDetailPage />} />
          <Route path="suppliers" element={<SuppliersPage />} />
          <Route path="suppliers/:id" element={<SupplierDetailPage />} />
          <Route path="reports">
            <Route path="profit-loss" element={<ProfitLossPage />} />
            <Route path="balance-sheet" element={<BalanceSheetPage />} />
            <Route path="cash-flow" element={<CashFlowPage />} />
            <Route path="sales" element={<SalesReportPage />} />
            <Route path="inventory" element={<InventoryReportPage />} />
          </Route>
          <Route path="settings">
            <Route path="company" element={<CompanySettingsPage />} />
            <Route path="users" element={<UsersSettingsPage />} />
            <Route path="chart-of-accounts" element={<ChartOfAccountsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
