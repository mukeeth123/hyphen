import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Code2,
  Shield,
  AlertTriangle,
  FileText,
  Clock,
  TrendingUp,
  Building2,
  Users,
  Activity,
  Calendar,
  BarChart,
  Heart,
  Eye,
  PieChart,
  UserCheck,
  FileBarChart,
  Settings,
  Search,
  Bell,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Menu,
  X,
  AlertCircle,
  CheckCircle,
  Info,
  Zap,
  ChevronDown,
  Grid,
  Sun,
  Moon,
} from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import AIDrawer from '../ai/AIDrawer';
import { formatDistanceToNow } from 'date-fns';
import type { Notification } from '../../store/uiStore';

// ─── Watermark ───────────────────────────────────────────────────────────────
const Watermark: React.FC = () => (
  <div
    className="watermark flex items-center gap-2 px-3 py-1.5 rounded-lg border shadow-lg transition-colors duration-200"
    style={{
      background: 'var(--surface-card)',
      borderColor: 'var(--surface-border)',
    }}
  >
    <div className="bg-white px-1.5 py-0.5 rounded flex items-center justify-center shadow-sm">
      <img src="/Hyphene.jpeg" alt="HYPHENE" style={{ height: '13px', opacity: 0.9, objectFit: 'contain' }} />
    </div>
    <span style={{ fontSize: '9px', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.05em' }}>Powered by HYPHENE</span>
  </div>
);

// ─── Nav Types ────────────────────────────────────────────────────────────────
interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

interface NavSection {
  title: string;
  module?: 'claimpilot' | 'nurseops' | 'platform';
  logo?: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: '',
    items: [
      { label: 'Executive Command', href: '/executive', icon: LayoutDashboard },
    ],
  },
  {
    title: 'CLAIMPILOT',
    module: 'claimpilot',
    logo: '/Claimpilot.png',
    items: [
      { label: 'Overview', href: '/claimpilot', icon: BarChart3 },
      { label: 'Coding Assistant', href: '/claimpilot/coding', icon: Code2 },
      { label: 'Claim Scrubbing', href: '/claimpilot/scrubbing', icon: Shield },
      { label: 'Denial Prediction', href: '/claimpilot/denial-prediction', icon: AlertTriangle },
      { label: 'Appeals', href: '/claimpilot/appeals', icon: FileText },
      { label: 'AR Follow-Up', href: '/claimpilot/ar-followup', icon: Clock },
      { label: 'Revenue Analytics', href: '/claimpilot/revenue-analytics', icon: TrendingUp },
      { label: 'Payer Intelligence', href: '/claimpilot/payer-intelligence', icon: Building2 },
      { label: 'Patient Journey', href: '/claimpilot/patient-journey', icon: Users },
    ],
  },
  {
    title: 'NURSEOPS',
    module: 'nurseops',
    logo: '/NursePilot.png',
    items: [
      { label: 'Overview', href: '/nurseops', icon: Activity },
      { label: 'AI Scheduling', href: '/nurseops/scheduling', icon: Calendar },
      { label: 'Demand Forecasting', href: '/nurseops/forecasting', icon: BarChart },
      { label: 'Burnout Intelligence', href: '/nurseops/burnout', icon: Heart },
      { label: 'Coverage Monitoring', href: '/nurseops/coverage', icon: Eye },
      { label: 'Workforce Analytics', href: '/nurseops/analytics', icon: PieChart },
      { label: 'Staff Retention', href: '/nurseops/retention', icon: UserCheck },
    ],
  },
  {
    title: 'PLATFORM',
    module: 'platform',
    items: [
      { label: 'Analytics Hub', href: '/analytics', icon: TrendingUp },
      { label: 'Reports Center', href: '/reports', icon: FileBarChart },
      { label: 'Settings', href: '/settings/organization', icon: Settings },
    ],
  },
];

// ─── Sidebar ─────────────────────────────────────────────────────────────────
interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, mobileOpen, onMobileClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(href + '/');
  };

  const getActiveModule = (): 'claimpilot' | 'nurseops' | null => {
    if (location.pathname.startsWith('/claimpilot')) return 'claimpilot';
    if (location.pathname.startsWith('/nurseops')) return 'nurseops';
    return null;
  };

  const activeModule = getActiveModule();
  const isClaimPilot = activeModule === 'claimpilot';
  const isNurseOps = activeModule === 'nurseops';

  const logoSrc = isClaimPilot 
    ? '/Claimpilot.png' 
    : isNurseOps 
    ? '/NursePilot.png' 
    : '/Hyphene.jpeg';
    
  const logoAlt = isClaimPilot 
    ? 'ClaimPilot' 
    : isNurseOps 
    ? 'NurseOps' 
    : 'HYPHENE';

  const filteredSections = NAV_SECTIONS.filter(section => {
    if (isClaimPilot) {
      return section.module === 'claimpilot' || section.module === 'platform' || section.title === '';
    }
    if (isNurseOps) {
      return section.module === 'nurseops' || section.module === 'platform' || section.title === '';
    }
    // Executive Command or other settings/standalone pages
    return section.module === 'platform' || section.title === '';
  });

  const getItemActiveClass = (href: string, module?: string) => {
    if (!isActive(href)) return '';
    if (module === 'nurseops') return 'active-nurseops';
    return 'active';
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}
        style={{ width: collapsed ? '64px' : '240px' }}
      >
        {/* Logo */}
        <div
          className="flex items-center justify-between px-3 py-4 border-b flex-shrink-0"
          style={{ borderColor: 'var(--surface-border)', minHeight: '64px' }}
        >
          {!collapsed && (
            <div className="flex items-center gap-2 overflow-hidden pl-1">
              <div className="bg-white px-2 py-1 rounded-lg flex items-center justify-center shadow-md">
                <img
                  src={logoSrc}
                  alt={logoAlt}
                  style={{ height: '28px', objectFit: 'contain' }}
                />
              </div>
              <div className="border-l border-white/15 pl-2 ml-1">
                <p style={{ fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '0.1em', fontWeight: 600 }}>
                  {isClaimPilot ? 'CLAIMPILOT' : isNurseOps ? 'NURSEOPS' : 'HEALTHOS'}
                </p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="mx-auto bg-white p-1 rounded-lg flex items-center justify-center shadow-md">
              <img
                src={logoSrc}
                alt={logoAlt}
                style={{ height: '28px', width: '28px', objectFit: 'contain' }}
              />
            </div>
          )}
          {!collapsed && (
            <button
              onClick={onToggle}
              className="w-6 h-6 rounded-md flex items-center justify-center transition-colors hover:bg-white/10 flex-shrink-0"
              style={{ color: 'var(--text-muted)' }}
            >
              <ChevronLeft size={14} />
            </button>
          )}
        </div>

        {/* Nav */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden py-2">
          {filteredSections.map((section, si) => (
            <div key={si} className="mb-1">
              {/* Section header */}
              {section.title && (
                <div
                  className={`px-4 mb-1 mt-3 ${collapsed ? 'flex justify-center' : 'flex items-center gap-2'}`}
                >
                  {!collapsed && section.logo ? (
                    <div className="bg-white px-2 py-0.5 rounded flex items-center justify-center shadow-sm">
                      <img
                        src={section.logo}
                        alt={section.title}
                        style={{ height: '16px', objectFit: 'contain' }}
                      />
                    </div>
                  ) : !collapsed ? (
                    <span
                      className="text-[10px] font-bold tracking-widest"
                      style={{
                        color:
                          section.module === 'claimpilot'
                            ? 'var(--claimpilot)'
                            : section.module === 'nurseops'
                            ? 'var(--nurseops)'
                            : 'var(--text-muted)',
                        letterSpacing: '0.12em',
                      }}
                    >
                      {section.title}
                    </span>
                  ) : (
                    <div
                      className="w-5 h-0.5 rounded-full"
                      style={{
                        background:
                          section.module === 'claimpilot'
                            ? 'var(--claimpilot)'
                            : section.module === 'nurseops'
                            ? 'var(--nurseops)'
                            : 'var(--surface-border)',
                      }}
                    />
                  )}
                </div>
              )}

              {/* Items */}
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                const activeClass = getItemActiveClass(item.href, section.module);

                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    end={item.href === '/'}
                    className={`sidebar-item ${activeClass}`}
                    title={collapsed ? item.label : undefined}
                    onClick={onMobileClose}
                    style={
                      collapsed
                        ? { justifyContent: 'center', padding: '10px 0', margin: '1px 6px' }
                        : {}
                    }
                  >
                    <Icon
                      size={16}
                      style={{
                        color: active
                          ? section.module === 'nurseops'
                            ? '#A78BFA'
                            : 'var(--hyphene-blue)'
                          : 'var(--text-muted)',
                        flexShrink: 0,
                      }}
                    />
                    {!collapsed && (
                      <span className="truncate flex-1">{item.label}</span>
                    )}
                    {!collapsed && item.badge && (
                      <span className="badge badge-danger text-[9px] px-1.5 py-0">{item.badge}</span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </div>

        {/* Collapse toggle & Switch button (collapsed mode) */}
        {collapsed && (
          <div className="p-2 border-t flex flex-col gap-2 items-center" style={{ borderColor: 'var(--surface-border)' }}>
            <button
              onClick={() => navigate('/')}
              title="Switch Platform"
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
              style={{ color: 'var(--text-muted)' }}
            >
              <Grid size={15} />
            </button>
            <button
              onClick={onToggle}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
              style={{ color: 'var(--text-muted)' }}
            >
              <ChevronRight size={15} />
            </button>
          </div>
        )}

        {/* Active module indicator & Switch button (expanded mode) */}
        {!collapsed && (
          <div
            className="px-4 py-3 border-t space-y-2"
            style={{ borderColor: 'var(--surface-border)' }}
          >
            {activeModule && (
              <div
                className="flex items-center gap-2 rounded-lg px-3 py-2"
                style={{
                  background:
                    activeModule === 'claimpilot'
                      ? 'rgba(59,158,212,0.08)'
                      : 'rgba(124,58,237,0.08)',
                  border: `1px solid ${activeModule === 'claimpilot' ? 'rgba(59,158,212,0.2)' : 'rgba(124,58,237,0.2)'}`,
                }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: activeModule === 'claimpilot' ? 'var(--claimpilot)' : 'var(--nurseops)',
                  }}
                />
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  {activeModule === 'claimpilot' ? 'ClaimPilot Active' : 'NurseOps Active'}
                </span>
              </div>
            )}
            
            <button
              onClick={() => navigate('/')}
              className="w-full flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold border transition-all"
              style={{
                background: 'rgba(240,244,255,0.03)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-secondary)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(240,244,255,0.06)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(240,244,255,0.03)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              <Grid size={13} />
              <span>Switch Platform</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

// ─── Search Results ───────────────────────────────────────────────────────────
const SEARCH_RESULTS = [
  { label: 'Executive Dashboard', href: '/', type: 'page' },
  { label: 'Claim Scrubbing', href: '/claimpilot/scrubbing', type: 'claimpilot' },
  { label: 'Denial Prediction', href: '/claimpilot/denial-prediction', type: 'claimpilot' },
  { label: 'Revenue Analytics', href: '/claimpilot/revenue-analytics', type: 'claimpilot' },
  { label: 'AI Scheduling', href: '/nurseops/scheduling', type: 'nurseops' },
  { label: 'Burnout Intelligence', href: '/nurseops/burnout', type: 'nurseops' },
  { label: 'Workforce Analytics', href: '/nurseops/analytics', type: 'nurseops' },
  { label: 'Appeals Generation', href: '/claimpilot/appeals', type: 'claimpilot' },
  { label: 'Payer Intelligence', href: '/claimpilot/payer-intelligence', type: 'claimpilot' },
  { label: 'Staff Retention', href: '/nurseops/retention', type: 'nurseops' },
  { label: 'Reports Center', href: '/reports', type: 'platform' },
  { label: 'Organization Settings', href: '/settings/organization', type: 'platform' },
];

// ─── Notification Icon helper ─────────────────────────────────────────────────
const NotificationIcon: React.FC<{ type: Notification['type'] }> = ({ type }) => {
  switch (type) {
    case 'danger':
      return <AlertCircle size={14} className="text-red-400" />;
    case 'warning':
      return <AlertTriangle size={14} className="text-yellow-400" />;
    case 'success':
      return <CheckCircle size={14} className="text-green-400" />;
    case 'ai':
      return <Sparkles size={14} className="text-blue-400" />;
    default:
      return <Info size={14} className="text-blue-400" />;
  }
};

// ─── Header ──────────────────────────────────────────────────────────────────
interface HeaderProps {
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ sidebarCollapsed, onToggleSidebar, onOpenMobileMenu }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    openAIDrawer,
    toggleNotificationPanel,
    notificationPanelOpen,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllRead,
    closeNotificationPanel,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    theme,
    toggleTheme,
  } = useUIStore();
  const { user, logout } = useAuthStore();

  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close panels on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target as Node)) {
        closeNotificationPanel();
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [closeNotificationPanel, setSearchOpen]);

  // Breadcrumb
  const getBreadcrumb = () => {
    const path = location.pathname;
    const map: Record<string, string> = {
      '/': 'Executive Command Center',
      '/executive': 'Executive Command Center',
      '/claimpilot': 'ClaimPilot — Overview',
      '/claimpilot/coding': 'ClaimPilot — Coding Assistant',
      '/claimpilot/scrubbing': 'ClaimPilot — Claim Scrubbing',
      '/claimpilot/denial-prediction': 'ClaimPilot — Denial Prediction',
      '/claimpilot/appeals': 'ClaimPilot — Appeals Generation',
      '/claimpilot/ar-followup': 'ClaimPilot — AR Follow-Up',
      '/claimpilot/revenue-analytics': 'ClaimPilot — Revenue Analytics',
      '/claimpilot/payer-intelligence': 'ClaimPilot — Payer Intelligence',
      '/claimpilot/fraud-detection': 'ClaimPilot — Fraud Detection',
      '/claimpilot/coverage-verification': 'ClaimPilot — Coverage Verification',
      '/claimpilot/preauth': 'ClaimPilot — Pre-Authorization',
      '/claimpilot/claim-lifecycle': 'ClaimPilot — Claim Lifecycle',
      '/claimpilot/underpayment': 'ClaimPilot — Underpayment Detection',
      '/claimpilot/leakage': 'ClaimPilot — Revenue Leakage',
      '/claimpilot/patient-journey': 'ClaimPilot — Patient Journey',
      '/nurseops': 'NurseOps — Overview',
      '/nurseops/scheduling': 'NurseOps — AI Scheduling',
      '/nurseops/forecasting': 'NurseOps — Demand Forecasting',
      '/nurseops/burnout': 'NurseOps — Burnout Intelligence',
      '/nurseops/coverage': 'NurseOps — Coverage Monitoring',
      '/nurseops/shift-swaps': 'NurseOps — Shift Swaps',
      '/nurseops/float-pool': 'NurseOps — Float Pool',
      '/nurseops/overtime': 'NurseOps — Overtime Reduction',
      '/nurseops/analytics': 'NurseOps — Workforce Analytics',
      '/nurseops/skill-mix': 'NurseOps — Skill Mix',
      '/nurseops/retention': 'NurseOps — Staff Retention',
      '/nurseops/attrition': 'NurseOps — Attrition Prediction',
      '/nurseops/fatigue': 'NurseOps — Fatigue Detection',
      '/nurseops/callout': 'NurseOps — Call-Out Prediction',
      '/nurseops/cost': 'NurseOps — Staffing Cost',
      '/nurseops/satisfaction': 'NurseOps — Nurse Satisfaction',
      '/nurseops/agency-spend': 'NurseOps — Agency Spend',
      '/nurseops/compliance': 'NurseOps — Workforce Compliance',
      '/analytics': 'Analytics Hub',
      '/reports': 'Reports Center',
      '/settings/organization': 'Settings — Organization',
      '/settings/users': 'Settings — Users',
      '/settings/roles': 'Settings — Roles & Permissions',
      '/settings/audit': 'Settings — Audit Logs',
      '/settings/notifications': 'Settings — Notifications',
      '/settings/branding': 'Settings — Branding',
    };
    return map[path] || 'HYPHENE HealthOS';
  };

  const filteredSearch = searchQuery
    ? SEARCH_RESULTS.filter((r) =>
        r.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : SEARCH_RESULTS.slice(0, 6);

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
    setUserMenuOpen(false);
  };

  const sidebarWidth = sidebarCollapsed ? 64 : 240;
  const userInitials = user?.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'HU';

  return (
    <header
      className="app-header flex items-center"
      style={{ left: `${sidebarWidth}px`, height: '64px', right: 0 }}
    >
      <div className="flex items-center w-full px-4 gap-4 h-full">
        {/* Left: Toggle + Breadcrumb */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Mobile menu */}
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Menu size={18} />
          </button>

          {/* Desktop collapse toggle */}
          <button
            onClick={onToggleSidebar}
            className="hidden md:flex w-8 h-8 rounded-lg items-center justify-center hover:bg-white/10 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Menu size={18} />
          </button>

          {/* Breadcrumb */}
          <div className="hidden sm:block">
            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              {getBreadcrumb()}
            </p>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              {user?.organization || 'City General Hospital'}
            </p>
          </div>
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-xl mx-auto" ref={searchRef}>
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              placeholder="Search modules, reports, settings..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              className="w-full rounded-lg pl-9 pr-3 py-2 text-sm outline-none transition-all"
              style={{
                background: 'rgba(26,36,56,0.7)',
                border: searchOpen
                  ? '1px solid rgba(59,158,212,0.4)'
                  : '1px solid rgba(30,45,69,0.8)',
                color: 'var(--text-primary)',
              }}
            />
            {searchOpen && (
              <div
                className="dropdown-menu absolute top-full mt-1 left-0 right-0 animate-slide-up"
                style={{ maxHeight: '280px', overflowY: 'auto' }}
              >
                <div className="px-3 py-1.5 border-b" style={{ borderColor: 'var(--surface-border)' }}>
                  <p style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                    {searchQuery ? `Results for "${searchQuery}"` : 'QUICK NAVIGATE'}
                  </p>
                </div>
                {filteredSearch.map((result) => (
                  <button
                    key={result.href}
                    onClick={() => {
                      navigate(result.href);
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="dropdown-item w-full text-left"
                  >
                    <span
                      className="badge text-[9px] px-1.5"
                      style={{
                        background:
                          result.type === 'claimpilot'
                            ? 'rgba(59,158,212,0.15)'
                            : result.type === 'nurseops'
                            ? 'rgba(124,58,237,0.15)'
                            : 'rgba(138,155,192,0.15)',
                        color:
                          result.type === 'claimpilot'
                            ? '#3B9ED4'
                            : result.type === 'nurseops'
                            ? '#A78BFA'
                            : '#8A9BC0',
                      }}
                    >
                      {result.type.toUpperCase()}
                    </span>
                    {result.label}
                  </button>
                ))}
                {filteredSearch.length === 0 && (
                  <div className="px-3 py-4 text-center" style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                    No results for "{searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* AI Assistant */}
          <button
            onClick={openAIDrawer}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, rgba(59,158,212,0.15), rgba(124,58,237,0.1))',
              border: '1px solid rgba(59,158,212,0.25)',
              color: '#6BBFE0',
            }}
          >
            <Sparkles size={14} />
            <span className="hidden sm:block text-xs font-semibold">AI Assistant</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
            style={{ color: 'var(--text-secondary)' }}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={toggleNotificationPanel}
              className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Bell size={17} />
              {unreadCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
                  style={{ background: '#EF4444', padding: '0 3px' }}
                >
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Notification Panel */}
            {notificationPanelOpen && (
              <div
                className="dropdown-menu absolute top-full right-0 mt-2 animate-slide-up"
                style={{ width: '360px' }}
              >
                <div
                  className="flex items-center justify-between px-4 py-3 border-b"
                  style={{ borderColor: 'var(--surface-border)' }}
                >
                  <div className="flex items-center gap-2">
                    <Bell size={14} style={{ color: 'var(--text-secondary)' }} />
                    <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                      Notifications
                    </span>
                    {unreadCount > 0 && (
                      <span className="badge badge-danger text-[10px] px-1.5">{unreadCount} new</span>
                    )}
                  </div>
                  <button
                    onClick={markAllRead}
                    style={{ fontSize: '11px', color: 'var(--hyphene-blue)', cursor: 'pointer' }}
                  >
                    Mark all read
                  </button>
                </div>

                <div style={{ maxHeight: '380px', overflowY: 'auto' }}>
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`notification-item ${!n.read ? 'unread' : ''}`}
                      onClick={() => markNotificationRead(n.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex-shrink-0">
                          <NotificationIcon type={n.type} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                            {n.title}
                          </p>
                          <p
                            className="text-xs mt-0.5 line-clamp-2"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {n.message}
                          </p>
                          <div className="flex items-center justify-between mt-1.5">
                            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                              {formatDistanceToNow(new Date(n.timestamp), { addSuffix: true })}
                            </span>
                            {n.module && (
                              <span
                                className="badge text-[9px] px-1.5"
                                style={{
                                  background:
                                    n.module === 'claimpilot'
                                      ? 'rgba(59,158,212,0.15)'
                                      : n.module === 'nurseops'
                                      ? 'rgba(124,58,237,0.15)'
                                      : 'rgba(138,155,192,0.15)',
                                  color:
                                    n.module === 'claimpilot'
                                      ? '#3B9ED4'
                                      : n.module === 'nurseops'
                                      ? '#A78BFA'
                                      : '#8A9BC0',
                                }}
                              >
                                {n.module.toUpperCase()}
                              </span>
                            )}
                          </div>
                        </div>
                        {!n.read && (
                          <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ background: 'var(--hyphene-blue)' }} />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="px-4 py-2.5 border-t text-center"
                  style={{ borderColor: 'var(--surface-border)' }}
                >
                  <button
                    className="text-xs"
                    style={{ color: 'var(--hyphene-blue)' }}
                    onClick={() => closeNotificationPanel()}
                  >
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Avatar */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg transition-colors hover:bg-white/10"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #2980B9, #3B9ED4)' }}
              >
                {userInitials}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>
                  {user?.name?.split(' ').slice(0, 2).join(' ') || 'User'}
                </p>
                <p style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  {user?.role?.replace('_', ' ') || 'Admin'}
                </p>
              </div>
              <ChevronDown size={12} style={{ color: 'var(--text-muted)' }} className="hidden md:block" />
            </button>

            {userMenuOpen && (
              <div
                className="dropdown-menu absolute top-full right-0 mt-2 animate-slide-up"
                style={{ width: '240px' }}
              >
                {/* User info header */}
                <div
                  className="px-4 py-3 border-b"
                  style={{ borderColor: 'var(--surface-border)' }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #2980B9, #3B9ED4)' }}
                    >
                      {userInitials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                        {user?.name}
                      </p>
                      <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                        {user?.email}
                      </p>
                      <span className="badge badge-info text-[9px] mt-0.5">
                        {user?.role?.replace(/_/g, ' ').toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Menu items */}
                <button
                  onClick={() => { navigate('/settings/users'); setUserMenuOpen(false); }}
                  className="dropdown-item w-full"
                >
                  <User size={14} />
                  Profile Settings
                </button>
                <button
                  onClick={() => { navigate('/settings/organization'); setUserMenuOpen(false); }}
                  className="dropdown-item w-full"
                >
                  <Settings size={14} />
                  Organization
                </button>
                <button
                  onClick={() => { openAIDrawer(); setUserMenuOpen(false); }}
                  className="dropdown-item w-full"
                >
                  <Sparkles size={14} className="text-blue-400" />
                  AI Assistant
                </button>
                <div
                  className="border-t my-1"
                  style={{ borderColor: 'var(--surface-border)' }}
                />
                <button
                  onClick={handleLogout}
                  className="dropdown-item w-full"
                  style={{ color: '#EF4444' }}
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

// ─── AppShell ─────────────────────────────────────────────────────────────────
interface AppShellProps {
  children: React.ReactNode;
}

const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { sidebarCollapsed, toggleSidebar, mobileMenuOpen, toggleMobileMenu } = useUIStore();

  const sidebarWidth = sidebarCollapsed ? 64 : 240;

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface)' }}>
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => useUIStore.getState().toggleMobileMenu()}
      />

      {/* Header */}
      <Header
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
        onOpenMobileMenu={toggleMobileMenu}
      />

      {/* Main Content */}
      <main
        className="min-h-screen transition-all duration-300"
        style={{
          marginLeft: `${sidebarWidth}px`,
          paddingTop: '64px',
        }}
      >
        <div className="animate-fade-in">{children}</div>
      </main>

      {/* AI Drawer */}
      <AIDrawer />

      {/* Watermark */}
      <Watermark />
    </div>
  );
};

export default AppShell;
