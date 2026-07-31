import React, { useState } from 'react';
import {
  LayoutDashboard, Package, PackagePlus, Building2,
  Armchair, FlaskConical, ScanSearch, ClipboardList,
  BarChart3, Users, Bell, Settings, HelpCircle,
  LogOut, ChevronLeft, ChevronRight, Search, X,
  Dot, ChevronDown, ChevronUp, Shield, Star
} from 'lucide-react';

// ─── NAV STRUCTURE ───────────────────────────────────────────────────────────
const NAV_GROUPS = [
  {
    label: 'Core',
    items: [
      { id: 'dashboard',   label: 'Dashboard',         icon: LayoutDashboard, href: 'dashboard' },
      { id: 'assets',      label: 'Asset Management',  icon: Package,          href: 'assets' },
      { id: 'add-asset',   label: 'Add Asset',         icon: PackagePlus,      href: 'add-asset' },
    ]
  },
  {
    label: 'Inventory',
    items: [
      { id: 'dept-assets', label: 'Department Assets', icon: Building2,        href: 'dept-assets' },
      { id: 'furniture',   label: 'Furniture',         icon: Armchair,         href: 'furniture' },
      { id: 'lab',         label: 'Lab Equipment',     icon: FlaskConical,     href: 'lab' },
      { id: 'tracking',    label: 'Asset Tracking',    icon: ScanSearch,       href: 'tracking' },
    ]
  },
  {
    label: 'Operations',
    items: [
      { id: 'maintenance', label: 'Maintenance',       icon: ClipboardList,    href: 'maintenance', badge: 3 },
      { id: 'reports',     label: 'Reports & Analytics', icon: BarChart3,      href: 'reports' },
      { id: 'users',       label: 'Users & Staff',     icon: Users,            href: 'users' },
    ]
  },
  {
    label: 'System',
    items: [
      { id: 'notifications', label: 'Notifications',  icon: Bell,             href: 'notifications', badge: 7 },
      { id: 'settings',    label: 'Settings',          icon: Settings,         href: 'settings' },
      { id: 'help',        label: 'Help & Support',    icon: HelpCircle,       href: 'help' },
    ]
  }
];

// ─── LOGO ────────────────────────────────────────────────────────────────────
function SidebarLogo({ collapsed }) {
  return (
    <div className={`flex items-center gap-3 transition-all duration-300 ${collapsed ? 'justify-center' : ''}`}>
      {/* AIT Sun Logo SVG */}
      <div className="relative flex-shrink-0">
        <svg viewBox="0 0 120 120" className="w-10 h-10 drop-shadow-lg">
          <g fill="#F97316">
            <path d="M60 10 L68 28 L52 28 Z" />
            <path d="M95 25 L90 44 L78 32 Z" />
            <path d="M110 60 L92 68 L92 52 Z" />
            <path d="M95 95 L78 88 L90 76 Z" />
            <path d="M60 110 L52 92 L68 92 Z" />
            <path d="M25 95 L30 76 L42 88 Z" />
            <path d="M10 60 L28 52 L28 68 Z" />
            <path d="M25 25 L42 32 L30 44 Z" />
          </g>
          <circle cx="60" cy="60" r="34" fill="none" stroke="#F97316" strokeWidth="8" />
          <path d="M60 38 L80 82 L40 82 Z" fill="#1E3A8A" />
          <path d="M60 52 L70 74 L50 74 Z" fill="#FFFFFF" />
          <circle cx="60" cy="66" r="5" fill="#1E3A8A" />
        </svg>
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
      </div>

      {/* Text — hidden when collapsed */}
      {!collapsed && (
        <div className="overflow-hidden">
          <p className="font-extrabold text-sm text-slate-900 leading-tight tracking-tight">
            Adithya IT
          </p>
          <p className="text-[10px] font-semibold text-brand-600 leading-tight whitespace-nowrap">
            Asset Monitoring System
          </p>
        </div>
      )}
    </div>
  );
}

