import { useState } from "react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";
import { AIAgentChat } from "./AIAgentChat";
import { Button } from "@/components/ui/button";
import { MessageSquare, X } from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar 
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      {/* Main Content */}
      <div className={`transition-all duration-300 ${
        sidebarCollapsed ? 'ml-16' : 'ml-64'
      }`}>
        <AdminHeader />
        
        <main className="p-6">
          {children}
        </main>
      </div>

      {/* AI Agent Chat Toggle Button */}
      <Button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary hover:bg-primary-hover shadow-glow transition-smooth z-40"
        size="icon"
      >
        {isChatOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </Button>

      {/* AI Agent Chat Panel */}
      <div className={`fixed top-0 right-0 h-full w-96 bg-card border-l border-border shadow-strong transform transition-transform duration-300 z-30 ${
        isChatOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <AIAgentChat onClose={() => setIsChatOpen(false)} />
      </div>

      {/* Overlay */}
      {isChatOpen && (
        <div 
          className="fixed inset-0 bg-background/50 backdrop-blur-sm z-20"
          onClick={() => setIsChatOpen(false)}
        />
      )}
    </div>
  );
};