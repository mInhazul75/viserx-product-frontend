import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import CategoryService from "@/services/api/CategoryService";
import ProductService from "@/services/api/ProductService";
import type { ProductInput } from "@/types";

export function useAllProducts() {
  return useQuery({ queryKey: ["products", "all"], queryFn: ProductService.getAllProducts });
}

export function useProducts(page: number) {
  return useQuery({
    queryKey: ["products", "page", page],
    queryFn: () => ProductService.getProducts(page),
    placeholderData: keepPreviousData,
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["products", "detail", slug],
    queryFn: () => ProductService.getProduct(slug),
  });
}

export function useCategories() {
  return useQuery({ queryKey: ["categories"], queryFn: CategoryService.getCategories });
}

export function useSaveProduct(id?: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: ProductInput) =>
      id ? ProductService.updateProduct(id, input) : ProductService.createProduct(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ProductService.deleteProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
}
