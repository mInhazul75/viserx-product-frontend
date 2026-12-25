import { useDeleteProduct } from "@/hook/useProducts";
import { errorMessage } from "@/lib/errors";
import type { Product } from "@/types";
import Modal from "../modal";

type Props = {
  product: Product;
  onClose: () => void;
};

export default function DeleteProduct({ product, onClose }: Props) {
  const remove = useDeleteProduct();

  return (
    <Modal title="Delete product" onClose={onClose}>
      <p className="text-muted wrap-anywhere">
        <span className="font-semibold text-ink">{product.name}</span> will be permanently deleted.
      </p>

      {remove.isError && (
        <p role="alert" className="mt-4 text-sm text-danger">
          {errorMessage(remove.error)}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <button type="button" className="btn btn-outline" onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-danger"
          disabled={remove.isPending}
          onClick={() => remove.mutate(product.id, { onSuccess: onClose })}
        >
          {remove.isPending ? "Deleting..." : "Delete"}
        </button>
      </div>
    </Modal>
  );
}
