import {useWorkspace} from '../../hooks/useWorkspace';
import React, { useState, useEffect } from 'react';
import { Outlet, useParams } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Drawer from '../ui/Drawer';
import GlobalSearchModal from './GlobalSearchModal';

export function AppLayout() {
  const {workspaceId}=useParams();
  const {workspaces,currentWorkspace,switchWorkspace,isLoading}=useWorkspace();
  useEffect(()=>{if(workspaces.some(w=>w.id===workspaceId)&&currentWorkspace?.id!==workspaceId)switchWorkspace(workspaceId)},[workspaceId,currentWorkspace?.id,workspaces,switchWorkspace]);
  const [collapsed, setCollapsed] = useState(() => {
    return localStorage.getItem('ai_pm_sidebar_collapsed') === 'true';
  });

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dateRange, setDateRange] = useState('last_30_days');

  useEffect(() => {
    localStorage.setItem('ai_pm_sidebar_collapsed', collapsed ? 'true' : 'false');
  }, [collapsed]);

  // Global keyboard shortcut for search (Cmd+K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if(isLoading)return <p role="status" className="p-6">Loading workspace…</p>;
  if(!workspaces.some(w=>w.id===workspaceId))return <div className="p-6">Workspace not found. <a href="/app/ws_001/overview">Return to overview</a></div>;
  if(currentWorkspace?.id!==workspaceId)return <p role="status" className="p-6">Switching workspace…</p>;
  return (
    <div className="min-h-screen bg-app flex text-text-main overflow-x-hidden">
      {/* Desktop Sidebar with fixed non-shrinking flex allocation */}
      <div className="hidden md:block shrink-0">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      </div>

      {/* Mobile Drawer Sidebar */}
      <Drawer
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        side="left"
        width="max-w-[288px]"
      >
        <Sidebar
          collapsed={false}
          setCollapsed={() => {}}
          isMobile
          onCloseMobile={() => setMobileNavOpen(false)}
        />
      </Drawer>

      {/* Global Search Modal */}
      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Main Content Area: flex-1 takes exact remaining width, min-w-0 enables child shrinking */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <Header
          onOpenSearch={() => setSearchOpen(true)}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          dateRange={dateRange}
          setDateRange={setDateRange}
        />

        <main className="flex-1 p-3.5 sm:p-5 lg:p-7 max-w-7xl mx-auto w-full min-w-0">
          <Outlet key={workspaceId} context={{ dateRange, setDateRange, onOpenSearch: () => setSearchOpen(true) }} />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
