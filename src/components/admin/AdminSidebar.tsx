import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  BarChart3,
  Database,
  Menu,
  Sparkles,
  Code,
  Palette,
} from "lucide-react";

interface AdminSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navigation = [
  { 
    name: "Dashboard", 
    icon: LayoutDashboard, 
    href: "/admin", 
    description: "Overview & analytics" 
  },
  { 
    name: "Users", 
    icon: Users, 
    href: "/admin/users", 
    description: "Manage users" 
  },
  { 
    name: "Content", 
    icon: FileText, 
    href: "/admin/content", 
    description: "Content management" 
  },
  { 
    name: "Analytics", 
    icon: BarChart3, 
    href: "/admin/analytics", 
    description: "Usage statistics" 
  },
  { 
    name: "Database", 
    icon: Database, 
    href: "/admin/database", 
    description: "Data management" 
  },
  { 
    name: "Components", 
    icon: Code, 
    href: "/admin/components", 
    description: "UI components" 
  },
  { 
    name: "Design", 
    icon: Palette, 
    href: "/admin/design", 
    description: "Theme & styling" 
  },
  { 
    name: "Settings", 
    icon: Settings, 
    href: "/admin/settings", 
    description: "System settings" 
  },
];

export const AdminSidebar = ({ collapsed, onToggle }: AdminSidebarProps) => {
  const [activeItem, setActiveItem] = useState("Dashboard");

  return (
    <div className={cn(
      "fixed left-0 top-0 h-full bg-admin-sidebar border-r border-border transition-all duration-300 z-10",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 h-16 border-b border-border">
        <div className={cn(
          "flex items-center gap-3 transition-opacity duration-200",
          collapsed ? "opacity-0" : "opacity-100"
        )}>
          <div className="h-8 w-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-admin-sidebar-foreground">Admin Panel</h1>
            <p className="text-xs text-admin-sidebar-foreground/60">with AI Agent</p>
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="h-8 w-8 text-admin-sidebar-foreground hover:bg-admin-sidebar-hover transition-smooth"
        >
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="p-2 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;
          
          return (
            <Button
              key={item.name}
              variant="ghost"
              onClick={() => setActiveItem(item.name)}
              className={cn(
                "w-full justify-start h-12 px-3 text-admin-sidebar-foreground hover:bg-admin-sidebar-hover transition-smooth",
                isActive && "bg-admin-sidebar-active text-white hover:bg-admin-sidebar-active"
              )}
            >
              <Icon className={cn(
                "h-5 w-5 flex-shrink-0",
                collapsed ? "mx-auto" : "mr-3"
              )} />
              
              {!collapsed && (
                <div className="flex-1 text-left">
                  <div className="font-medium text-sm">{item.name}</div>
                  <div className="text-xs opacity-60">{item.description}</div>
                </div>
              )}
            </Button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      {!collapsed && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="glass rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-admin-sidebar-foreground">AI Assistant</span>
            </div>
            <p className="text-xs text-admin-sidebar-foreground/60 leading-relaxed">
              Use the AI agent to build features, manage content, and customize your admin panel.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};