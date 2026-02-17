export const API_BASE_URL = "http://localhost:8000";

export interface SystemStatus {
  camera: "online" | "offline";
  gpu_usage: number;
  connected: boolean;
  detected_today: number;
  active_zones: number;
  accuracy: number;
  processing_ms: number;
}

export interface Detection {
  id: string;
  time: string;
  confidence: string;
}

export async function fetchStatus(): Promise<SystemStatus> {
  const res = await fetch(`${API_BASE_URL}/api/status`);
  if (!res.ok) throw new Error("Failed to fetch status");
  return res.json();
}

export async function fetchDetections(): Promise<Detection[]> {
  const res = await fetch(`${API_BASE_URL}/api/detections`);
  if (!res.ok) throw new Error("Failed to fetch detections");
  return res.json();
}

export function getCameraStreamUrl(): string {
  return `${API_BASE_URL}/api/camera/stream`;
}
