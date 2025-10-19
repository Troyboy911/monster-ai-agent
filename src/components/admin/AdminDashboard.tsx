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
    title: "Sites Created",
    value: "12",
    change: "+3 this week",
    trend: "up",
    icon: FileText,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "AI Interactions",
    value: "89",
    change: "+24 today",
    trend: "up",
    icon: Sparkles,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Pages Built",
    value: "47",
    change: "+8 this week",
    trend: "up",
    icon: Activity,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "Templates Used",
    value: "4",
    change: "Portfolio trending",
    trend: "up",
    icon: BarChart3,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

const recentActivities = [
  {
    id: 1,
    type: "site",
    message: "New site created: My Portfolio",
    time: "2 minutes ago",
    icon: Plus,
    status: "success"
  },
  {
    id: 2,
    type: "ai",
    message: "AI generated landing page layout",
    time: "5 minutes ago",
    icon: Sparkles,
    status: "info"
  },
  {
    id: 3,
    type: "deploy",
    message: "Site deployed successfully: myawesomesite.com",
    time: "10 minutes ago",
    icon: CheckCircle,
    status: "success"
  },
  {
    id: 4,
    type: "template",
    message: "Blog template customized with dark theme",
    time: "15 minutes ago",
    icon: FileText,
    status: "info"
  },
];

const aiSuggestions = [
  {
    title: "Add E-commerce Features",
    description: "Enable online payments and product management",
    impact: "High",
    effort: "Medium"
  },
  {
    title: "SEO Optimization",
    description: "Auto-generate meta tags and sitemap",
    impact: "High",
    effort: "Low"
  },
  {
    title: "Mobile App Version",
    description: "Create PWA version of your sites",
    impact: "Medium",
    effort: "High"
  },
];

interface AdminDashboardProps {
  onChatMessage?: (message: string) => void;
}

export const AdminDashboard = ({ onChatMessage }: AdminDashboardProps) => {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="gradient-card rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-card-foreground mb-2">
              Site Builder Dashboard 🚀
            </h1>
            <p className="text-muted-foreground">
              Create beautiful websites with AI assistance
            </p>
          </div>
          <Button 
            className="bg-primary hover:bg-primary-hover"
            onClick={() => window.location.href = '/build'}
          >
            <Plus className="h-4 w-4 mr-2" />
            Create New Site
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

      {/* Quick Actions */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowUpRight className="h-5 w-5" />
            Quick Actions
          </CardTitle>
          <CardDescription>
            Common site building tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <Plus className="h-6 w-6" />
              <span>Create New Site</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <Sparkles className="h-6 w-6" />
              <span>AI Design Help</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <CheckCircle className="h-6 w-6" />
              <span>Deploy Sites</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};