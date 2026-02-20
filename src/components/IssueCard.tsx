import { motion } from "framer-motion";
import { MapPin, Clock, Tag } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import type { CivicIssue } from "@/data/issues";

interface IssueCardProps {
  issue: CivicIssue;
  index?: number;
  onStatusChange?: (id: string, status: CivicIssue["status"]) => void;
  showActions?: boolean;
}

const IssueCard = ({ issue, index = 0, onStatusChange, showActions = false }: IssueCardProps) => {
  const timeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();
    const days = Math.floor(diff / 86400000);
    if (days > 0) return `${days}d ago`;
    const hours = Math.floor(diff / 3600000);
    if (hours > 0) return `${hours}h ago`;
    return "Just now";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="group rounded-xl border border-border bg-card p-5 shadow-civic transition-all hover:shadow-civic-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <StatusBadge status={issue.status} />
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Tag className="h-3 w-3" />
              {issue.category}
            </span>
          </div>
          <h3 className="font-display font-semibold text-foreground truncate">
            {issue.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {issue.description}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          {issue.location.address}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {timeAgo(issue.createdAt)}
        </span>
      </div>

      {showActions && onStatusChange && (
        <div className="mt-4 flex gap-2 border-t border-border pt-3">
          {(["pending", "in-progress", "resolved"] as const).map((s) => (
            <button
              key={s}
              onClick={() => onStatusChange(issue.id, s)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                issue.status === s
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {s === "in-progress" ? "In Progress" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default IssueCard;
