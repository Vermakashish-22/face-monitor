import { useState, useEffect } from "react";
import { Cpu, Wifi, MonitorPlay } from "lucide-react";
import { fetchStatus, type SystemStatus } from "@/lib/api";

const Header = () => {
  const [time, setTime] = useState(new Date());
  const [status, setStatus] = useState<SystemStatus | null>(null);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let active = true;
    const poll = async () => {
      try {
        const data = await fetchStatus();
        if (active) setStatus(data);
      } catch {}
    };
    poll();
    const interval = setInterval(poll, 3000);
    return () => { active = false; clearInterval(interval); };
  }, []);

  const formatted = time.toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", year: "numeric",
  });
  const clock = time.toLocaleTimeString("en-US", { hour12: false });
  const gpuUsage = status?.gpu_usage ?? 59;
  const connected = status?.connected ?? false;

  return (
    <header className="flex items-center justify-between px-5 py-3 border-b-2 border-primary/30 border-glow bg-cyber-surface">
      <div className="flex items-center gap-3">
        <div className="glow-dot animate-pulse-glow" />
        <span className="font-display text-lg font-bold text-glow tracking-widest">FACEGUARD</span>
        <span className="text-muted-foreground text-sm hidden sm:inline">AI Detection Platform</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <Wifi className="h-4 w-4" />
        <span>{formatted} · {clock}</span>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Cpu className="h-4 w-4" />
          <span>GPU</span>
          <span className="text-glow font-bold">{gpuUsage}%</span>
        </div>
        <span className={connected ? "text-cyber-success font-semibold" : "text-cyber-red font-semibold"}>
          ⚡ {connected ? "Connected" : "Disconnected"}
        </span>
        <MonitorPlay className="h-5 w-5 text-muted-foreground" />
      </div>
    </header>
  );
};

export default Header;
