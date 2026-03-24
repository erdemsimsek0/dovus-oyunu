import { cn } from "@/lib/utils/cn";

const styles = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-sky-100 text-sky-800",
  completed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-rose-100 text-rose-800",
  no_show: "bg-slate-200 text-slate-700",
  active: "bg-emerald-100 text-emerald-800",
  passive: "bg-slate-200 text-slate-700"
};

export function Badge({ value }: { value: keyof typeof styles }) {
  return <span className={cn("rounded-full px-2 py-1 text-xs font-semibold", styles[value])}>{value}</span>;
}
