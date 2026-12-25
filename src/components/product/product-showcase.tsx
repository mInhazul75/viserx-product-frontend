"use client";

import Link from "next/link";
import { useState } from "react";
import { useAllProducts } from "@/hook/useProducts";
import { formatPrice } from "@/lib/format";
import type { Category, Product } from "@/types";
import LoadError from "../load-error";
import Loader from "../loader";
import ProductImage from "./product-image";

function getCategories(products: Product[]) {
  const categories = new Map<number, Category>();
  products.forEach(({ category }) => categories.set(category.id, category));

  return [...categories.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export default function ProductShowcase() {
  const { data, error, isPending, refetch } = useAllProducts();
  const [selectedId, setSelectedId] = useState<number>();

  if (isPending) return <Loader />;
  if (!data) return <LoadError error={error} onRetry={refetch} />;
  if (data.length === 0) return <p className="text-muted">No products have been added yet.</p>;

  const categories = getCategories(data);
  const active = categories.find(({ id }) => id === selectedId) ?? categories[0];

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;

    event.preventDefault();
    const index = (categories.indexOf(active) + step + categories.length) % categories.length;
    setSelectedId(categories[index].id);
    event.currentTarget.querySelectorAll("button")[index].focus();
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Product categories"
        onKeyDown={handleKeyDown}
        className="flex flex-wrap gap-x-7 border-b border-line"
      >
        {categories.map((category) => {
          const isActive = category.id === active.id;

          return (
            <button
              key={category.id}
              id={`tab-${category.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="category-products"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setSelectedId(category.id)}
              className={`-mb-px border-b-2 py-3 text-left font-semibold wrap-anywhere ${
                isActive ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>

      <div
        id="category-products"
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        tabIndex={0}
        className="mt-8"
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data
            .filter((product) => product.category.id === active.id)
            .map((product) => (
              <li
                key={product.id}
                className="relative flex flex-col overflow-hidden rounded-md border border-line bg-white hover:border-ink"
              >
                <ProductImage url={product.images[0]?.url} alt={product.name} />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm text-brand wrap-anywhere">{product.category.name}</p>
                  <h2 className="mt-1 font-semibold wrap-anywhere">
                    <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
                      {product.name}
                    </Link>
                  </h2>
                  {product.description && (
                    <p className="mt-2 text-sm leading-relaxed text-muted wrap-anywhere">
                      {product.description}
                    </p>
                  )}
                  <p className="mt-auto pt-5 text-lg font-bold tabular-nums">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </>
  );
}
