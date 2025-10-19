import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { WebBuilderCanvas } from "./WebBuilderCanvas";
import { 
  Plus,
  Sparkles,
  ArrowLeft
} from "lucide-react";

const templates = [
  {
    id: "landing",
    name: "Landing Page",
    description: "Perfect for showcasing products or services",
    features: ["Hero Section", "Features", "Testimonials", "CTA"],
    color: "bg-blue-500"
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Showcase your work and projects",
    features: ["Gallery", "About", "Contact", "Resume"],
    color: "bg-purple-500"
  },
  {
    id: "blog",
    name: "Blog",
    description: "Share your thoughts and expertise",
    features: ["Posts", "Categories", "Comments", "SEO"],
    color: "bg-green-500"
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    description: "Sell products online",
    features: ["Products", "Cart", "Checkout", "Payments"],
    color: "bg-orange-500"
  },
  {
    id: "livecam",
    name: "Live Cam",
    description: "Live streaming and video content platform",
    features: ["Live Stream", "Chat", "Subscriptions", "Analytics"],
    color: "bg-red-500"
  },
  {
    id: "content",
    name: "Content Site",
    description: "Rich media content and publishing platform",
    features: ["Media Library", "Articles", "Videos", "Membership"],
    color: "bg-indigo-500"
  },
  {
    id: "saas",
    name: "SaaS Platform",
    description: "Software as a Service business site",
    features: ["Pricing", "Dashboard", "API Docs", "Support"],
    color: "bg-cyan-500"
  },
  {
    id: "restaurant",
    name: "Restaurant",
    description: "Food business and reservation platform",
    features: ["Menu", "Reservations", "Gallery", "Reviews"],
    color: "bg-amber-500"
  },
  {
    id: "fitness",
    name: "Fitness & Gym",
    description: "Health and fitness business site",
    features: ["Classes", "Trainers", "Membership", "Schedule"],
    color: "bg-emerald-500"
  },
  {
    id: "education",
    name: "Education",
    description: "Online learning and course platform",
    features: ["Courses", "Students", "Certificates", "Progress"],
    color: "bg-violet-500"
  },
  {
    id: "realestate",
    name: "Real Estate",
    description: "Property listings and real estate business",
    features: ["Listings", "Search", "Agents", "Mortgage"],
    color: "bg-teal-500"
  },
  {
    id: "medical",
    name: "Medical & Health",
    description: "Healthcare and medical practice site",
    features: ["Appointments", "Services", "Doctors", "Testimonials"],
    color: "bg-rose-500"
  },
  {
    id: "agency",
    name: "Creative Agency",
    description: "Design and marketing agency showcase",
    features: ["Services", "Case Studies", "Team", "Process"],
    color: "bg-pink-500"
  },
  {
    id: "nonprofit",
    name: "Non-Profit",
    description: "Charity and non-profit organization site",
    features: ["Donations", "Volunteers", "Events", "Impact"],
    color: "bg-lime-500"
  },
  {
    id: "news",
    name: "News & Media",
    description: "News publication and media outlet",
    features: ["Articles", "Categories", "Breaking News", "Authors"],
    color: "bg-slate-500"
  },
  {
    id: "event",
    name: "Event Management",
    description: "Event planning and ticketing platform",
    features: ["Events", "Tickets", "Schedule", "Speakers"],
    color: "bg-yellow-500"
  },
  {
    id: "travel",
    name: "Travel & Tourism",
    description: "Travel booking and tourism site",
    features: ["Destinations", "Bookings", "Reviews", "Packages"],
    color: "bg-sky-500"
  },
  {
    id: "beauty",
    name: "Beauty & Salon",
    description: "Beauty services and appointment booking",
    features: ["Services", "Booking", "Gallery", "Staff"],
    color: "bg-fuchsia-500"
  },
  {
    id: "automotive",
    name: "Automotive",
    description: "Car dealership and automotive services",
    features: ["Inventory", "Services", "Financing", "Trade-in"],
    color: "bg-gray-500"
  },
  {
    id: "photography",
    name: "Photography",
    description: "Professional photography portfolio",
    features: ["Portfolio", "Services", "Booking", "Packages"],
    color: "bg-neutral-500"
  }
];

