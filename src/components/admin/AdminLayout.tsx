import React, { useState, cloneElement, ReactElement } from "react";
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

  const handleChatMessage = (message: string) => {
    setIsChatOpen(true);
    // Here you would typically send the message to the AI chat
    console.log("Chat message received:", message);
  };

  // Clone children with chat message handler if they support it
  const enhancedChildren = React.isValidElement(children) 
    ? cloneElement(children as ReactElement<any>, { onChatMessage: handleChatMessage })
    : children;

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
          {enhancedChildren}
        </main>
      </div>

      {/* AI Agent Chat Toggle Button */}
      <Button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary hover:bg-primary-hover shadow-glow transition-smooth z-50"
        size="icon"
      >
        {isChatOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </Button>

      {/* Floating AI Agent Chat Panel */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-card border border-border shadow-strong rounded-lg z-40 animate-scale-in">
          <AIAgentChat onClose={() => setIsChatOpen(false)} />
        </div>
      )}
    </div>
  );
};