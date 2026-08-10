import { cn } from "@/lib/utils";
import { BOX_STATUS_LABELS, type BoxStatus } from "@/types";

type Tone = "green" | "blue" | "amber" | "red" | "slate" | "purple";

const toneClasses: Record<Tone, string> = {
  green: "bg-green-100 text-green-700",
  blue: "bg-blue-100 text-blue-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700",
  slate: "bg-slate-100 text-slate-600",
  purple: "bg-purple-100 text-purple-700",
};

export function Badge({
  children,
  tone = "slate",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

const statusTone: Record<BoxStatus, Tone> = {
  available: "green",
  reserved: "blue",
  rented: "blue",
  guest_visit: "purple",
  exit: "amber",
  overdue: "red",
  blocked: "red",
  unavailable: "slate",
};

export function StatusBadge({ status }: { status: BoxStatus }) {
  return <Badge tone={statusTone[status]}>{BOX_STATUS_LABELS[status]}</Badge>;
}