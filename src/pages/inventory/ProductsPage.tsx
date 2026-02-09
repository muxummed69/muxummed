import React, { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DataTable } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useStore } from "@/store/StoreContext";
import { formatCurrency } from "@/lib/utils";
import { Product } from "@/store/types";
import { useToast } from "@/components/ui/Toast";

const emptyProduct: Product = {
  id: "",
  name: "",
  sku: "",
  barcode: "",
  category: "",
  cost: 0,
  price: 0,
  stock: 0,
  reorderLevel: 0
};

export function ProductsPage() {
  const { state, dispatch } = useStore();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [product, setProduct] = useState<Product>(emptyProduct);

  const lowStockIds = useMemo(
    () => new Set(state.products.filter((p) => p.stock <= p.reorderLevel).map((p) => p.id)),
    [state.products]
  );

  const handleSave = () => {
    if (product.id) {
      dispatch({ type: "UPDATE_PRODUCT", payload: product });
    } else {
      dispatch({ type: "ADD_PRODUCT", payload: { ...product, id: `prod-${Date.now()}` } });
    }
    toast({ type: "success", title: "Product saved" });
    setOpen(false);
    setProduct(emptyProduct);
  };

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Products</h2>
          <p className="text-sm text-slate-500">Manage pricing and stock levels.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setImportOpen(true)}>
            Bulk Import
          </Button>
          <Button onClick={() => setOpen(true)}>Add Product</Button>
        </div>
      </Card>
      <DataTable
        data={state.products}
        columns={[
          {
            header: "Name",
            accessor: "name",
            render: (item) => (
              <span className={lowStockIds.has(item.id) ? "text-rose-600" : ""}>
                {item.name}
              </span>
            )
          },
          { header: "SKU", accessor: "sku" },
          { header: "Category", accessor: "category" },
          {
            header: "Price",
            accessor: "price",
            render: (item) => formatCurrency(item.price)
          },
          {
            header: "Stock",
            accessor: "stock",
            render: (item) => (
              <span className={lowStockIds.has(item.id) ? "text-rose-600" : ""}>
                {item.stock}
              </span>
            )
          },
          {
            header: "Actions",
            accessor: "id",
            render: (item) => (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setProduct(item);
                  setOpen(true);
                }}
              >
                Edit
              </Button>
            )
          }
        ]}
      />

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={product.id ? "Edit Product" : "Add Product"}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </div>
        }
      >
        <div className="grid gap-3 md:grid-cols-2">
          <Input
            placeholder="Name"
            value={product.name}
            onChange={(event) => setProduct({ ...product, name: event.target.value })}
          />
          <Input
            placeholder="SKU"
            value={product.sku}
            onChange={(event) => setProduct({ ...product, sku: event.target.value })}
          />
          <Input
            placeholder="Barcode"
            value={product.barcode}
            onChange={(event) => setProduct({ ...product, barcode: event.target.value })}
          />
          <Input
            placeholder="Category"
            value={product.category}
            onChange={(event) => setProduct({ ...product, category: event.target.value })}
          />
          <Input
            type="number"
            placeholder="Cost"
            value={product.cost}
            onChange={(event) => setProduct({ ...product, cost: Number(event.target.value) })}
          />
          <Input
            type="number"
            placeholder="Price"
            value={product.price}
            onChange={(event) => setProduct({ ...product, price: Number(event.target.value) })}
          />
          <Input
            type="number"
            placeholder="Stock"
            value={product.stock}
            onChange={(event) => setProduct({ ...product, stock: Number(event.target.value) })}
          />
          <Input
            type="number"
            placeholder="Reorder level"
            value={product.reorderLevel}
            onChange={(event) =>
              setProduct({ ...product, reorderLevel: Number(event.target.value) })
            }
          />
        </div>
      </Modal>

      <Modal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        title="Bulk Import Products"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setImportOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setImportOpen(false)}>Upload</Button>
          </div>
        }
      >
        <div className="space-y-3">
          <p className="text-sm text-slate-500">
            Upload a CSV file with product details. We will parse and validate it locally.
          </p>
          <Input type="file" accept=".csv" />
          <div className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-500">
            Expected columns: name, sku, barcode, category, cost, price, stock, reorderLevel.
          </div>
        </div>
      </Modal>
    </div>
  );
}
