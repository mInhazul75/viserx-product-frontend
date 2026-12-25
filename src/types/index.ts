export type Category = {
  id: number;
  name: string;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  stock: number;
  category: Category;
  variants: { id: number; name: string; price: number | null; stock: number }[];
  images: { id: number; url: string }[];
};

export type ProductInput = {
  name: string;
  slug?: string;
  description: string | null;
  price: string;
  category_id: number;
};

export type Credentials = {
  email: string;
  password: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type Paginated<T> = ApiResponse<T[]> & {
  meta: {
    current_page: number;
    per_page: number;
    last_page: number;
    total: number;
  };
};
