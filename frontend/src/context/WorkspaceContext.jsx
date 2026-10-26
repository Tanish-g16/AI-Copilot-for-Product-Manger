import React, { createContext, useContext, useState, useEffect } from 'react';
import { dashboardService } from '../services/dashboardService';

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [workspaces, setWorkspaces] = useState([]);
  const [currentWorkspace, setCurrentWorkspace] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function loadWorkspaces() {
      try {
        const list = await dashboardService.getWorkspaces();
        if (mounted) {
          setWorkspaces(list);
          const savedId = localStorage.getItem('ai_pm_active_workspace_id');
          const found = list.find((w) => w.id === savedId) || list[0];
          setCurrentWorkspace(found || null);
        }
      } catch (err) {
        console.error('Failed to load workspaces:', err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    loadWorkspaces();

    const handleStorageUpdate = async () => {
      try {
        const list = await dashboardService.getWorkspaces();
        if (mounted) {
          setWorkspaces(list);
          setCurrentWorkspace((prev) => {
            if (!prev) return list[0] || null;
            return list.find((w) => w.id === prev.id) || prev;
          });
        }
      } catch (e) {
        console.error('Failed to refresh workspace counts:', e);
      }
    };

    window.addEventListener('ai_pm_storage_updated', handleStorageUpdate);

    return () => {
      mounted = false;
      window.removeEventListener('ai_pm_storage_updated', handleStorageUpdate);
    };
  }, []);

  const switchWorkspace = (workspaceId) => {
    const target = workspaces.find((w) => w.id === workspaceId);
    if (target) {
      setCurrentWorkspace(target);
      localStorage.setItem('ai_pm_active_workspace_id', target.id);
    }
  };

  return (
    <WorkspaceContext.Provider
      value={{
        workspaces,
        currentWorkspace,
        switchWorkspace,
        isLoading,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}
