import { useQuery } from "@tanstack/react-query";
import { apiGet } from "../lib/api";
import { PageHeader, StatCard, Card, Skeleton } from "../components/ui";
import {
  LayoutDashboard,
  FileText,
  Calendar,
  Mail,
  Image,
  Bell,
  Eye,
  TrendingUp,
} from "lucide-react";
import { Link } from "wouter";

interface DashboardStats {
  totalPages: number;
  totalEvents: number;
  totalNotices: number;
  totalMessages: number;
  unreadMessages: number;
  totalMedia: number;
}

export default function Dashboard() {
  const { data, isLoading } = useQuery<DashboardStats>({
    queryKey: ["dashboard-stats"],
    queryFn: () => apiGet("/admin/dashboard/stats"),
  });

  const stats = data || {
    totalPages: 8,
    totalEvents: 0,
    totalNotices: 0,
    totalMessages: 0,
    unreadMessages: 0,
    totalMedia: 0,
  };

  const quickActions = [
    { label: "Page Builder", path: "/admin/pages", icon: <FileText className="w-5 h-5" />, color: "var(--color-primary)" },
    { label: "Manage Events", path: "/admin/events", icon: <Calendar className="w-5 h-5" />, color: "var(--color-accent)" },
    { label: "View Messages", path: "/admin/messages", icon: <Mail className="w-5 h-5" />, color: "#f59e0b" },
    { label: "Upload Media", path: "/admin/media", icon: <Image className="w-5 h-5" />, color: "#8b5cf6" },
    { label: "Post Notice", path: "/admin/notices", icon: <Bell className="w-5 h-5" />, color: "#ef4444" },
    { label: "Site Settings", path: "/admin/settings", icon: <Eye className="w-5 h-5" />, color: "#06b6d4" },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Welcome to the SustainPro admin dashboard. Manage your website content from here."
      />

      {/* Stats grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard label="Content Pages" value={stats.totalPages} icon={<FileText className="w-6 h-6" />} color="var(--color-primary)" />
          <StatCard label="Events" value={stats.totalEvents} icon={<Calendar className="w-6 h-6" />} color="var(--color-accent)" />
          <StatCard label="Active Notices" value={stats.totalNotices} icon={<Bell className="w-6 h-6" />} color="#f59e0b" />
          <StatCard
            label="Messages"
            value={stats.totalMessages}
            icon={<Mail className="w-6 h-6" />}
            color="#8b5cf6"
            change={stats.unreadMessages > 0 ? `${stats.unreadMessages} unread` : undefined}
          />
          <StatCard label="Media Files" value={stats.totalMedia} icon={<Image className="w-6 h-6" />} color="#06b6d4" />
          <StatCard label="Site Status" value="Live" icon={<TrendingUp className="w-6 h-6" />} color="#22c55e" change="All systems operational" />
        </div>
      )}

      {/* Quick Actions */}
      <Card>
        <h2 className="text-xl font-bold font-serif text-[var(--color-text)] mb-6 flex items-center gap-2">
          <LayoutDashboard className="w-5 h-5 text-[var(--color-primary)]" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.path}
              href={action.path}
              className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-[var(--color-border)] hover:bg-[var(--color-surface-hover)] hover:border-[var(--color-primary)]/30 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 no-underline group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-sm"
                style={{ backgroundColor: `${action.color}12`, color: action.color }}
              >
                {action.icon}
              </div>
              <span className="text-xs font-semibold text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] text-center tracking-tight">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </Card>

      {/* Getting Started Guide */}
      <Card>
        <h2 className="text-xl font-bold font-serif text-[var(--color-text)] mb-5">Getting Started</h2>
        <div className="space-y-2">
          {[
            { step: "1", text: "Customize pages using the CMS Page Builder", link: "/admin/pages" },
            { step: "2", text: "Add interactive slider images in Hero Slides", link: "/admin/hero-slides" },
            { step: "3", text: "Create events and publish dynamic Notices", link: "/admin/events" },
            { step: "4", text: "Manage dynamic links in Navigation Links", link: "/admin/nav-items" },
            { step: "5", text: "Configure site name, logo, and settings", link: "/admin/settings" },
          ].map((item) => (
            <Link
              key={item.step}
              href={item.link}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-[var(--color-surface-hover)] transition-all duration-300 no-underline group"
            >
              <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center text-sm font-bold shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-sm">
                {item.step}
              </div>
              <p className="text-sm font-semibold text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] tracking-tight">{item.text}</p>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
