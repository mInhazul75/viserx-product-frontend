"use client";

import { useState } from "react";
import { useProducts } from "@/hook/useProducts";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";
import DeleteProduct from "./delete-product";
import LoadError from "../load-error";
import Loader from "../loader";
import ProductForm from "./product-form";

type Dialog = { type: "create" } | { type: "edit" | "delete"; product: Product };

export default function ProductManager() {
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const { data, error, isPending, isPlaceholderData, refetch } = useProducts(page);

  const closeDialog = () => setDialog(null);

  if (data && !isPlaceholderData && page > data.meta.last_page) {
    setPage(data.meta.last_page);
  }

  return (
    <>
      <div className="flex items-center justify-between py-10">
        <h1 className="text-2xl font-bold">Products</h1>
        <button type="button" className="btn btn-primary" onClick={() => setDialog({ type: "create" })}>
          Add product
        </button>
      </div>

      {isPending && <Loader />}
      {!isPending && !data && <LoadError error={error} onRetry={refetch} />}
      {data?.meta.total === 0 && <p className="text-muted">No products have been added yet.</p>}

      {data && data.meta.total > 0 && (
        <>
          <div className="overflow-x-auto rounded-md border border-line bg-white">
            <table className="w-full min-w-160 text-left text-sm">
              <thead className="border-b border-line text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 text-right font-medium">Price</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.data.map((product) => (
                  <tr key={product.id}>
                    <td className="px-4 py-3 font-semibold wrap-anywhere">{product.name}</td>
                    <td className="px-4 py-3 wrap-anywhere">{product.category.name}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{formatPrice(product.price)}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        aria-label={`Edit ${product.name}`}
                        className="font-semibold text-brand hover:underline"
                        onClick={() => setDialog({ type: "edit", product })}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${product.name}`}
                        className="ml-5 font-semibold text-danger hover:underline"
                        onClick={() => setDialog({ type: "delete", product })}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {data.meta.last_page > 1 && (
            <div className="mt-5 flex items-center justify-end gap-4 text-sm">
              <button
                type="button"
                className="btn btn-outline"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
              <span className="text-muted tabular-nums">
                {page} of {data.meta.last_page}
              </span>
              <button
                type="button"
                className="btn btn-outline"
                disabled={page >= data.meta.last_page}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {dialog?.type === "create" && <ProductForm onClose={closeDialog} />}
      {dialog?.type === "edit" && <ProductForm product={dialog.product} onClose={closeDialog} />}
      {dialog?.type === "delete" && <DeleteProduct product={dialog.product} onClose={closeDialog} />}
    </>
  );
}
