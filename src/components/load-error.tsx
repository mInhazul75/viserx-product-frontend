import { errorMessage } from "@/lib/errors";

type Props = {
  error: unknown;
  onRetry: () => void;
};

export default function LoadError({ error, onRetry }: Props) {
  return (
    <div role="alert" className="py-10">
      <p className="mb-4 text-danger">{errorMessage(error)}</p>
      <button type="button" className="btn btn-outline" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
