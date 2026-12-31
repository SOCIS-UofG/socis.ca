import { type Result } from "./useAction";

export function ResultLine({ result }: { result: Result }) {
  if (!result.error && !result.message) {
    return null;
  }

  return (
    <p className="result" role={result.error ? "alert" : "status"}>
      {result.error ?? result.message}
    </p>
  );
}
