import React from 'react';
import { Share2, ShieldCheck } from 'lucide-react';
import type { AuthSession } from '../../types';
import { useI18n } from '../../i18n/context';
import { WORKSPACE_NAV, type TabType } from './workspaceNav';
import { WorkspaceNavButton } from './WorkspaceNavButton';

interface StudioSidebarProps {
  session: AuthSession;
  isAdmin?: boolean;
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  onOpenShare: () => void;
}

export const StudioSidebar: React.FC<StudioSidebarProps> = ({ session, isAdmin = false, currentTab, onTabChange, onOpenShare }) => {
  const { tx } = useI18n();
  const displayName = session.display_name?.trim() || session.handle?.trim() || tx('Halaman baru', 'New page');
  return (
    <aside className="workspace-sidebar panel3-sidebar sidebar4" aria-label={tx('Navigasi studio', 'Studio navigation')}>
      <div className="studio-sidebar-intro">
        <span>{tx('RUANG KERJAMU', 'YOUR WORKSPACE')}</span>
        <p>{tx('Satu tempat untuk semua yang kamu bagikan.', 'One place for everything you share.')}</p>
      </div>
      <nav className="workspace-nav sidebar4-nav" aria-label={tx('Menu utama', 'Main menu')}>
        <div className="sidebar4-nav-links">
          {WORKSPACE_NAV.map((item) => <WorkspaceNavButton key={item.id} item={item} currentTab={currentTab} onTabChange={onTabChange} placement="sidebar" />)}
        </div>
      </nav>
      {isAdmin && <button type="button" data-nav-id="admin" className="workspace-nav-item panel3-nav-item" aria-current={currentTab === 'admin' ? 'page' : undefined} onClick={() => onTabChange('admin')}>
        <ShieldCheck size={19} aria-hidden="true" /><span>{tx('Admin', 'Admin')}</span>
      </button>}
      <div className="studio-sidebar-footer">
        <button type="button" className="btn btn-g btn-w" onClick={onOpenShare}><Share2 size={17} aria-hidden="true" />{tx('Bagikan halaman', 'Share page')}</button>
        <div className="studio-account-summary">
          <span className="studio-account-initial" aria-hidden="true">{displayName.charAt(0).toUpperCase()}</span>
          <div><strong title={displayName}>{displayName}</strong><small>{session.is_guest ? tx('Akun tamu', 'Guest account') : tx('Akun tersimpan', 'Saved account')}</small></div>
        </div>
      </div>
    </aside>
  );
};
