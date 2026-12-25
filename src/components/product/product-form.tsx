import { useCategories, useSaveProduct } from "@/hook/useProducts";
import { errorMessage, fieldErrors } from "@/lib/errors";
import type { Product } from "@/types";
import Modal from "../modal";

type Props = {
  product?: Product;
  onClose: () => void;
};

export default function ProductForm({ product, onClose }: Props) {
  const categories = useCategories();
  const save = useSaveProduct(product?.id);
  const errors = fieldErrors(save.error);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    save.mutate(
      {
        name: String(form.get("name")),
        ...(product && { slug: String(form.get("slug")).trim() }),
        description: String(form.get("description")).trim() || null,
        price: String(form.get("price")),
        category_id: Number(form.get("category_id")),
      },
      { onSuccess: onClose },
    );
  }

  return (
    <Modal title={product ? "Edit product" : "Add product"} onClose={onClose}>
      {categories.isPending && <p className="text-muted">Loading categories...</p>}

      {categories.isError && (
        <p role="alert" className="text-danger">
          {errorMessage(categories.error)}
        </p>
      )}

      {categories.data && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Name" name="name" errors={errors.name}>
            <input
              id="name"
              name="name"
              defaultValue={product?.name}
              maxLength={255}
              required
              className="input"
            />
          </Field>

          {product && (
            <Field label="Slug" name="slug" errors={errors.slug}>
              <input
                id="slug"
                name="slug"
                defaultValue={product.slug}
                maxLength={255}
                required
                className="input"
              />
            </Field>
          )}

          <Field label="Category" name="category_id" errors={errors.category_id}>
            <select
              id="category_id"
              name="category_id"
              defaultValue={product?.category.id ?? ""}
              required
              className="input"
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.data.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Price" name="price" errors={errors.price}>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              max="9999999999.99"
              step="0.01"
              defaultValue={product?.price}
              required
              className="input"
            />
          </Field>

          <Field label="Description" name="description" errors={errors.description}>
            <textarea
              id="description"
              name="description"
              rows={4}
              maxLength={5000}
              defaultValue={product?.description ?? ""}
              className="input"
            />
          </Field>

          {save.isError && Object.keys(errors).length === 0 && (
            <p role="alert" className="text-sm text-danger">
              {errorMessage(save.error)}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={save.isPending}>
              {save.isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      )}

      {!categories.data && (
        <button type="button" className="btn btn-outline mt-5" onClick={onClose}>
          Close
        </button>
      )}
    </Modal>
  );
}

type FieldProps = {
  label: string;
  name: string;
  errors?: string[];
  children: React.ReactNode;
};

function Field({ label, name, errors, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      {children}
      {errors && (
        <p role="alert" className="mt-1 text-sm text-danger">
          {errors[0]}
        </p>
      )}
    </div>
  );
}
