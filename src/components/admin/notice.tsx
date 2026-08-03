export function Notice({
  type,
  message
}: {
  type: "success" | "error";
  message?: string;
}) {
  if (!message) {
    return null;
  }

  return (
    <div
      className={`rounded-md border px-4 py-3 text-sm font-medium ${
        type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-red-200 bg-red-50 text-red-700"
      }`}
      role={type === "error" ? "alert" : "status"}
    >
      {message}
    </div>
  );
}
