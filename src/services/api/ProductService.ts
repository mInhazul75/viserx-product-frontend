import { fetchAll } from "@/lib/fetchAll";
import type { ApiResponse, Paginated, Product, ProductInput } from "@/types";
import { api, authApi } from "../interceptor/api.interceptor";

class ProductService {
  static async getAllProducts() {
    return fetchAll<Product>(api, "/products");
  }

  static async getProducts(page = 1, perPage = 10) {
    const res = await api.get<Paginated<Product>>("/products", {
      params: { page, per_page: perPage },
    });
    return res.data;
  }

  static async getProduct(slug: string) {
    const res = await api.get<ApiResponse<Product>>(`/products/slug/${encodeURIComponent(slug)}`);
    return res.data.data;
  }

  static async createProduct(data: ProductInput) {
    const res = await authApi.post<ApiResponse<Product>>("/products", data);
    return res.data.data;
  }

  static async updateProduct(id: number, data: ProductInput) {
    const res = await authApi.put<ApiResponse<Product>>(`/products/${id}`, data);
    return res.data.data;
  }

  static async deleteProduct(id: number) {
    await authApi.delete(`/products/${id}`);
  }
}

export default ProductService;
