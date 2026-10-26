import React from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import { useWorkspace } from '../../hooks/useWorkspace';
import { Dropdown, DropdownItem, DropdownDivider } from '../ui/Dropdown';
import { Badge } from '../ui/Badge';
import { ChevronDown, Check, Plus, Settings, Layers } from 'lucide-react';
import { toast } from 'sonner';

export function WorkspaceSelector({ collapsed = false }) {
  const navigate=useNavigate(); const location=useLocation();
  const { workspaces, currentWorkspace, switchWorkspace } = useWorkspace();

  if (!currentWorkspace) return null;

  return (
    <div className={collapsed ? "px-2 py-2" : "px-3 py-2"}>
      <Dropdown
        className="w-full"
        contentClassName="w-64"
        align="left"
        trigger={({ isOpen }) => (
          <div
            className={`w-full flex items-center rounded-xl transition-all duration-150 border border-border-base/70 bg-surface-elevated/60 hover:bg-surface-elevated hover:border-border-base ${
              collapsed ? 'justify-center p-1.5' : 'justify-between p-2'
            } ${
              isOpen ? 'ring-2 ring-brand/20 border-brand/50' : ''
            }`}
          >
            <div className={`flex items-center min-w-0 ${collapsed ? 'justify-center' : 'gap-2.5'}`}>
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-xs shrink-0"
                style={{ backgroundColor: currentWorkspace.iconColor || '#4254D8' }}
              >
                {currentWorkspace.name.charAt(0)}
              </div>
              {!collapsed && (
                <div className="flex flex-col text-left min-w-0 truncate">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-text-main truncate">
                      {currentWorkspace.name}
                    </span>
                    <Badge variant="primary" size="xs">
                      {currentWorkspace.plan}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-text-muted truncate">
                    {currentWorkspace.role} · {currentWorkspace.feedbackCount} items
                  </span>
                </div>
              )}
            </div>
            {!collapsed && (
              <ChevronDown
                className={`w-4 h-4 text-text-muted transition-transform duration-150 shrink-0 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            )}
          </div>
        )}
      >
        <div className="px-3 py-2 border-b border-border-base/60">
          <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider">
            Workspaces ({workspaces.length})
          </p>
        </div>

        <div className="py-1 max-h-60 overflow-y-auto">
          {workspaces.map((ws) => {
            const isSelected = ws.id === currentWorkspace.id;
            return (
              <DropdownItem
                key={ws.id}
                onClick={() => {
                  switchWorkspace(ws.id);
                  navigate(`/app/${ws.id}/${location.pathname.split('/')[3] || 'overview'}`);
                  toast.success(`Switched to ${ws.name}`);
                }}
                className={isSelected ? 'bg-brand-subtle/50 font-medium' : ''}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] text-white font-bold"
                      style={{ backgroundColor: ws.iconColor }}
                    >
                      {ws.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-text-main">{ws.name}</span>
                      <span className="text-[10px] text-text-muted">{ws.role}</span>
                    </div>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand" />}
                </div>
              </DropdownItem>
            );
          })}
        </div>

        <DropdownDivider />

        <DropdownItem
          icon={<Plus className="w-3.5 h-3.5" />}
          onClick={() => toast.info('Create Workspace flow opens in Workspace Management')}
        >
          Create Workspace
        </DropdownItem>

        <DropdownItem
          icon={<Settings className="w-3.5 h-3.5" />}
          onClick={() => toast.info('Navigating to Workspace Settings')}
        >
          Workspace Settings
        </DropdownItem>
      </Dropdown>
    </div>
  );
}

export default WorkspaceSelector;
