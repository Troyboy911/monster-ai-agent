import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { SiteBuilder } from "@/components/admin/SiteBuilder";

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string } | null>(null);

  const handleLogin = (credentials: { email: string; password: string }) => {
    setUser({ email: credentials.email });
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <AdminLayout>
      {window.location.pathname === '/build' ? (
        <SiteBuilder />
      ) : (
        <AdminDashboard />
      )}
    </AdminLayout>
  );
};

export default Index;
