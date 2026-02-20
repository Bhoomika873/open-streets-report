import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      status: {
        pending: "bg-warning/15 text-warning",
        "in-progress": "bg-info/15 text-info",
        resolved: "bg-success/15 text-success",
      },
    },
    defaultVariants: {
      status: "pending",
    },
  }
);

interface StatusBadgeProps extends VariantProps<typeof statusBadgeVariants> {
  className?: string;
}

const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const labels: Record<string, string> = {
    pending: "Pending",
    "in-progress": "In Progress",
    resolved: "Resolved",
  };

  return (
    <span className={cn(statusBadgeVariants({ status }), className)}>
      <span className={cn(
        "h-1.5 w-1.5 rounded-full",
        status === "pending" && "bg-warning",
        status === "in-progress" && "bg-info animate-pulse",
        status === "resolved" && "bg-success"
      )} />
      {labels[status || "pending"]}
    </span>
  );
};

export default StatusBadge;
