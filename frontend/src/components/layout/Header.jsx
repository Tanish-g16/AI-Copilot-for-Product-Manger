import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { useWorkspace } from '../../hooks/useWorkspace';
import { useAuth } from '../../hooks/useAuth';
import { Dropdown, DropdownItem, DropdownDivider } from '../ui/Dropdown';
import { Badge } from '../ui/Badge';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  ChevronRight,
  Calendar,
  Check,
  User,
  Settings,
  LogOut,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { mockNotifications } from '../../mocks/data/mockData';
import { toast } from 'sonner';

export function Header({ onOpenSearch, onOpenMobileNav, dateRange, setDateRange }) {
  const { theme, toggleTheme } = useTheme();
  const { currentWorkspace } = useWorkspace();
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const dateOptions = [
    { label: 'Last 7 Days', value: 'last_7_days' },
    { label: 'Last 30 Days (Default)', value: 'last_30_days' },
    { label: 'Last 90 Days', value: 'last_90_days' },
    { label: 'Year to Date', value: 'year_to_date' },
  ];

  const currentDateLabel =
    dateOptions.find((d) => d.value === dateRange)?.label || 'Last 30 Days';

  // Get current breadcrumb from path
  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentSection = pathParts[2] || 'overview';
  const formatSectionName = (sec) => {
    switch (sec) {
      case 'overview':
        return 'Product Overview';
      case 'feedback':
        return 'Customer Feedback';
      case 'tickets':
        return 'Support Tickets';
      case 'analytics':
        return 'Product Analytics';
      case 'insights':
        return 'AI Customer Insights';
      case 'features':
        return 'Feature Opportunities';
      case 'prioritization':
        return 'Feature Prioritization (RICE)';
      case 'prds':
        return 'PRD Studio';
      case 'stories':
        return 'User Stories & Criteria';
      case 'roadmap':
        return 'Product Roadmap';
      case 'copilot':
        return 'AI Product Copilot';
      case 'reports':
        return 'Reports & Intelligence';
      case 'settings':
        return 'Workspace Settings';
      case 'help':
        return 'Documentation & Help';
      default:
        return sec.charAt(0).toUpperCase() + sec.slice(1);
    }
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    toast.success('Marked all notifications as read');
  };

  return (
    <header className="h-15 px-3.5 sm:px-6 bg-surface border-b border-border-base sticky top-0 z-20 flex items-center justify-between gap-2.5 sm:gap-4 w-full min-w-0">
      {/* Left: Mobile hamburger & Breadcrumbs */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileNav}
          className="md:hidden p-1.5 rounded-lg text-text-muted hover:text-text-main hover:bg-surface-elevated transition-colors cursor-pointer shrink-0"
          aria-label="Open mobile navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav aria-label="Breadcrumbs" className="flex items-center gap-1.5 text-xs text-text-muted min-w-0">
          <span className="font-medium text-text-muted hidden sm:inline">Workspace</span>
          <ChevronRight className="w-3.5 h-3.5 text-text-faint hidden sm:inline shrink-0" />
          <span className="font-medium text-text-muted truncate max-w-[80px] xs:max-w-[120px] sm:max-w-none">
            {currentWorkspace?.name || 'Workspace'}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-text-faint shrink-0" />
          <span className="font-semibold text-text-main truncate max-w-[130px] sm:max-w-none">
            {formatSectionName(currentSection)}
          </span>
        </nav>
      </div>

      {/* Right: Actions, Global Search, Date Picker, Theme Toggle, Profile */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Global Search trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 text-xs text-text-muted bg-surface-elevated/70 hover:bg-surface-elevated hover:text-text-main rounded-lg border border-border-base/80 transition-all cursor-pointer"
          title="Search anything (⌘K or Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Search feedback, PRDs, features...</span>
          <span className="lg:hidden hidden sm:inline">Search</span>
          <kbd className="hidden sm:inline-flex px-1.5 py-0.2 text-[10px] font-mono text-text-faint bg-surface border border-border-base rounded">
            ⌘K
          </kbd>
        </button>

        {/* Date Range Selector */}
        <Dropdown
          align="right"
          contentClassName="w-56"
          trigger={({ isOpen }) => (
            <button
              type="button"
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-text-main bg-surface rounded-lg border border-border-base hover:bg-surface-elevated transition-colors cursor-pointer ${
                isOpen ? 'border-brand ring-2 ring-brand/20' : ''
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-text-muted" />
              <span>{currentDateLabel}</span>
            </button>
          )}
        >
          <div className="px-3 py-1.5 border-b border-border-base/70">
            <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">
              Time Horizon
            </span>
          </div>
          {dateOptions.map((opt) => (
            <DropdownItem
              key={opt.value}
              onClick={() => {
                setDateRange(opt.value);
                toast.info(`Applied filter: ${opt.label}`);
              }}
              className={dateRange === opt.value ? 'bg-brand-subtle text-brand font-medium' : ''}
            >
              <div className="flex items-center justify-between w-full">
                <span>{opt.label}</span>
                {dateRange === opt.value && <Check className="w-3.5 h-3.5 text-brand" />}
              </div>
            </DropdownItem>
          ))}
        </Dropdown>

        {/* Notifications Dropdown */}
        <Dropdown
          align="right"
          contentClassName="w-80"
          trigger={({ isOpen }) => (
            <button
              type="button"
              className={`relative p-2 text-text-muted hover:text-text-main rounded-lg hover:bg-surface-elevated transition-colors cursor-pointer ${
                isOpen ? 'bg-surface-elevated text-text-main' : ''
              }`}
              title="Notifications"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand" />
              )}
            </button>
          )}
        >
          <div className="px-4 py-2.5 border-b border-border-base/70 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-text-main">Notifications</span>
              {unreadCount > 0 && (
                <Badge variant="primary" size="xs">
                  {unreadCount} new
                </Badge>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className="text-[11px] text-brand hover:underline cursor-pointer"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-border-base/50">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`p-3 text-xs transition-colors hover:bg-surface-elevated cursor-pointer ${
                  notif.unread ? 'bg-brand-subtle/30 font-medium' : ''
                }`}
                onClick={() => {
                  setNotifications((prev) =>
                    prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n))
                  );
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold text-text-main">{notif.title}</span>
                  <span className="text-[10px] text-text-faint shrink-0">{notif.time}</span>
                </div>
                <p className="text-[11px] text-text-muted mt-0.5 leading-relaxed">{notif.message}</p>
              </div>
            ))}
          </div>
        </Dropdown>

        {/* Theme Toggle Button */}
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2 text-text-muted hover:text-text-main rounded-lg hover:bg-surface-elevated transition-colors cursor-pointer"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400 transition-transform duration-200 hover:rotate-45" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600 transition-transform duration-200 hover:-rotate-12" />
          )}
        </button>

        {/* Demo Mode Indicator (when unauthenticated) */}
        {!isAuthenticated && (
          <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-semibold bg-brand-subtle text-brand border border-brand/20">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            <span>Live Demo Mode</span>
          </span>
        )}

        {/* User Profile Menu */}
        <Dropdown
          align="right"
          contentClassName="w-56"
          trigger={() => (
            <button
              type="button"
              className="flex items-center gap-2 p-1 pl-1.5 rounded-lg hover:bg-surface-elevated transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center text-xs font-bold shadow-xs">
                {isAuthenticated ? (user?.name ? user.name.slice(0, 2).toUpperCase() : 'PM') : 'DM'}
              </div>
            </button>
          )}
        >
          <div className="px-3 py-2.5 border-b border-border-base/70">
            <p className="text-xs font-semibold text-text-main">
              {isAuthenticated ? (user?.name || 'Product Manager') : 'Demo Session'}
            </p>
            <p className="text-[11px] text-text-muted truncate">
              {isAuthenticated ? (user?.email || 'authenticated@workspace') : 'alex.morgan@nexuscloud.io (Seed)'}
            </p>
            <Badge variant={isAuthenticated ? 'success' : 'neutral'} size="xs" hasDot className="mt-1.5">
              {isAuthenticated ? 'Authenticated Account' : 'Demo Mode (Mock)'}
            </Badge>
          </div>

          <DropdownItem
            icon={<User className="w-3.5 h-3.5" />}
            onClick={() => navigate(`/app/${currentWorkspace?.id || 'ws_001'}/profile`)}
          >
            My Profile
          </DropdownItem>

          <DropdownItem
            icon={<Settings className="w-3.5 h-3.5" />}
            onClick={() => navigate(`/app/${currentWorkspace?.id || 'ws_001'}/settings`)}
          >
            Workspace Settings
          </DropdownItem>

          <DropdownItem
            icon={<Sparkles className="w-3.5 h-3.5 text-brand" />}
            onClick={() => navigate(`/app/${currentWorkspace?.id || 'ws_001'}/copilot`)}
          >
            Ask AI Copilot
          </DropdownItem>

          <DropdownItem
            icon={<ExternalLink className="w-3.5 h-3.5 text-text-muted" />}
            onClick={() => navigate('/')}
          >
            Landing Page
          </DropdownItem>

          <DropdownDivider />

          <DropdownItem
            destructive
            icon={<LogOut className="w-3.5 h-3.5" />}
            onClick={() => {
              logout();
              toast.info(isAuthenticated ? 'Signed out successfully.' : 'Exited Demo Mode.');
              navigate(isAuthenticated ? '/login' : '/');
            }}
          >
            {isAuthenticated ? 'Sign out' : 'Exit Demo / Sign In'}
          </DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}

export default Header;
