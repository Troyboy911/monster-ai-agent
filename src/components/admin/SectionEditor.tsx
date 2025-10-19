import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Code, 
  Eye, 
  Sparkles, 
  Save, 
  X,
  Palette,
  Type,
  Image as ImageIcon,
  Layout
} from "lucide-react";

interface SectionEditorProps {
  section: {
    id: string;
    name: string;
    content: string;
    isBuilt: boolean;
  };
  onSave: (content: string) => void;
  onClose: () => void;
  onAIHelp: (prompt: string) => void;
}

const sectionTemplates = {
  header: [
    { name: "Simple Navigation", content: `<header class="bg-white shadow-sm border-b"><nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between h-16"><div class="flex items-center"><h1 class="text-xl font-bold">Logo</h1></div><div class="flex items-center space-x-8"><a href="#" class="text-gray-700 hover:text-gray-900">Home</a><a href="#" class="text-gray-700 hover:text-gray-900">About</a><a href="#" class="text-gray-700 hover:text-gray-900">Services</a><a href="#" class="text-gray-700 hover:text-gray-900">Contact</a></div></div></nav></header>` },
    { name: "Header with CTA", content: `<header class="bg-white shadow-sm"><nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between items-center h-16"><div class="flex items-center"><h1 class="text-xl font-bold text-blue-600">Brand</h1></div><div class="hidden md:flex items-center space-x-8"><a href="#" class="text-gray-700 hover:text-blue-600">Home</a><a href="#" class="text-gray-700 hover:text-blue-600">About</a><a href="#" class="text-gray-700 hover:text-blue-600">Services</a><button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Get Started</button></div></div></nav></header>` }
  ],
  hero: [
    { name: "Simple Hero", content: `<section class="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h1 class="text-4xl md:text-6xl font-bold mb-6">Welcome to the Future</h1><p class="text-xl mb-8 max-w-2xl mx-auto">Transform your business with our innovative solutions and cutting-edge technology.</p><button class="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Get Started</button></div></section>` },
    { name: "Hero with Image", content: `<section class="bg-white py-20"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"><div><h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Build Something Amazing</h1><p class="text-xl text-gray-600 mb-8">Create beautiful, responsive websites with our powerful tools and AI assistance.</p><div class="flex gap-4"><button class="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700">Start Building</button><button class="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50">Learn More</button></div></div><div class="bg-gray-200 rounded-xl h-80 flex items-center justify-center"><span class="text-gray-500">Hero Image</span></div></div></div></section>` }
  ]
};

export const SectionEditor = ({ section, onSave, onClose, onAIHelp }: SectionEditorProps) => {
  const [content, setContent] = useState(section.content);
  const [activeTab, setActiveTab] = useState("edit");

  const templates = sectionTemplates[section.id as keyof typeof sectionTemplates] || [];

  const handleSave = () => {
    onSave(content);
  };

  const handleTemplateSelect = (templateContent: string) => {
    setContent(templateContent);
  };

  const handleAIHelp = (prompt: string) => {
    onAIHelp(`${prompt} for the ${section.name} section`);
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[90vh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Layout className="h-5 w-5" />
              Edit {section.name}
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="edit">Edit</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="ai">AI Assistant</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-auto">
            <TabsContent value="edit" className="h-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">HTML Content</label>
                    <Textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="min-h-64 font-mono text-sm"
                      placeholder={`Enter HTML content for ${section.name}...`}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSave} className="bg-primary hover:bg-primary-hover">
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => handleAIHelp("Help me improve this section")}>
                      <Sparkles className="h-4 w-4 mr-2" />
                      AI Improve
                    </Button>
                  </div>
                </div>
                
                <div className="bg-muted/20 rounded-lg p-4">
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    Live Preview
                  </h3>
                  <div className="bg-white rounded border min-h-48 p-4">
                    {content ? (
                      <div dangerouslySetInnerHTML={{ __html: content }} />
                    ) : (
                      <div className="flex items-center justify-center h-32 text-muted-foreground">
                        Enter content to see preview
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="templates" className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold mb-2">Choose a Template</h3>
                <p className="text-muted-foreground">Select a pre-built template to get started quickly</p>
              </div>
              
              {templates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {templates.map((template, index) => (
                    <Card key={index} className="cursor-pointer hover:shadow-medium transition-shadow" onClick={() => handleTemplateSelect(template.content)}>
                      <CardHeader>
                        <CardTitle className="text-sm">{template.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-muted/20 rounded h-32 flex items-center justify-center mb-3">
                          <span className="text-muted-foreground text-sm">Template Preview</span>
                        </div>
                        <Button size="sm" className="w-full">
                          Use Template
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No templates available for this section yet</p>
                  <Button variant="outline" onClick={() => handleAIHelp("Create a template")}>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate with AI
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="ai" className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold mb-2">AI Assistant</h3>
                <p className="text-muted-foreground">Get help building your {section.name.toLowerCase()}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card className="cursor-pointer hover:shadow-medium transition-shadow" onClick={() => handleAIHelp("Create a modern design")}>
                  <CardContent className="p-4 text-center">
                    <Palette className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h4 className="font-medium mb-2">Design Help</h4>
                    <p className="text-sm text-muted-foreground">Get design suggestions and modern layouts</p>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-medium transition-shadow" onClick={() => handleAIHelp("Improve the content and copy")}>
                  <CardContent className="p-4 text-center">
                    <Type className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h4 className="font-medium mb-2">Content Help</h4>
                    <p className="text-sm text-muted-foreground">Improve copy and messaging</p>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-medium transition-shadow" onClick={() => handleAIHelp("Add images and media")}>
                  <CardContent className="p-4 text-center">
                    <ImageIcon className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h4 className="font-medium mb-2">Media Help</h4>
                    <p className="text-sm text-muted-foreground">Add images and visual elements</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="preview" className="h-full">
              <div className="bg-white rounded-lg border h-full p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium">Full Preview</h3>
                  <Badge variant="secondary">{section.name}</Badge>
                </div>
                <div className="h-full overflow-auto">
                  {content ? (
                    <div dangerouslySetInnerHTML={{ __html: content }} />
                  ) : (
                    <div className="flex items-center justify-center h-64 text-muted-foreground">
                      No content to preview
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};