"use client";

import { isAxiosError } from "axios";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useProduct } from "@/hook/useProducts";
import { formatPrice } from "@/lib/format";
import LoadError from "../load-error";
import Loader from "../loader";
import ProductImage from "./product-image";

export default function ProductDetails({ slug }: { slug: string }) {
  const { data: product, error, isPending, refetch } = useProduct(slug);
  const [imageId, setImageId] = useState<number>();

  if (isPending) return <Loader />;

  if (isAxiosError(error) && error.response?.status === 404) {
    return (
      <div className="py-16">
        <h1 className="mb-5 text-2xl font-bold">Product not found</h1>
        <Link href="/" className="btn btn-outline">
          Back to products
        </Link>
      </div>
    );
  }

  if (!product) return <LoadError error={error} onRetry={refetch} />;

  const image = product.images.find((item) => item.id === imageId) ?? product.images[0];

  return (
    <>
      <Link href="/" className="inline-block py-8 text-sm font-semibold hover:text-brand">
        Back to products
      </Link>

      <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-12">
        <div>
          <div className="overflow-hidden rounded-md border border-line">
            <ProductImage url={image?.url} alt={product.name} />
          </div>

          {product.images.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-3">
              {product.images.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={item.id === image.id}
                  onClick={() => setImageId(item.id)}
                  className={`relative size-16 overflow-hidden rounded-md border-2 bg-brand/10 ${
                    item.id === image.id ? "border-brand" : "border-line"
                  }`}
                >
                  <Image src={item.url} alt="" fill unoptimized className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-brand wrap-anywhere">{product.category.name}</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight wrap-anywhere">{product.name}</h1>
          <p className="mt-4 text-2xl font-bold tabular-nums">{formatPrice(product.price)}</p>
          <p className="mt-2 text-sm text-muted">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>

          {product.description && (
            <p className="mt-6 leading-relaxed whitespace-pre-line text-muted wrap-anywhere">
              {product.description}
            </p>
          )}

          {product.variants.length > 0 && (
            <table className="mt-8 w-full text-left text-sm">
              <thead className="border-b border-line text-muted">
                <tr>
                  <th className="py-2 pr-4 font-medium">Variant</th>
                  <th className="py-2 pr-4 text-right font-medium">Price</th>
                  <th className="py-2 text-right font-medium">Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {product.variants.map((variant) => (
                  <tr key={variant.id}>
                    <td className="py-3 pr-4 font-semibold wrap-anywhere">{variant.name}</td>
                    <td className="py-3 pr-4 text-right tabular-nums">
                      {formatPrice(variant.price ?? product.price)}
                    </td>
                    <td className="py-3 text-right tabular-nums">{variant.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}