interface SiteBuilderProps {
  onChatMessage?: (message: string) => void;
}

export const SiteBuilder = ({ onChatMessage }: SiteBuilderProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [siteName, setSiteName] = useState("");
  const [siteDescription, setSiteDescription] = useState("");
  const [step, setStep] = useState(1);

  const handleCreateSite = () => {
    if (siteName && selectedTemplate) {
      console.log("Creating site:", { siteName, siteDescription, selectedTemplate });
      setStep(2);
    }
  };

  const handleStartBuilding = () => {
    setStep(3);
    onChatMessage?.(`I'm ready to build my ${templates.find(t => t.id === selectedTemplate)?.name.toLowerCase()} website called "${siteName}". Let's start with the first section!`);
  };

  // Canvas Builder View
  if (step === 3) {
    return (
      <div className="h-full flex flex-col">
        {/* Back Button */}
        <div className="p-4 border-b border-border">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setStep(2)}
            className="mb-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Overview
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-card-foreground">Building: {siteName}</h1>
              <p className="text-sm text-muted-foreground">Click sections to build them with AI</p>
            </div>
          </div>
        </div>
        
        <WebBuilderCanvas 
          siteName={siteName}
          template={selectedTemplate}
          onChatMessage={onChatMessage || (() => {})}
        />
      </div>
    );
  }

  // Site Setup Success View
  if (step === 2) {
    return (
      <div className="max-w-2xl mx-auto space-y-8 py-12">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-6 animate-scale-in">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-card-foreground mb-4">Site Setup Complete!</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Your "{siteName}" {templates.find(t => t.id === selectedTemplate)?.name.toLowerCase()} site is ready to build
          </p>
          
          <div className="flex gap-4 justify-center">
            <Button 
              onClick={handleStartBuilding}
              className="bg-primary hover:bg-primary-hover px-8 py-3"
              size="lg"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Start Building with AI
            </Button>
          </div>
        </div>

        <Card className="gradient-card">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg mb-4 text-center">What's Next?</h3>
            <div className="grid gap-4">
              <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold text-sm">1</span>
                </div>
                <div>
                  <p className="font-medium text-sm">Build Your Sections</p>
                  <p className="text-xs text-muted-foreground">Click on sections to build them with AI assistance</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted/20 rounded-lg">
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <span className="text-muted-foreground font-semibold text-sm">2</span>
                </div>
                <div>
                  <p className="font-medium text-sm">Customize & Preview</p>
                  <p className="text-xs text-muted-foreground">Fine-tune your design and see it come to life</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted/20 rounded-lg">
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <span className="text-muted-foreground font-semibold text-sm">3</span>
                </div>
                <div>
                  <p className="font-medium text-sm">Deploy & Share</p>
                  <p className="text-xs text-muted-foreground">Publish your site and share it with the world</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="gradient-card rounded-lg p-6">
        <h1 className="text-2xl font-bold text-card-foreground mb-2">Create New Site</h1>
        <p className="text-muted-foreground">
          Choose a template and customize it with AI assistance
        </p>
      </div>

      {/* Site Details */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle>Site Details</CardTitle>
          <CardDescription>
            Tell us about your site
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="site-name">Site Name</Label>
            <Input
              id="site-name"
              placeholder="My Awesome Site"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="site-description">Description (Optional)</Label>
            <Textarea
              id="site-description"
              placeholder="A brief description of your site..."
              value={siteDescription}
              onChange={(e) => setSiteDescription(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Template Selection */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle>Choose Template</CardTitle>
          <CardDescription>
            Select a starting point for your site
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templates.map((template) => (
              <div
                key={template.id}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedTemplate === template.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-3 h-3 rounded-full ${template.color} mt-1.5`} />
                  <div className="flex-1">
                    <h3 className="font-semibold text-card-foreground mb-1">
                      {template.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {template.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {template.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Create Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleCreateSite}
          disabled={!siteName || !selectedTemplate}
          className="bg-primary hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Site
        </Button>
      </div>
    </div>
  );
};