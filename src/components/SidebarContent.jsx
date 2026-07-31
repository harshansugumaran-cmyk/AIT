import React from 'react';
import { 
  LayoutDashboard, Package, PackagePlus, Building2, Armchair, 
  FlaskConical, ScanSearch, ClipboardList, BarChart3, Users, 
  Bell, Settings, HelpCircle, TrendingUp, CheckCircle2, 
  AlertTriangle, RefreshCw, Clock, ArrowUpRight, Zap
} from 'lucide-react';

// ─── MAIN CONTENT SWITCHER ────────────────────────────────────────────────
export default function SidebarContent({ activeSection, user }) {

  const sections = {
    dashboard: <DashboardHome user={user} />,
    assets: <PlaceholderSection icon={Package} title="Asset Management" desc="Full lifecycle management of all registered campus assets." color="from-brand-600 to-indigo-600" />,
    'add-asset': <PlaceholderSection icon={PackagePlus} title="Add New Asset" desc="Register new equipment, furniture, or supplies to the AIT asset catalog." color="from-orange-500 to-amber-600" />,
    'dept-assets': <PlaceholderSection icon={Building2} title="Department Assets" desc="Browse asset pools for each of the 10 AIT academic and administrative departments." color="from-cyan-600 to-blue-600" />,
    furniture: <PlaceholderSection icon={Armchair} title="Furniture Inventory" desc="Track classroom chairs, lab benches, office desks, and hostel furniture." color="from-amber-500 to-orange-600" />,
    lab: <PlaceholderSection icon={FlaskConical} title="Lab Equipment" desc="Oscilloscopes, GPU rigs, CNC machines, and precision laboratory instruments." color="from-violet-600 to-purple-600" />,
    tracking: <PlaceholderSection icon={ScanSearch} title="Asset Tracking" desc="Live QR-based asset location tracking and movement audit logs." color="from-emerald-600 to-teal-600" />,
    maintenance: <MaintenanceSection />,
    reports: <ReportsSection />,
    users: <PlaceholderSection icon={Users} title="Users & Staff" desc="Manage faculty accounts, student IDs, and lab assistant permissions." color="from-rose-500 to-pink-600" />,
    notifications: <NotificationsSection />,
    settings: <PlaceholderSection icon={Settings} title="Settings" desc="Configure inventory thresholds, alert preferences, and system parameters." color="from-slate-600 to-slate-800" />,
    help: <PlaceholderSection icon={HelpCircle} title="Help & Support" desc="User manuals, video walkthroughs, and IT helpdesk contact for AIT faculty." color="from-cyan-500 to-brand-600" />,
  };

  return sections[activeSection] || sections['dashboard'];
}

