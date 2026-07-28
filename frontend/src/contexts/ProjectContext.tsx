import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useProjects } from '../hooks/useProjects';
import { Project } from '../types';

interface ProjectContextType {
  selectedProject: Project | null;
  selectedProjectId: string | null;
  selectedProjectName: string;
  setSelectedProjectName: (name: string) => void;
  projects: Project[];
  isLoading: boolean;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { projects, isLoading } = useProjects();
  const [selectedProjectNameState, setSelectedProjectNameState] = useState<string>('');

  const selectedProjectName = selectedProjectNameState || projects[0]?.name || 'Apex Tower Phase II';

  const selectedProject = projects.find(
    (p) => p.name.toLowerCase() === selectedProjectName.toLowerCase()
  ) || projects[0] || null;

  const selectedProjectId = selectedProject?.id || null;

  return (
    <ProjectContext.Provider
      value={{
        selectedProject,
        selectedProjectId,
        selectedProjectName,
        setSelectedProjectName: setSelectedProjectNameState,
        projects,
        isLoading,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjectContext = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjectContext must be used within a ProjectProvider');
  }
  return context;
};
