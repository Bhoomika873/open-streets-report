import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Clock, CheckCircle2, Filter } from "lucide-react";
import Header from "@/components/Header";
import IssueCard from "@/components/IssueCard";
import { MOCK_ISSUES, CATEGORIES } from "@/data/issues";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CitizenDashboard = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = MOCK_ISSUES.filter((issue) => {
    if (statusFilter !== "all" && issue.status !== statusFilter) return false;
    if (categoryFilter !== "all" && issue.category !== categoryFilter) return false;
    return true;
  });

  const counts = {
    total: MOCK_ISSUES.length,
    pending: MOCK_ISSUES.filter((i) => i.status === "pending").length,
    inProgress: MOCK_ISSUES.filter((i) => i.status === "in-progress").length,
    resolved: MOCK_ISSUES.filter((i) => i.status === "resolved").length,
  };

  const statCards = [
    { label: "Total Issues", value: counts.total, icon: Filter, className: "bg-primary/10 text-primary" },
    { label: "Pending", value: counts.pending, icon: AlertTriangle, className: "bg-warning/10 text-warning" },
    { label: "In Progress", value: counts.inProgress, icon: Clock, className: "bg-info/10 text-info" },
    { label: "Resolved", value: counts.resolved, icon: CheckCircle2, className: "bg-success/10 text-success" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground">My Issues</h1>
          <p className="mt-1 text-muted-foreground">Track the status of your reported issues</p>
        </motion.div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-4 shadow-civic"
            >
              <div className={`mb-2 flex h-10 w-10 items-center justify-center rounded-lg ${stat.className}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Issues List */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map((issue, i) => (
            <IssueCard key={issue.id} issue={issue} index={i} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No issues found matching your filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
