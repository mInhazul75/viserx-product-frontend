import ProductShowcase from "@/components/product/product-showcase";

export default function HomePage() {
  return (
    <>
      <h1 className="py-12 text-4xl font-extrabold tracking-tight sm:py-16 sm:text-6xl">
        VISER X product showcase
      </h1>
      <ProductShowcase />
    </>
  );
}
