import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useWorkspace } from '../../hooks/useWorkspace';
import { useAuth } from '../../hooks/useAuth';
import WorkspaceSelector from './WorkspaceSelector';
import {
  LayoutDashboard,
  MessageSquareQuote,
  LifeBuoy,
  BarChart3,
  Sparkles,
  Lightbulb,
  Sliders,
  FileText,
  ListChecks,
  CalendarRange,
  Bot,
  FilePieChart,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { cn } from '../../utils/cn';

export function Sidebar({ collapsed, setCollapsed, isMobile = false, onCloseMobile }) {
  const { currentWorkspace } = useWorkspace();
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  const wsId = currentWorkspace?.id || 'ws_001';

  const navGroups = [
    {
      group: 'Core Product',
      items: [
        {
          name: 'Overview',
          path: `/app/${wsId}/overview`,
          icon: LayoutDashboard,
          badge: null,
        },
        {
          name: 'Feedback',
          path: `/app/${wsId}/feedback`,
          icon: MessageSquareQuote,
          badge: currentWorkspace?.feedbackCount ? `${currentWorkspace.feedbackCount}` : null,
        },
        {
          name: 'Support Tickets',
          path: `/app/${wsId}/tickets`,
          icon: LifeBuoy,
          badge: currentWorkspace?.ticketCount ? `${currentWorkspace.ticketCount}` : null,
        },
        {
          name: 'Product Analytics',
          path: `/app/${wsId}/analytics`,
          icon: BarChart3,
          badge: null,
        },
      ],
    },
    {
      group: 'AI Discovery',
      items: [
        {
          name: 'AI Insights',
          path: `/app/${wsId}/insights`,
          icon: Sparkles,
          badge: '6 pain pts',
          highlightBadge: true,
        },
        {
          name: 'Feature Requests',
          path: `/app/${wsId}/features`,
          icon: Lightbulb,
          badge: '19',
        },
        {
          name: 'Prioritization',
          path: `/app/${wsId}/prioritization`,
          icon: Sliders,
          badge: 'RICE',
        },
      ],
    },
    {
      group: 'Execution & Delivery',
      items: [
        {
          name: 'PRD Studio',
          path: `/app/${wsId}/prds`,
          icon: FileText,
          badge: 'AI Gen',
        },
        {
          name: 'User Stories',
          path: `/app/${wsId}/stories`,
          icon: ListChecks,
          badge: null,
        },
        {
          name: 'Roadmap',
          path: `/app/${wsId}/roadmap`,
          icon: CalendarRange,
          badge: 'Q4 Ready',
        },
        {
          name: 'AI Copilot',
          path: `/app/${wsId}/copilot`,
          icon: Bot,
          badge: 'FastAPI',
          aiSpecial: true,
        },
        {
          name: 'Reports',
          path: `/app/${wsId}/reports`,
          icon: FilePieChart,
          badge: null,
        },
      ],
    },
  ];

  const handleNavClick = () => {
    if (isMobile && onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <aside
      className={cn(
        'bg-surface border-r border-border-base flex flex-col transition-all duration-200 select-none z-30',
        isMobile
          ? 'w-72 h-full'
          : cn(
              'h-screen sticky top-0 shrink-0',
              collapsed ? 'w-[68px]' : 'w-64'
            )
      )}
    >
      {/* Brand Header */}
      <div className={cn(
        'h-15 px-3.5 flex items-center justify-between border-b border-border-base/70 shrink-0',
        collapsed && !isMobile && 'justify-center px-2'
      )}>
        <Link
          to="/"
          title="Return to Landing Page"
          className="flex items-center gap-2.5 min-w-0 hover:opacity-90 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white shadow-xs shrink-0">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          {(!collapsed || isMobile) && (
            <div className="flex flex-col min-w-0 truncate">
              <span className="text-xs font-bold text-text-main tracking-tight truncate">
                AI Product Manager
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] text-text-muted font-medium tracking-wide">
                  COPILOT
                </span>
                <span className="inline-block px-1 py-0.2 text-[9px] font-semibold text-brand bg-brand-subtle rounded">
                  v1.0
                </span>
              </div>
            </div>
          )}
        </Link>

        {!isMobile && (
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              'p-1.5 text-text-muted hover:text-text-main rounded-md hover:bg-surface-elevated transition-colors cursor-pointer',
              collapsed && 'mt-0'
            )}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Workspace Selector */}
      <div className="shrink-0">
        <WorkspaceSelector collapsed={collapsed && !isMobile} />
      </div>

      {/* Navigation Group list - Scrollable container */}
      <div className="flex-1 min-h-0 overflow-y-auto px-2.5 py-2.5 space-y-4 overscroll-contain">
        {navGroups.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-1">
            {(!collapsed || isMobile) ? (
              <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-text-faint">
                {group.group}
              </p>
            ) : (
              <div className="my-1.5 border-t border-border-base/50" />
            )}

            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  location.pathname === item.path ||
                  (item.path.includes('/overview') && location.pathname === `/app/${wsId}`);

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={handleNavClick}
                    title={collapsed && !isMobile ? item.name : undefined}
                    className={cn(
                      'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 group relative',
                      collapsed && !isMobile && 'justify-center px-0 py-2.5',
                      isActive
                        ? 'bg-brand text-white shadow-xs font-semibold'
                        : 'text-text-muted hover:text-text-main hover:bg-surface-elevated'
                    )}
                  >
                    <Icon
                      className={cn(
                        'w-4 h-4 shrink-0 transition-colors',
                        isActive
                          ? 'text-white'
                          : item.aiSpecial
                          ? 'text-brand'
                          : 'text-text-muted group-hover:text-text-main'
                      )}
                    />

                    {(!collapsed || isMobile) && (
                      <span className="truncate flex-1">{item.name}</span>
                    )}

                    {(!collapsed || isMobile) && item.badge && (
                      <span
                        className={cn(
                          'text-[10px] px-1.5 py-0.2 rounded font-medium shrink-0',
                          isActive
                            ? 'bg-white/20 text-white'
                            : item.highlightBadge
                            ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200 dark:border-rose-800/40'
                            : item.aiSpecial
                            ? 'bg-brand-subtle text-brand border border-brand/20'
                            : 'bg-surface-elevated text-text-muted'
                        )}
                      >
                        {item.badge}
                      </span>
                    )}

                    {collapsed && !isMobile && isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-white rounded-r-full" />
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom section - Properly anchored with shrink-0 */}
      <div className="shrink-0 p-2 border-t border-border-base/70 bg-surface space-y-1">
        <NavLink
          to={`/app/${wsId}/settings`}
          onClick={handleNavClick}
          className={cn(
            'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-text-muted hover:text-text-main hover:bg-surface-elevated transition-colors',
            collapsed && !isMobile && 'justify-center px-0'
          )}
          title={collapsed && !isMobile ? 'Workspace Settings' : undefined}
        >
          <Settings className="w-4 h-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Workspace Settings</span>}
        </NavLink>

        <NavLink
          to={`/app/${wsId}/help`}
          onClick={handleNavClick}
          className={cn(
            'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-text-muted hover:text-text-main hover:bg-surface-elevated transition-colors',
            collapsed && !isMobile && 'justify-center px-0'
          )}
          title={collapsed && !isMobile ? 'Help & Docs' : undefined}
        >
          <HelpCircle className="w-4 h-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Help & Docs</span>}
        </NavLink>

        {/* User Card */}
        <div className="pt-1 mt-1 border-t border-border-base/50">
          <div className={cn(
            'flex items-center gap-2.5 px-2 py-1.5 rounded-lg bg-surface-elevated/40',
            collapsed && !isMobile && 'justify-center px-0'
          )}>
            <div className="w-7 h-7 rounded-full bg-brand-subtle text-brand flex items-center justify-center text-xs font-bold shrink-0 border border-brand/20">
              {isAuthenticated ? (user?.name ? user.name.slice(0, 2).toUpperCase() : 'PM') : 'DM'}
            </div>
            {(!collapsed || isMobile) && (
              <div className="flex flex-col min-w-0 truncate">
                <span className="text-xs font-semibold text-text-main truncate">
                  {isAuthenticated ? (user?.name || 'Product Manager') : 'Alex Morgan (Demo)'}
                </span>
                <span className="text-[10px] text-text-muted truncate">
                  {isAuthenticated ? (user?.role || 'Principal PM') : 'Interactive Demo Session'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
