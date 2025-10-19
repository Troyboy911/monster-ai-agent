import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  FileText, 
  BarChart3, 
  TrendingUp, 
  Activity,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

const stats = [
  {
    title: "Total Users",
    value: "2,847",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Active Sessions",
    value: "1,234",
    change: "+8.2%",
    trend: "up",
    icon: Activity,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "Total Content",
    value: "456",
    change: "+23.1%",
    trend: "up",
    icon: FileText,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "-1.2%",
    trend: "down",
    icon: BarChart3,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

const recentActivities = [
  {
    id: 1,
    type: "user",
    message: "New user registered: john.doe@example.com",
    time: "2 minutes ago",
    icon: Users,
    status: "success"
  },
  {
    id: 2,
    type: "content",
    message: "Content updated: Getting Started Guide",
    time: "5 minutes ago",
    icon: FileText,
    status: "info"
  },
  {
    id: 3,
    type: "system",
    message: "Database backup completed successfully",
    time: "10 minutes ago",
    icon: CheckCircle,
    status: "success"
  },
  {
    id: 4,
    type: "alert",
    message: "High CPU usage detected on server",
    time: "15 minutes ago",
    icon: AlertCircle,
    status: "warning"
  },
];

const aiSuggestions = [
  {
    title: "Optimize User Onboarding",
    description: "Create an interactive tutorial for new users",
    impact: "High",
    effort: "Medium"
  },
  {
    title: "Add Dark Mode",
    description: "Implement dark theme for better user experience",
    impact: "Medium",
    effort: "Low"
  },
  {
    title: "Performance Dashboard",
    description: "Build real-time performance monitoring",
    impact: "High",
    effort: "High"
  },
];

export const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="gradient-card rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-card-foreground mb-2">
              Welcome back, Admin! 👋
            </h1>
            <p className="text-muted-foreground">
              Here's what's happening with your application today.
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary-hover">
            <Plus className="h-4 w-4 mr-2" />
            Create New
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="gradient-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <Badge 
                        variant={stat.trend === 'up' ? 'default' : 'destructive'} 
                        className="text-xs"
                      >
                        {stat.trend === 'up' ? <TrendingUp className="h-3 w-3 mr-1" /> : <ArrowUpRight className="h-3 w-3 mr-1 rotate-180" />}
                        {stat.change}
                      </Badge>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Recent Activity
            </CardTitle>
            <CardDescription>
              Latest events and updates from your system
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <div className={`p-2 rounded-lg ${
                    activity.status === 'success' ? 'bg-success/10 text-success' :
                    activity.status === 'warning' ? 'bg-warning/10 text-warning' :
                    'bg-primary/10 text-primary'
                  }`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-card-foreground">{activity.message}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* AI Suggestions */}
        <Card className="gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Suggestions
            </CardTitle>
            <CardDescription>
              Smart recommendations to improve your application
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiSuggestions.map((suggestion, index) => (
              <div key={index} className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-smooth cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-card-foreground mb-1">{suggestion.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{suggestion.description}</p>
                    <div className="flex gap-2">
                      <Badge variant={suggestion.impact === 'High' ? 'default' : 'secondary'} className="text-xs">
                        Impact: {suggestion.impact}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Effort: {suggestion.effort}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Performance Overview
          </CardTitle>
          <CardDescription>
            System health and usage metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Server Load</span>
                <span className="text-sm text-muted-foreground">72%</span>
              </div>
              <Progress value={72} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Memory Usage</span>
                <span className="text-sm text-muted-foreground">45%</span>
              </div>
              <Progress value={45} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Database Load</span>
                <span className="text-sm text-muted-foreground">63%</span>
              </div>
              <Progress value={63} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};