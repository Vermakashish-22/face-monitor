import { useState, useEffect } from "react";
import { Camera, Shield, Video } from "lucide-react";
import { getCameraStreamUrl, fetchStatus } from "@/lib/api";

const CameraViewer = () => {
  const [time, setTime] = useState(new Date());
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStatus, setCameraStatus] = useState<"online" | "offline">("offline");

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let active = true;
    const poll = async () => {
      try {
        const data = await fetchStatus();
        if (active) setCameraStatus(data.camera);
      } catch {
        if (active) setCameraStatus("offline");
      }
    };
    poll();
    const interval = setInterval(poll, 3000);
    return () => { active = false; clearInterval(interval); };
  }, []);

  const clock = time.toLocaleTimeString("en-US", { hour12: false });
  const isOnline = cameraActive && cameraStatus === "online";

  return (
    <div className="flex flex-col flex-1 border-2 border-primary/30 border-glow bg-cyber-surface relative overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isOnline ? "bg-cyber-success" : "bg-cyber-red"}`} />
            <span className={`w-2 h-2 rounded-full ${isOnline ? "bg-cyber-success" : "bg-cyber-red"} opacity-60`} />
          </div>
          <span className={`font-display text-xs font-bold tracking-wider ${isOnline ? "text-cyber-success" : "text-cyber-red"}`}>
            {isOnline ? "ONLINE" : "OFFLINE"}
          </span>
        </div>
        <div className="text-xs text-muted-foreground">CAM-01 · 1920×1080 · 30FPS</div>
        <div className="flex items-center gap-2 text-muted-foreground text-xs">
          <Shield className="h-3.5 w-3.5" />
          <span>SECURED</span>
        </div>
      </div>

      {/* Camera area */}
      <div className="flex-1 flex items-center justify-center relative scan-line">
        <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-primary/50" />
        <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-primary/50" />
        <div className="absolute bottom-16 left-8 w-12 h-12 border-b-2 border-l-2 border-primary/50" />
        <div className="absolute bottom-16 right-8 w-12 h-12 border-b-2 border-r-2 border-primary/50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-8 bg-primary/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-px w-8 bg-primary/30" />

        {cameraActive && (
            <img
              src={`${getCameraStreamUrl()}?t=${Date.now()}`}
              alt="Camera Feed"
              className="absolute inset-0 w-full h-full object-cover z-0"
              onLoad={() => setCameraStatus("online")}
              onError={() => setCameraStatus("offline")}
            />
          )}
          {!cameraActive && (
          <div className="flex flex-col items-center gap-4 text-center z-10">
            <div className="p-4 border-2 border-primary/40 rounded-lg">
              <Camera className="h-12 w-12 text-primary/60" />
            </div>
            <h3 className="font-display text-sm tracking-[0.3em] text-primary/70 uppercase">
              Camera Access Denied or Unavailable
            </h3>
            <p className="text-muted-foreground text-sm">Check browser permissions</p>
          </div>
        )}

        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-scan z-20" />
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-border/50">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-2 h-2 rounded-full bg-primary/50 animate-pulse-glow" />
          <span>Detection Zone Active</span>
        </div>
        <button
          onClick={() => setCameraActive((p) => !p)}
          className="flex items-center gap-2 px-5 py-2 rounded-sm border border-border bg-secondary hover:bg-secondary/80 text-foreground text-sm transition-colors"
        >
          <Video className="h-4 w-4" />
          <span>{cameraActive ? "Stop Camera" : "Start Camera"}</span>
        </button>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className={cameraActive ? "text-cyber-red animate-pulse-glow" : "text-cyber-red"}>REC</span>
          <span>· {clock}</span>
        </div>
      </div>
    </div>
  );
};

export default CameraViewer;
