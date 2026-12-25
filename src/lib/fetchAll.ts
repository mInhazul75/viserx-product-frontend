import type { AxiosInstance } from "axios";
import type { Paginated } from "@/types";

export async function fetchAll<T>(client: AxiosInstance, url: string) {
  const getPage = async (page: number) => {
    const res = await client.get<Paginated<T>>(url, { params: { page, per_page: 100 } });
    return res.data;
  };

  const first = await getPage(1);
  const rest = await Promise.all(
    Array.from({ length: first.meta.last_page - 1 }, (_, i) => getPage(i + 2)),
  );

  return [first, ...rest].flatMap((page) => page.data);
}
