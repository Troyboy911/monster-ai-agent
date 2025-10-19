import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Send, 
  Sparkles, 
  X, 
  Code, 
  Palette, 
  Database, 
  Zap,
  Bot,
  User,
  Key,
  Settings
} from "lucide-react";
import { AIService } from "@/lib/api";
import { ApiKeySetup } from "./ApiKeySetup";

interface Message {
  id: string;
  type: 'user' | 'agent';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

interface AIAgentChatProps {
  onClose: () => void;
}

const quickActions = [
  { icon: Code, label: "Generate Component", command: "Create a new React component" },
  { icon: Palette, label: "Update Styles", command: "Help me update the styling" },
  { icon: Database, label: "Database Query", command: "Help me with database operations" },
  { icon: Zap, label: "Add Feature", command: "Add a new feature to the admin panel" },
];

export const AIAgentChat = ({ onClose }: AIAgentChatProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'agent',
      content: "Hello! I'm your AI assistant. I need API keys to provide intelligent responses. Please configure your AI providers to get started.",
      timestamp: new Date(),
      suggestions: [
        "Set up API keys",
        "Show me the analytics", 
        "Create a new user",
        "Update settings"
      ]
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showApiSetup, setShowApiSetup] = useState(false);
  const [aiService, setAiService] = useState<AIService | null>(null);
  const [currentProvider, setCurrentProvider] = useState<'openai' | 'perplexity'>('openai');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Check for stored API keys on component mount
    const storedOpenaiKey = localStorage.getItem('openai_api_key');
    const storedPerplexityKey = localStorage.getItem('perplexity_api_key');
    
    if (storedOpenaiKey) {
      const service = new AIService(storedOpenaiKey, storedPerplexityKey || '');
      setAiService(service);
    }
  }, []);

  const handleApiKeysSet = (openaiKey: string, perplexityKey: string) => {
    const service = new AIService(openaiKey, perplexityKey);
    setAiService(service);
    
    // Update welcome message
    const welcomeMessage: Message = {
      id: Date.now().toString(),
      content: "Great! I'm now connected to AI services. I can help you with admin tasks, answer questions, and provide intelligent assistance. What would you like to do?",
      type: "agent",
      timestamp: new Date(),
      suggestions: [
        "Show analytics overview",
        "Create new user",
        "Generate report",
        "Help with settings"
      ]
    };
    
    setMessages(prev => [...prev, welcomeMessage]);
  };

  const handleSend = async (message?: string) => {
    const messageText = message || input.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      let response: string;
      
      if (aiService) {
        response = await aiService.getResponse(messageText, currentProvider);
      } else {
        response = "I need API keys to provide intelligent responses. Please click 'Set up API keys' to configure your AI providers.";
      }

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'agent',
        content: response,
        timestamp: new Date(),
        suggestions: aiService ? [
          "Tell me more",
          "Show options", 
          "Help with setup",
          "Generate report"
        ] : ["Set up API keys"]
      };
      
      setMessages(prev => [...prev, agentMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'agent',
        content: "I encountered an error while processing your request. Please check your API keys and try again.",
        timestamp: new Date(),
        suggestions: ["Set up API keys", "Try again"]
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion === "Set up API keys") {
      setShowApiSetup(true);
      return;
    }
    handleSend(suggestion);
  };

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-card-foreground">AI Agent</h2>
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${aiService ? 'bg-success' : 'bg-warning'}`} />
              <span className="text-xs text-muted-foreground">
                {aiService ? 'Connected' : 'Setup Required'}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!aiService && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowApiSetup(true)}
              className="h-8 px-2"
            >
              <Key className="h-3 w-3" />
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-b border-border">
        <h3 className="text-sm font-medium mb-3 text-card-foreground">Quick Actions</h3>
        <div className="flex gap-2 flex-wrap mb-3">
          {aiService ? (
            <>
              <Button 
                variant={currentProvider === 'openai' ? 'default' : 'outline'} 
                size="sm" 
                className="h-7 text-xs"
                onClick={() => setCurrentProvider('openai')}
              >
                <Zap className="h-3 w-3 mr-1" />
                OpenAI
              </Button>
              <Button 
                variant={currentProvider === 'perplexity' ? 'default' : 'outline'} 
                size="sm" 
                className="h-7 text-xs"
                onClick={() => setCurrentProvider('perplexity')}
                disabled={!localStorage.getItem('perplexity_api_key')}
              >
                <Database className="h-3 w-3 mr-1" />
                Perplexity
              </Button>
            </>
          ) : (
            <Button 
              variant="outline" 
              size="sm" 
              className="h-7 text-xs"
              onClick={() => setShowApiSetup(true)}
            >
              <Key className="h-3 w-3 mr-1" />
              Set up API keys
            </Button>
          )}
          <Button variant="outline" size="sm" className="h-7 text-xs">
            <Settings className="h-3 w-3 mr-1" />
            Settings
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.label}
                variant="outline"
                size="sm"
                onClick={() => handleSend(action.command)}
                className="h-auto p-2 flex flex-col items-center gap-1 text-xs hover:bg-accent transition-smooth"
              >
                <Icon className="h-4 w-4" />
                <span>{action.label}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : ''}`}>
            {message.type === 'agent' && (
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            )}
            
            <div className={`flex flex-col ${message.type === 'user' ? 'items-end' : 'items-start'} max-w-[80%]`}>
              <Card className={`p-3 ${
                message.type === 'user' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted'
              }`}>
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </Card>
              
              {/* Suggestions */}
              {message.suggestions && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {message.suggestions.map((suggestion, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="text-xs cursor-pointer hover:bg-accent transition-smooth"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </Badge>
                  ))}
                </div>
              )}
              
              <span className="text-xs text-muted-foreground mt-1">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>

            {message.type === 'user' && (
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarFallback className="bg-secondary text-secondary-foreground">
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-3">
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarFallback className="bg-primary text-primary-foreground">
                <Bot className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <Card className="p-3 bg-muted">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </Card>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask the AI agent anything..."
            className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-smooth"
          />
          <Button 
            onClick={() => handleSend()} 
            disabled={!input.trim()}
            size="icon"
            className="bg-primary hover:bg-primary-hover"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* API Key Setup Modal */}
      {showApiSetup && (
        <ApiKeySetup 
          onApiKeysSet={handleApiKeysSet}
          onClose={() => setShowApiSetup(false)}
        />
      )}
    </div>
  );
};