import Header from "@/components/Header";
import CameraViewer from "@/components/CameraViewer";
import DashboardSidebar from "@/components/DashboardSidebar";

const Index = () => (
  <div className="min-h-screen bg-background flex items-center justify-center p-4">
    <div className="w-full max-w-[1600px] h-[92vh] border border-primary/30 border-glow bg-cyber-dark flex flex-col">
      <Header />

      <div className="flex flex-1 overflow-hidden p-3 gap-3">
        <div className="flex-1 flex">
          <CameraViewer />
        </div>
        <DashboardSidebar />
      </div>
    </div>
  </div>
);

export default Index;
