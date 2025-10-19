import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Monitor, 
  Smartphone, 
  Plus, 
  Settings,
  Eye,
  MousePointer2
} from "lucide-react";
import { SectionEditor } from "./SectionEditor";

interface SiteSection {
  id: string;
  name: string;
  content: string;
  isBuilt: boolean;
  isEditing: boolean;
}

interface WebBuilderCanvasProps {
  siteName: string;
  template: string;
  onChatMessage: (message: string) => void;
}

export const WebBuilderCanvas = ({ siteName, template, onChatMessage }: WebBuilderCanvasProps) => {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [sections, setSections] = useState<SiteSection[]>([
    { id: 'header', name: 'Header', content: '', isBuilt: false, isEditing: false },
    { id: 'hero', name: 'Hero Section', content: '', isBuilt: false, isEditing: false },
    { id: 'features', name: 'Features', content: '', isBuilt: false, isEditing: false },
    { id: 'about', name: 'About', content: '', isBuilt: false, isEditing: false },
    { id: 'contact', name: 'Contact', content: '', isBuilt: false, isEditing: false },
    { id: 'footer', name: 'Footer', content: '', isBuilt: false, isEditing: false },
  ]);

  const handleSectionClick = (sectionId: string) => {
    const section = sections.find(s => s.id === sectionId);
    if (!section) return;

    if (!section.isBuilt) {
      // Trigger AI assistance for building this section
      onChatMessage(`Help me build the ${section.name.toLowerCase()} section for my ${template} website called "${siteName}". What should we include?`);
    }

    // Set section as editing
    setSections(prev => prev.map(s => 
      s.id === sectionId 
        ? { ...s, isEditing: !s.isEditing }
        : { ...s, isEditing: false }
    ));
  };

  const handleSectionUpdate = (sectionId: string, content: string) => {
    setSections(prev => prev.map(s => 
      s.id === sectionId 
        ? { ...s, content, isBuilt: true, isEditing: false }
        : s
    ));
  };

  const editingSection = sections.find(s => s.isEditing);

  return (
    <div className="h-full flex flex-col">
      {/* Canvas Toolbar */}
      <div className="flex items-center justify-between p-4 bg-card border-b border-border">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold text-card-foreground">{siteName}</h2>
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              variant={viewMode === 'desktop' ? 'default' : 'outline'}
              onClick={() => setViewMode('desktop')}
            >
              <Monitor className="h-4 w-4" />
            </Button>
            <Button 
              size="sm" 
              variant={viewMode === 'mobile' ? 'default' : 'outline'}
              onClick={() => setViewMode('mobile')}
            >
              <Smartphone className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button size="sm" variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 bg-muted/20 p-6 overflow-auto">
        <div className={`mx-auto bg-card shadow-strong rounded-lg overflow-hidden transition-all duration-300 ${
          viewMode === 'desktop' ? 'max-w-6xl' : 'max-w-sm'
        }`}>
          
          {/* Website Canvas */}
          <div className="min-h-screen bg-background">
            {sections.map((section, index) => (
              <div key={section.id} className="relative group">
                {/* Section Content or Placeholder */}
                {section.isBuilt ? (
                  <div 
                    className="min-h-24 p-6 cursor-pointer hover:bg-accent/5 transition-colors relative"
                    onClick={() => handleSectionClick(section.id)}
                  >
                    <div dangerouslySetInnerHTML={{ __html: section.content }} />
                    
                    {/* Edit Overlay */}
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button size="sm" variant="secondary">
                        <Settings className="h-4 w-4 mr-2" />
                        Edit {section.name}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div 
                    className="min-h-32 border-2 border-dashed border-border bg-muted/10 hover:bg-accent/5 hover:border-primary/50 cursor-pointer transition-all flex items-center justify-center group"
                    onClick={() => handleSectionClick(section.id)}
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                        <Plus className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-medium text-card-foreground mb-1">{section.name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MousePointer2 className="h-3 w-3" />
                        Click to build with AI
                      </p>
                    </div>
                  </div>
                )}
                
                {/* Section Divider */}
                {index < sections.length - 1 && (
                  <div className="h-px bg-border/50" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Editor Modal */}
      {editingSection && (
        <SectionEditor
          section={editingSection}
          onSave={(content) => handleSectionUpdate(editingSection.id, content)}
          onClose={() => setSections(prev => prev.map(s => ({ ...s, isEditing: false })))}
          onAIHelp={(prompt) => onChatMessage(prompt)}
        />
      )}
    </div>
  );
};