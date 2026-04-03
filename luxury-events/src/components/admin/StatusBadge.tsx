interface StatusBadgeProps {
  status: "active" | "draft" | "new" | "contacted" | "closed" | "published";
}

const styles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  draft: "bg-neutral-50 text-neutral-600 border-neutral-200",
  new: "bg-amber-50 text-amber-700 border-amber-200",
  contacted: "bg-blue-50 text-blue-700 border-blue-200",
  closed: "bg-neutral-100 text-neutral-500 border-neutral-200",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${styles[status] ?? styles.draft}`}
    >
      {status}
    </span>
  );
}
