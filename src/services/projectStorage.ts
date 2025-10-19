import { Project, ProjectMetadata } from '@/types/project';

const STORAGE_KEY = 'projects:v1';
const CURRENT_PROJECT_KEY = 'current_project_id';

export class ProjectStorage {
  static getAll(): Project[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to load projects:', error);
      return [];
    }
  }

  static getMetadata(): ProjectMetadata[] {
    const projects = this.getAll();
    return projects.map(p => ({
      id: p.id,
      name: p.name,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      messageCount: p.messages.length,
    }));
  }

  static get(id: string): Project | null {
    const projects = this.getAll();
    return projects.find(p => p.id === id) || null;
  }

  static save(project: Project): void {
    const projects = this.getAll();
    const index = projects.findIndex(p => p.id === project.id);
    
    project.updatedAt = new Date().toISOString();
    
    if (index >= 0) {
      projects[index] = project;
    } else {
      projects.push(project);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }

  static delete(id: string): void {
    const projects = this.getAll();
    const filtered = projects.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    
    // Clear current project if it was deleted
    if (this.getCurrentProjectId() === id) {
      this.setCurrentProjectId(null);
    }
  }

  static create(name: string): Project {
    const project: Project = {
      id: crypto.randomUUID(),
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [],
      version: 1,
    };
    
    this.save(project);
    return project;
  }

  static duplicate(id: string): Project | null {
    const original = this.get(id);
    if (!original) return null;
    
    const duplicate: Project = {
      ...original,
      id: crypto.randomUUID(),
      name: `${original.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    this.save(duplicate);
    return duplicate;
  }

  static exportProject(id: string): string | null {
    const project = this.get(id);
    if (!project) return null;
    return JSON.stringify(project, null, 2);
  }

  static exportAll(): string {
    const projects = this.getAll();
    return JSON.stringify(projects, null, 2);
  }

  static importProject(jsonString: string): Project | null {
    try {
      const data = JSON.parse(jsonString);
      
      // Validate it's a project
      if (!data.version || !data.id || !data.messages) {
        throw new Error('Invalid project format');
      }
      
      // Generate new ID to avoid conflicts
      const project: Project = {
        ...data,
        id: crypto.randomUUID(),
        updatedAt: new Date().toISOString(),
      };
      
      this.save(project);
      return project;
    } catch (error) {
      console.error('Failed to import project:', error);
      return null;
    }
  }

  static getCurrentProjectId(): string | null {
    return localStorage.getItem(CURRENT_PROJECT_KEY);
  }

  static setCurrentProjectId(id: string | null): void {
    if (id) {
      localStorage.setItem(CURRENT_PROJECT_KEY, id);
    } else {
      localStorage.removeItem(CURRENT_PROJECT_KEY);
    }
  }
}
