"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {

  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>

      <button
        onClick={() => reset()}
        style={{ marginTop: 20, padding: "8px 16px" }}
      >
        Try again
      </button>
    </div>
  );
}