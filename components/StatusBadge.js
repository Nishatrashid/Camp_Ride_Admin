export default function StatusBadge({ status }) {
  const colors = {
    Approved:"bg-emerald-50 text-emerald-700",
    Active:"bg-emerald-50 text-emerald-700",
    Completed:"bg-emerald-50 text-emerald-700",
    Paid:"bg-emerald-50 text-emerald-700",
    Resolved:"bg-emerald-50 text-emerald-700",
    Pending:"bg-amber-50 text-amber-700",
    Searching:"bg-violet-50 text-violet-700",
    Ongoing:"bg-blue-50 text-blue-700",
    Open:"bg-red-50 text-red-700",
    Blocked:"bg-red-50 text-red-700"
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${colors[status] || "bg-slate-100 text-slate-600"}`}>{status}</span>;
}