// ─── DASHBOARD HOME ───────────────────────────────────────────────────────
function DashboardHome({ user }) {
  const stats = [
    { label: 'Total Assets', value: '5,420', change: '+12%', icon: Package, color: 'bg-brand-600', positive: true },
    { label: 'Available', value: '4,218', change: '+8%', icon: CheckCircle2, color: 'bg-emerald-500', positive: true },
    { label: 'Issued Out', value: '892', change: '-3%', icon: RefreshCw, color: 'bg-amber-500', positive: false },
    { label: 'Low Stock', value: '118', change: '+21%', icon: AlertTriangle, color: 'bg-rose-500', positive: false },
  ];

  const recentActivity = [
    { action: 'GPU Workstation issued', user: 'Dr. Sundaram', time: '2 min ago', type: 'issue' },
    { action: 'Oscilloscope returned', user: 'Lab Asst. Meena', time: '15 min ago', type: 'return' },
    { action: 'New asset registered: CNC #5', user: 'Store Keeper', time: '1 hr ago', type: 'add' },
    { action: 'Maintenance request #42', user: 'Prof. Rajesh', time: '2 hr ago', type: 'maintenance' },
    { action: 'Low stock alert: RPi Kits', user: 'System', time: '4 hr ago', type: 'alert' },
  ];

  const typeStyles = {
    issue: 'bg-amber-100 text-amber-700',
    return: 'bg-emerald-100 text-emerald-700',
    add: 'bg-brand-100 text-brand-700',
    maintenance: 'bg-violet-100 text-violet-700',
    alert: 'bg-rose-100 text-rose-700',
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-cyan-900 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/20">
              Live Dashboard
            </span>
          </div>
          <h1 className="text-xl font-extrabold font-display leading-tight mb-1">
            Welcome back, {(user?.name || 'Administrator').split(' ')[0]} 👋
          </h1>
          <p className="text-xs text-blue-200">
            Adithya Institute of Technology — College Asset Monitoring System
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-xl ${s.color} text-white`}>
                <s.icon className="w-4 h-4" />
              </div>
              <span className={`text-[11px] font-bold flex items-center gap-0.5 ${s.positive ? 'text-emerald-600' : 'text-rose-600'}`}>
                {s.change}
                <TrendingUp className="w-3 h-3" />
              </span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-display">{s.value}</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Department Bar Chart */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Asset Allocation by Department</h3>
              <p className="text-[11px] text-slate-500">Real-time distribution across 10 divisions</p>
            </div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200">
              Live
            </span>
          </div>
          <div className="space-y-3">
            {[
              { dept: 'Computer Science (CSE)', pct: 85, color: 'bg-brand-500', count: '1,250 assets' },
              { dept: 'AI & Data Science', pct: 72, color: 'bg-cyan-500', count: '840 assets' },
              { dept: 'Electronics (ECE)', pct: 65, color: 'bg-indigo-500', count: '960 assets' },
              { dept: 'Mechanical', pct: 58, color: 'bg-orange-500', count: '720 assets' },
              { dept: 'Central Library', pct: 92, color: 'bg-emerald-500', count: '4,500 assets' },
            ].map((row, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-700 truncate">{row.dept}</span>
                  <span className="text-slate-400 font-medium ml-2 flex-shrink-0">{row.count}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.color} transition-all duration-700`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Donut */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">Asset Status</h3>
          <p className="text-[11px] text-slate-500 mb-4">Overall portfolio health</p>

          {/* Simple visual donut */}
          <div className="flex items-center justify-center mb-4">
            <div className="relative w-28 h-28">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f1f5f9" strokeWidth="3.8" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#22c55e" strokeWidth="3.8"
                  strokeDasharray="78 22" strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f59e0b" strokeWidth="3.8"
                  strokeDasharray="16 84" strokeDashoffset="-78" strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#ef4444" strokeWidth="3.8"
                  strokeDasharray="6 94" strokeDashoffset="-94" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold text-slate-900">78%</span>
                <span className="text-[10px] text-slate-500">Available</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { label: 'Available', pct: '78%', color: 'bg-emerald-400' },
              { label: 'Issued', pct: '16%', color: 'bg-amber-400' },
              { label: 'Low / Maintenance', pct: '6%', color: 'bg-rose-400' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                  <span className="text-slate-600 font-medium">{item.label}</span>
                </div>
                <span className="font-bold text-slate-800">{item.pct}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
          <button className="text-[11px] font-semibold text-brand-600 hover:underline flex items-center gap-1">
            View All <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-2.5">
          {recentActivity.map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${typeStyles[item.type]} flex-shrink-0`}>
                {item.type.toUpperCase()}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-800 truncate">{item.action}</p>
                <p className="text-[10px] text-slate-500">by {item.user}</p>
              </div>
              <span className="text-[10px] text-slate-400 font-medium flex-shrink-0 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MAINTENANCE SECTION ───────────────────────────────────────────────────
function MaintenanceSection() {
  const requests = [
    { id: 'MR-042', item: 'CNC Milling Machine #3', dept: 'MECH', priority: 'High', status: 'Pending', date: '2026-07-30' },
    { id: 'MR-041', item: 'Oscilloscope ECE-Lab-4', dept: 'ECE', priority: 'Medium', status: 'In Progress', date: '2026-07-29' },
    { id: 'MR-040', item: 'Projector — MBA Hall B', dept: 'MBA', priority: 'Low', status: 'Pending', date: '2026-07-28' },
  ];

  const priorityStyle = {
    High: 'bg-rose-100 text-rose-700',
    Medium: 'bg-amber-100 text-amber-700',
    Low: 'bg-slate-100 text-slate-600',
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 font-display">Maintenance Requests</h2>
        <p className="text-sm text-slate-500 mt-1">Track repair and servicing requests across all departments.</p>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-xs">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr className="text-slate-500 font-bold uppercase tracking-wider">
              <th className="px-4 py-3 text-left">Request ID</th>
              <th className="px-4 py-3 text-left">Asset</th>
              <th className="px-4 py-3 text-left">Dept</th>
              <th className="px-4 py-3 text-left">Priority</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {requests.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-brand-700">{r.id}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">{r.item}</td>
                <td className="px-4 py-3 font-bold text-slate-600 bg-slate-50 rounded">{r.dept}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full font-bold ${priorityStyle[r.priority]}`}>{r.priority}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full font-bold ${r.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-brand-50 text-brand-700'}`}>
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── REPORTS SECTION ──────────────────────────────────────────────────────
function ReportsSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 font-display">Reports & Analytics</h2>
        <p className="text-sm text-slate-500 mt-1">Download NAAC/AICTE compliance reports and asset utilization data.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { title: 'Annual Asset Audit Report', desc: 'Full AIT asset register for 2025–26 financial year.', badge: 'PDF' },
          { title: 'Department Utilization', desc: 'Asset utilization % per department and lab.', badge: 'EXCEL' },
          { title: 'Depreciation Summary', desc: 'Calculated depreciation values for all fixed assets.', badge: 'PDF' },
          { title: 'Issue & Return Logs', desc: 'Complete transaction audit trail for NAAC review.', badge: 'CSV' },
        ].map((r, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-sm font-bold text-slate-900 leading-tight">{r.title}</h4>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md flex-shrink-0 ${
                  r.badge === 'PDF' ? 'bg-rose-100 text-rose-700' : r.badge === 'EXCEL' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
                }`}>{r.badge}</span>
              </div>
              <p className="text-xs text-slate-500">{r.desc}</p>
            </div>
            <button className="w-full py-2 text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white rounded-xl transition-colors">
              Generate & Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── NOTIFICATIONS SECTION ────────────────────────────────────────────────
function NotificationsSection() {
  const notifs = [
    { title: 'Low Stock: Raspberry Pi Kits', body: 'Only 4 units left in AI&DS Lab. Reorder recommended.', type: 'warning', time: '2 min ago' },
    { title: 'Return Overdue: IEEE Journals', body: 'Faculty Dr. Sunita has not returned 3 books. Due 2026-07-25.', type: 'alert', time: '1 hr ago' },
    { title: 'New Asset Added', body: 'Store Keeper registered: CNC Machine #5 in MECH Workshop.', type: 'info', time: '3 hr ago' },
    { title: 'Maintenance Completed', body: 'Oscilloscope OSC-ECE-03 serviced and returned to lab.', type: 'success', time: '1 day ago' },
    { title: 'System: Backup Successful', body: 'Nightly database snapshot created successfully.', type: 'info', time: '1 day ago' },
    { title: 'Login Alert', body: 'New login from unknown IP: 192.168.1.55 — Review audit log.', type: 'alert', time: '2 days ago' },
    { title: 'Budget Threshold Reached', body: 'CSE Department has consumed 92% of Q3 inventory budget.', type: 'warning', time: '3 days ago' },
  ];

  const typeStyle = {
    warning: { dot: 'bg-amber-400', bg: 'bg-amber-50 border-amber-200' },
    alert: { dot: 'bg-rose-500', bg: 'bg-rose-50 border-rose-200' },
    info: { dot: 'bg-brand-400', bg: 'bg-brand-50 border-brand-200' },
    success: { dot: 'bg-emerald-400', bg: 'bg-emerald-50 border-emerald-200' },
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-display">Notifications</h2>
          <p className="text-sm text-slate-500 mt-0.5">7 unread alerts requiring your attention.</p>
        </div>
        <button className="text-xs font-bold text-brand-600 hover:underline">Mark all read</button>
      </div>

      <div className="space-y-2.5">
        {notifs.map((n, i) => (
          <div key={i} className={`flex items-start gap-3 p-4 rounded-2xl border ${typeStyle[n.type].bg} hover:shadow-sm transition-shadow cursor-pointer`}>
            <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1 ${typeStyle[n.type].dot}`} />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-slate-900">{n.title}</h4>
              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{n.body}</p>
            </div>
            <span className="text-[10px] text-slate-400 font-medium flex-shrink-0 whitespace-nowrap">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── GENERIC PLACEHOLDER SECTION ──────────────────────────────────────────
function PlaceholderSection({ icon: Icon, title, desc, color }) {
  return (
    <div className="flex flex-col items-center justify-center h-80 text-center space-y-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
      <div className={`p-5 rounded-2xl bg-gradient-to-br ${color} text-white shadow-xl`}>
        <Icon className="w-10 h-10" />
      </div>
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 font-display">{title}</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-sm">{desc}</p>
      </div>
      <button className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-md transition-all">
        Open {title}
      </button>
    </div>
  );
}
