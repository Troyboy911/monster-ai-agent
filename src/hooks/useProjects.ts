import { useState, useEffect, useCallback, useRef } from 'react';
import { Project, ProjectMetadata } from '@/types/project';
import { ProjectStorage } from '@/services/projectStorage';
import { toast } from '@/hooks/use-toast';

export function useProjects() {
  const [projects, setProjects] = useState<ProjectMetadata[]>([]);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const autosaveTimerRef = useRef<NodeJS.Timeout>();

  const loadProjects = useCallback(() => {
    const metadata = ProjectStorage.getMetadata();
    setProjects(metadata);
    
    const currentId = ProjectStorage.getCurrentProjectId();
    if (currentId) {
      const project = ProjectStorage.get(currentId);
      setCurrentProject(project);
    }
    
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const scheduleAutosave = useCallback((project: Project) => {
    if (autosaveTimerRef.current) {
      clearTimeout(autosaveTimerRef.current);
    }
    
    autosaveTimerRef.current = setTimeout(() => {
      ProjectStorage.save(project);
      toast({
        title: 'Project saved',
        description: 'Your changes have been saved automatically.',
        duration: 2000,
      });
    }, 5000);
  }, []);

  const createProject = useCallback((name: string) => {
    const project = ProjectStorage.create(name);
    ProjectStorage.setCurrentProjectId(project.id);
    setCurrentProject(project);
    loadProjects();
    
    toast({
      title: 'Project created',
      description: `"${name}" has been created.`,
    });
    
    return project;
  }, [loadProjects]);

  const openProject = useCallback((id: string) => {
    const project = ProjectStorage.get(id);
    if (project) {
      ProjectStorage.setCurrentProjectId(id);
      setCurrentProject(project);
      
      toast({
        title: 'Project opened',
        description: `"${project.name}" is now active.`,
      });
    }
  }, []);

  const updateProject = useCallback((project: Project) => {
    ProjectStorage.save(project);
    setCurrentProject(project);
    loadProjects();
    scheduleAutosave(project);
  }, [loadProjects, scheduleAutosave]);

  const saveProject = useCallback(() => {
    if (currentProject) {
      ProjectStorage.save(currentProject);
      loadProjects();
      
      toast({
        title: 'Project saved',
        description: 'Your project has been saved.',
      });
    }
  }, [currentProject, loadProjects]);

  const renameProject = useCallback((id: string, newName: string) => {
    const project = ProjectStorage.get(id);
    if (project) {
      project.name = newName;
      ProjectStorage.save(project);
      
      if (currentProject?.id === id) {
        setCurrentProject(project);
      }
      
      loadProjects();
      
      toast({
        title: 'Project renamed',
        description: `Project renamed to "${newName}".`,
      });
    }
  }, [currentProject, loadProjects]);

  const duplicateProject = useCallback((id: string) => {
    const duplicate = ProjectStorage.duplicate(id);
    if (duplicate) {
      loadProjects();
      
      toast({
        title: 'Project duplicated',
        description: `"${duplicate.name}" has been created.`,
      });
      
      return duplicate;
    }
  }, [loadProjects]);

  const deleteProject = useCallback((id: string) => {
    const project = ProjectStorage.get(id);
    if (!project) return;
    
    ProjectStorage.delete(id);
    
    if (currentProject?.id === id) {
      setCurrentProject(null);
    }
    
    loadProjects();
    
    toast({
      title: 'Project deleted',
      description: `"${project.name}" has been deleted.`,
    });
  }, [currentProject, loadProjects]);

  const exportProject = useCallback((id: string) => {
    const json = ProjectStorage.exportProject(id);
    if (!json) return;
    
    const project = ProjectStorage.get(id);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project?.name || 'project'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: 'Project exported',
      description: 'Project has been downloaded as JSON.',
    });
  }, []);

  const importProject = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      const project = ProjectStorage.importProject(content);
      
      if (project) {
        loadProjects();
        toast({
          title: 'Project imported',
          description: `"${project.name}" has been imported.`,
        });
      } else {
        toast({
          title: 'Import failed',
          description: 'Invalid project file format.',
          variant: 'destructive',
        });
      }
    };
    reader.readAsText(file);
  }, [loadProjects]);

  useEffect(() => {
    const handleBlur = () => {
      if (currentProject) {
        ProjectStorage.save(currentProject);
      }
    };
    
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('blur', handleBlur);
      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current);
      }
    };
  }, [currentProject]);

  return {
    projects,
    currentProject,
    isLoading,
    createProject,
    openProject,
    updateProject,
    saveProject,
    renameProject,
    duplicateProject,
    deleteProject,
    exportProject,
    importProject,
  };
}
