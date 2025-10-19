export interface ProjectMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  ts: string;
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  messages: ProjectMessage[];
  settings?: Record<string, any>;
  integrationConfig?: Record<string, any>;
  version: 1;
}

export interface ProjectMetadata {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
}
