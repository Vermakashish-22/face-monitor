import { useState, useEffect } from "react";
import {
  Users, Eye, ShieldCheck, Zap, FileText, BarChart3,
  Activity, Bell, Download, Clock, Camera, Settings,
  ChevronRight, TrendingUp,
} from "lucide-react";
import { fetchStatus, fetchDetections, type SystemStatus, type Detection } from "@/lib/api";

const defaultStats = [
  { icon: Users, value: "142", label: "Detected Today", badge: "+12%", badgeIcon: TrendingUp },
  { icon: Eye, value: "3", label: "Active Zones", badge: "Online", badgeIcon: TrendingUp },
  { icon: ShieldCheck, value: "98.6%", label: "Accuracy", badge: "Stable", badgeIcon: TrendingUp },
  { icon: Zap, value: "24ms", label: "Processing", badge: "Fast", badgeIcon: TrendingUp },
];

const navItems = [
  { icon: FileText, label: "Daily Report", badge: "New", active: true },
  { icon: BarChart3, label: "Analytics" },
  { icon: Activity, label: "Activity Log" },
  { icon: Bell, label: "Alerts", badge: "5" },
  { icon: Download, label: "Export Data" },
  { icon: Clock, label: "History" },
  { icon: Camera, label: "Cameras" },
  { icon: Settings, label: "Settings" },
];

const DashboardSidebar = () => {
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [detections, setDetections] = useState<Detection[]>([
    { id: "DET-001", time: "19:35:12", confidence: "97.2%" },
    { id: "DET-002", time: "19:33:45", confidence: "94.8%" },
    { id: "DET-003", time: "19:30:22", confidence: "99.1%" },
  ]);

  useEffect(() => {
    let active = true;
    const poll = async () => {
      try {
        const [s, d] = await Promise.all([fetchStatus(), fetchDetections()]);
        if (active) { setStatus(s); setDetections(d); }
      } catch {}
    };
    poll();
    const interval = setInterval(poll, 3000);
    return () => { active = false; clearInterval(interval); };
  }, []);

  const stats = status
    ? [
        { icon: Users, value: String(status.detected_today), label: "Detected Today", badge: "+12%", badgeIcon: TrendingUp },
        { icon: Eye, value: String(status.active_zones), label: "Active Zones", badge: "Online", badgeIcon: TrendingUp },
        { icon: ShieldCheck, value: `${status.accuracy}%`, label: "Accuracy", badge: "Stable", badgeIcon: TrendingUp },
        { icon: Zap, value: `${status.processing_ms}ms`, label: "Processing", badge: "Fast", badgeIcon: TrendingUp },
      ]
    : defaultStats;

  return (
    <aside className="w-[340px] border-l-2 border-primary/30 border-glow bg-cyber-surface flex flex-col overflow-y-auto">
      <div className="px-5 pt-5 pb-3">
        <h2 className="font-display text-sm font-bold tracking-[0.2em] text-glow">DASHBOARD</h2>
        <p className="text-xs text-muted-foreground mt-1">Face Detection System v2.4</p>
      </div>

      <div className="grid grid-cols-2 gap-2 px-4 pb-4">
        {stats.map((stat, i) => (
          <div key={i} className="border border-border rounded-sm p-3 bg-secondary/30">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className="h-4 w-4 text-primary/70" />
              <span className="text-[10px] text-primary flex items-center gap-1">
                <stat.badgeIcon className="h-2.5 w-2.5" />
                {stat.badge}
              </span>
            </div>
            <div className="font-display text-xl font-bold text-foreground">{stat.value}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="px-4 pb-2">
        <div className="text-[10px] font-display tracking-[0.2em] text-muted-foreground mb-2 px-1">NAVIGATION</div>
        <nav className="flex flex-col gap-0.5">
          {navItems.map((item, i) => (
            <button key={i} className={`flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors w-full text-left ${
              item.active ? "bg-primary/10 text-primary border border-primary/30" : "text-foreground hover:bg-secondary/50"
            }`}>
              <item.icon className="h-4 w-4 flex-shrink-0" />
              <span className="flex-1 font-ui font-medium">{item.label}</span>
              {item.badge ? (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-sm font-bold ${
                  item.badge === "New" ? "bg-primary/20 text-primary" : "bg-cyber-red/20 text-cyber-red"
                }`}>{item.badge}</span>
              ) : (
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="px-4 pt-3 pb-4 mt-auto">
        <div className="text-[10px] font-display tracking-[0.2em] text-primary/70 mb-3 px-1">RECENT DETECTIONS</div>
        <div className="flex flex-col gap-2">
          {detections.map((det) => (
            <div key={det.id} className="flex items-center justify-between px-3 py-2 bg-secondary/30 rounded-sm border border-border/50 text-xs">
              <span className="text-muted-foreground">{det.id}</span>
              <span className="text-muted-foreground">{det.time}</span>
              <span className="text-primary font-bold">{det.confidence}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
