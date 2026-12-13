import { useState } from 'react';
import type { ReactNode } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Briefcase, ChevronDown, ChevronRight, Compass, FileText, Home, LogOut, Menu, Search, Settings, UserRound, X, Zap } from 'lucide-react';
import { screens, sectionOrder } from '../../data/screens';
import { useApp } from '../../context/AppContext';

const mainNav = [
  { label: 'Beranda', to: '/dashboard', icon: Home },
  { label: 'Eksplorasi', to: '/categories', icon: Compass },
  { label: 'Simulasi', to: '/simulations', icon: Zap },
  { label: 'Progress', to: '/internship/progress', icon: FileText },
  { label: 'Profil', to: '/profile', icon: UserRound },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [journeyOpen, setJourneyOpen] = useState(true);
  const { state, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/welcome');
  };

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand-row"><div className="brand-mark"><Search size={18} strokeWidth={2.7} /><Briefcase size={12} className="brand-mini" /></div><div className="brand-name">Skill<span>Quest</span><small>CAREER JOURNEY</small></div><button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Tutup menu"><X size={18} /></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="main-nav">{mainNav.map(({ label, to, icon: Icon }) => <NavLink key={label} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={18} /><span>{label}</span></NavLink>)}</nav>
      <button className="journey-toggle" onClick={() => setJourneyOpen((v) => !v)}><span>PERJALANAN KARIER</span>{journeyOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}</button>
      {journeyOpen && <div className="journey-list">{sectionOrder.filter((s) => !['Akses Awal', 'Akun'].includes(s)).map((section) => <div className="journey-group" key={section}><div className="journey-group-label">{section}</div>{screens.filter((screen) => screen.section === section).map((screen) => <NavLink key={screen.id} to={screen.path} onClick={() => setMobileOpen(false)} className={({ isActive }) => `journey-link ${isActive ? 'active' : ''}`}><span className="journey-number">{String(screen.id).padStart(2, '0')}</span><span>{screen.title}</span></NavLink>)}</div>)}</div>}
      <div className="sidebar-bottom"><div className="sidebar-help"><div className="help-bubble"><Zap size={17} /></div><div><strong>Terus berkembang!</strong><p>Setiap langkah membawamu lebih dekat ke karier impian.</p></div></div><button className="nav-link logout-link" onClick={handleLogout}><LogOut size={18} /><span>Keluar akun</span></button></div>
    </aside>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Tutup navigasi" />}
    <div className="main-column">
      <header className="topbar"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Buka menu"><Menu size={20} /></button><div className="topbar-breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{screens.find((s) => s.path === location.pathname)?.title ?? (location.pathname === '/dashboard' ? 'Beranda' : 'SkillQuest')}</strong></div><div className="topbar-actions"><div className="topbar-search"><Search size={15} /><input placeholder="Cari peluang, perusahaan..." onKeyDown={(e) => { if (e.key === 'Enter') navigate('/categories'); }} /></div><button className="icon-button notification-button" aria-label="Lihat notifikasi simulasi" onClick={() => navigate('/simulations/status')}><Bell size={18} /><i /></button><button className="user-chip" onClick={() => navigate('/profile')}><div className="avatar avatar-small">{(state.user.fullName || 'R').slice(0, 1).toUpperCase()}</div><span>{state.user.fullName.split(' ')[0] || 'Pengguna'}</span><ChevronDown size={14} /></button></div></header>
      <main className="main-content">{children}</main>
      <footer className="footer"><span>© 2026 SkillQuest</span><span>Build your future, one quest at a time.</span></footer>
    </div>
    <nav className="mobile-bottom-nav">{mainNav.map(({ label, to, icon: Icon }) => <NavLink key={label} to={to} className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}><Icon size={19} /><span>{label}</span></NavLink>)}</nav>
  </div>;
}