// ─── SEARCH ──────────────────────────────────────────────────────────────────
function SidebarSearch({ collapsed, searchQuery, setSearchQuery }) {
  if (collapsed) return null;
  return (
    <div className="relative mx-3 mt-4 mb-1">
      <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
      <input
        type="text"
        placeholder="Search menu..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-8 pr-8 py-2 bg-slate-100/80 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white transition-all"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery('')}
          className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-700"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

// ─── NAV ITEM ────────────────────────────────────────────────────────────────
function NavItem({ item, collapsed, isActive, onClick }) {
  return (
    <button
      id={`nav-${item.id}`}
      onClick={() => onClick(item.id)}
      title={collapsed ? item.label : undefined}
      className={`
        group relative flex items-center gap-3 w-full rounded-xl text-left
        transition-all duration-200 ease-out
        ${collapsed ? 'justify-center px-0 py-3 mx-auto w-11 h-11' : 'px-3 py-2.5'}
        ${isActive
          ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-500/30'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }
      `}
    >
      {/* Icon */}
      <item.icon className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
        collapsed ? 'w-5 h-5' : 'w-4 h-4'
      } ${isActive ? 'text-white' : ''}`} />

      {/* Label */}
      {!collapsed && (
        <span className="text-xs font-semibold truncate">{item.label}</span>
      )}

      {/* Badge */}
      {item.badge && (
        <span className={`
          ml-auto flex-shrink-0 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full
          ${isActive ? 'bg-white/25 text-white' : 'bg-rose-500 text-white'}
          ${collapsed ? 'absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center p-0' : ''}
        `}>
          {item.badge}
        </span>
      )}

      {/* Active left bar */}
      {isActive && !collapsed && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-white rounded-r-full opacity-70" />
      )}

      {/* Tooltip for collapsed mode */}
      {collapsed && (
        <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap z-50 shadow-xl transition-opacity duration-150">
          {item.label}
          {item.badge && (
            <span className="ml-1.5 bg-rose-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
              {item.badge}
            </span>
          )}
          {/* Arrow */}
          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-900" />
        </div>
      )}
    </button>
  );
}

// ─── NAV GROUP ───────────────────────────────────────────────────────────────
function NavGroup({ group, collapsed, activeItem, onNavClick, searchQuery }) {
  const [groupOpen, setGroupOpen] = useState(true);

  const filteredItems = searchQuery
    ? group.items.filter(i => i.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : group.items;

  if (filteredItems.length === 0) return null;

  return (
    <div className="mb-1">
      {/* Group Label */}
      {!collapsed && (
        <button
          onClick={() => setGroupOpen(!groupOpen)}
          className="flex items-center justify-between w-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors"
        >
          <span>{group.label}</span>
          {groupOpen
            ? <ChevronUp className="w-3 h-3" />
            : <ChevronDown className="w-3 h-3" />
          }
        </button>
      )}

      {/* Items */}
      {(groupOpen || collapsed) && (
        <div className={`space-y-0.5 ${collapsed ? 'flex flex-col items-center' : 'px-2'}`}>
          {filteredItems.map(item => (
            <NavItem
              key={item.id}
              item={item}
              collapsed={collapsed}
              isActive={activeItem === item.id}
              onClick={onNavClick}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── USER PROFILE ─────────────────────────────────────────────────────────────
function UserProfile({ user, collapsed, onLogout }) {
  return (
    <div className={`border-t border-slate-200/70 pt-3 pb-1 px-2 ${collapsed ? '' : ''}`}>
      <div className={`flex items-center gap-2.5 rounded-xl p-2 hover:bg-slate-100 cursor-pointer transition-colors group ${collapsed ? 'justify-center' : ''}`}>
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-cyan-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
            {(user?.name || 'Admin')[0].toUpperCase()}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
        </div>

        {/* Info */}
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate leading-tight">
              {user?.name || 'Administrator'}
            </p>
            <p className="text-[10px] font-medium text-slate-500 leading-tight truncate flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              <span>{user?.role || 'Administrator'} • Online</span>
            </p>
          </div>
        )}

        {/* Logout */}
        {!collapsed && (
          <button
            onClick={onLogout}
            title="Logout"
            className="flex-shrink-0 p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Collapsed logout */}
      {collapsed && (
        <button
          onClick={onLogout}
          title="Logout"
          className="flex items-center justify-center w-11 h-9 mx-auto mt-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

// ─── MAIN SIDEBAR ─────────────────────────────────────────────────────────────
export default function Sidebar({ user, onLogout, activeItem, onNavClick, isMobileOpen, onMobileClose }) {
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const sidebarWidth = collapsed ? 'w-[70px]' : 'w-64';

  return (
    <>
      {/* Mobile Overlay Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* ── Sidebar Panel ── */}
      <aside
        className={`
          ${sidebarWidth}
          fixed top-0 left-0 bottom-0 z-40 flex flex-col
          bg-white/95 backdrop-blur-xl
          border-r border-slate-200/80
          shadow-[4px_0_24px_-4px_rgba(15,23,42,0.08)]
          transition-all duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >

        {/* ── Top: Logo + Toggle ── */}
        <div className={`
          flex items-center border-b border-slate-200/70 flex-shrink-0
          ${collapsed ? 'justify-center px-2 py-4' : 'justify-between px-4 py-4'}
        `}>
          <SidebarLogo collapsed={collapsed} />

          {/* Collapse Toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`
              flex-shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50
              transition-all duration-200 border border-slate-200 hover:border-brand-200
              ${collapsed ? 'mt-0 ml-0' : ''}
            `}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>

          {/* Mobile close */}
          {isMobileOpen && (
            <button
              onClick={onMobileClose}
              className="lg:hidden flex-shrink-0 ml-1 p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* ── Search ── */}
        <SidebarSearch
          collapsed={collapsed}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* ── Nav Groups (Scrollable) ── */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2 space-y-2 scrollbar-thin scrollbar-thumb-slate-200">
          {NAV_GROUPS.map(group => (
            <NavGroup
              key={group.label}
              group={group}
              collapsed={collapsed}
              activeItem={activeItem}
              onNavClick={onNavClick}
              searchQuery={searchQuery}
            />
          ))}
        </nav>

        {/* ── NAAC Badge ── */}
        {!collapsed && (
          <div className="mx-3 mb-2 px-3 py-2 rounded-xl bg-gradient-to-r from-brand-50 to-cyan-50 border border-brand-100/80 flex items-center gap-2">
            <Star className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
            <span className="text-[10px] font-bold text-brand-900 leading-tight">NAAC A+ Accredited</span>
          </div>
        )}

        {/* ── User Profile + Logout ── */}
        <UserProfile user={user} collapsed={collapsed} onLogout={onLogout} />

      </aside>
    </>
  );
}
