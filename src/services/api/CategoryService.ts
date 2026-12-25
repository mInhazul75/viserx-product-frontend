import { fetchAll } from "@/lib/fetchAll";
import type { Category } from "@/types";
import { authApi } from "../interceptor/api.interceptor";

class CategoryService {
  static async getCategories() {
    return fetchAll<Category>(authApi, "/categories");
  }
}

export default CategoryService;
