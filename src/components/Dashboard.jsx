import React, { useState } from 'react';
import Sidebar from './Sidebar';
import SidebarContent from './SidebarContent';
import AddAssetModal from './AddAssetModal';
import IssueReturnModal from './IssueReturnModal';
import QrModal from './QrModal';
import AitLogo from './AitLogo';
import {
  Search, Bell, Menu, X, Plus, Download, 
  QrCode, RefreshCw, Package, CheckCircle2,
  AlertTriangle, Building2, Trash2, Slash
} from 'lucide-react';

export default function Dashboard({ user, onLogout, initialDeptFilter }) {
  // Sidebar state
  const [activeSection, setActiveSection] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Inventory data
  const [inventory, setInventory] = useState([
    { id: 'AIT-CSE-1001', name: 'NVIDIA RTX 4090 GPU Workstation Rig', category: 'IT Hardware & Computing', department: 'CSE', serialNo: 'SN-NV-90412', quantity: 15, available: 12, location: 'Block A, CSE AI Lab 2', status: 'Available', lastUpdated: '2026-07-28' },
    { id: 'AIT-AIDS-1002', name: 'Raspberry Pi 4 Model B (8GB RAM) Lab Kit', category: 'Laboratory Equipment', department: 'AI&DS', serialNo: 'SN-RPI-40912', quantity: 50, available: 4, location: 'Block A, AI IoT Lab', status: 'Low Stock', lastUpdated: '2026-07-29' },
    { id: 'AIT-ECE-1003', name: 'Digital Storage Oscilloscope 100MHz 2-Ch', category: 'Laboratory Equipment', department: 'ECE', serialNo: 'SN-DSO-10294', quantity: 24, available: 18, location: 'Block B, ECE Circuit Lab', status: 'Available', lastUpdated: '2026-07-30' },
    { id: 'AIT-MECH-1004', name: 'Haas CNC Milling Machine Model 3', category: 'Laboratory Equipment', department: 'MECH', serialNo: 'SN-CNC-88123', quantity: 4, available: 4, location: 'Block C, Mechanical Workshop', status: 'Available', lastUpdated: '2026-07-25' },
    { id: 'AIT-CIVIL-1005', name: 'Leica Total Station Surveying Instrument', category: 'Laboratory Equipment', department: 'CIVIL', serialNo: 'SN-TS-55410', quantity: 8, available: 2, location: 'Block D, Surveying Lab', status: 'Low Stock', lastUpdated: '2026-07-31' },
    { id: 'AIT-LIB-1006', name: 'IEEE Transactions on Artificial Intelligence (Vol 12)', category: 'Library Resource', department: 'LIB', serialNo: 'ISBN-978-012345', quantity: 10, available: 0, location: 'Central Library, Reference Section', status: 'Issued', lastUpdated: '2026-07-20' },
    { id: 'AIT-EEE-1007', name: '3-Phase Induction Motor Test Bench', category: 'Laboratory Equipment', department: 'EEE', serialNo: 'SN-MOT-33910', quantity: 6, available: 5, location: 'Block B, Electrical Machines Lab', status: 'Available', lastUpdated: '2026-07-27' },
    { id: 'AIT-SPORTS-1008', name: 'Cosco Leather Cricket Match Balls (Pack of 12)', category: 'Sports Equipment', department: 'SPORTS', serialNo: 'SN-SPT-0012', quantity: 30, available: 3, location: 'Sports Complex Store Room', status: 'Low Stock', lastUpdated: '2026-07-31' },
  ]);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState(initialDeptFilter || 'ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeAssetForIssue, setActiveAssetForIssue] = useState(null);
  const [activeAssetForQr, setActiveAssetForQr] = useState(null);

  // Toast
  const [toastMessage, setToastMessage] = useState('');
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleAddAsset = (newAsset) => {
    setInventory([newAsset, ...inventory]);
    triggerToast(`✅ Asset "${newAsset.name}" registered successfully.`);
  };

  const handleUpdateStatus = (id, newStatus, extraData) => {
    setInventory(inventory.map((item) =>
      item.id === id
        ? { ...item, status: newStatus, available: extraData.available !== undefined ? extraData.available : item.available }
        : item
    ));
    triggerToast(`✅ Asset ${id} updated to ${newStatus}.`);
  };

  const handleDeleteAsset = (id) => {
    if (window.confirm(`Retire asset code ${id} from active catalog?`)) {
      setInventory(inventory.filter((item) => item.id !== id));
      triggerToast(`🗑 Asset ${id} retired from catalog.`);
    }
  };

  const filteredInventory = inventory.filter((item) => {
    const q = searchTerm.toLowerCase();
    const matchSearch = item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || item.serialNo.toLowerCase().includes(q);
    const matchDept = deptFilter === 'ALL' || item.department === deptFilter;
    const matchStatus = statusFilter === 'ALL' || item.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  // Sidebar width offsets for layout
  const sidebarOffsetClass = 'lg:pl-64';

  return (
    <div className="min-h-screen bg-slate-100 font-sans">

      {/* ── Toast ── */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[9999] bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-brand-500 flex items-center gap-3 animate-slideUp max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* ── Left Sidebar ── */}
      <Sidebar
        user={user}
        onLogout={onLogout}
        activeItem={activeSection}
        onNavClick={(id) => {
          setActiveSection(id);
          setMobileOpen(false);
        }}
        isMobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* ── Main Content Area ── */}
      <div className={`${sidebarOffsetClass} transition-all duration-300 min-h-screen flex flex-col`}>

        {/* ─ Top Header Bar ─ */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 gap-4">

            {/* Left: Mobile hamburger + breadcrumb */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-200"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 font-semibold">
                <span className="text-slate-900 font-bold capitalize">
                  {activeSection === 'dashboard' ? 'Dashboard' : activeSection.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                </span>
              </div>
            </div>

            {/* Center: Search */}
            <div className="flex-1 max-w-md hidden sm:block">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search assets, departments, reports..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    if (activeSection !== 'assets') setActiveSection('assets');
                  }}
                  className="w-full pl-9 pr-4 py-2 bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setShowAddModal(true); setActiveSection('assets'); }}
                className="hidden sm:flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md transition-all"
              >
                <Plus className="w-3.5 h-3.5" /> Add Asset
              </button>

              <button
                onClick={() => setActiveSection('notifications')}
                className="relative p-2 rounded-xl text-slate-500 hover:text-brand-600 hover:bg-brand-50 border border-slate-200 transition-all"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
              </button>

              {/* User avatar button */}
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-600 to-cyan-600 flex items-center justify-center text-white font-extrabold text-xs shadow-md cursor-pointer">
                  {(user?.name || 'A')[0].toUpperCase()}
                </div>
                <div className="hidden md:block">
                  <p className="text-xs font-bold text-slate-900 leading-tight">{user?.name || 'Administrator'}</p>
                  <p className="text-[10px] text-emerald-600 font-semibold">{user?.role || 'Administrator'}</p>
                </div>
              </div>
            </div>

          </div>
        </header>

        {/* ─ Page Body ─ */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">

          {/* Asset Inventory Table (shown for 'assets', 'add-asset', or after header search) */}
          {(activeSection === 'assets' || activeSection === 'add-asset' || (searchTerm && activeSection === 'assets')) ? (
            <AssetTable
              inventory={filteredInventory}
              deptFilter={deptFilter}
              setDeptFilter={setDeptFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              onAddAsset={() => setShowAddModal(true)}
              onIssueReturn={(item) => setActiveAssetForIssue(item)}
              onQrView={(item) => setActiveAssetForQr(item)}
              onDelete={handleDeleteAsset}
            />
          ) : (
            <SidebarContent activeSection={activeSection} user={user} />
          )}

        </main>
      </div>

      {/* ── Modals ── */}
      {showAddModal && (
        <AddAssetModal onClose={() => setShowAddModal(false)} onAddAsset={handleAddAsset} />
      )}
      {activeAssetForIssue && (
        <IssueReturnModal
          asset={activeAssetForIssue}
          onClose={() => setActiveAssetForIssue(null)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
      {activeAssetForQr && (
        <QrModal asset={activeAssetForQr} onClose={() => setActiveAssetForQr(null)} />
      )}
    </div>
  );
}

// ─── ASSET TABLE SUBCOMPONENT ─────────────────────────────────────────────
function AssetTable({ inventory, deptFilter, setDeptFilter, statusFilter, setStatusFilter, onAddAsset, onIssueReturn, onQrView, onDelete }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 font-display">Asset Inventory</h2>
          <p className="text-sm text-slate-500">{inventory.length} assets matching current filters.</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-400 cursor-pointer shadow-sm"
          >
            <option value="ALL">All Departments</option>
            <option value="CSE">CSE</option>
            <option value="AI&DS">AI & DS</option>
            <option value="ECE">ECE</option>
            <option value="MECH">MECH</option>
            <option value="CIVIL">CIVIL</option>
            <option value="EEE">EEE</option>
            <option value="LIB">Library</option>
            <option value="SPORTS">Sports</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-400 cursor-pointer shadow-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
            <option value="Low Stock">Low Stock</option>
          </select>
          <button
            onClick={onAddAsset}
            className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-all"
          >
            <Plus className="w-3.5 h-3.5" /> Add Asset
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <th className="px-5 py-3.5">Asset Info</th>
                <th className="px-5 py-3.5">Dept</th>
                <th className="px-5 py-3.5">Stock</th>
                <th className="px-5 py-3.5">Location</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inventory.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-16 text-center text-slate-400 font-medium">
                    <Slash className="w-10 h-10 mx-auto text-slate-200 mb-3" />
                    No assets match your current filters.
                  </td>
                </tr>
              ) : (
                inventory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="font-bold text-slate-900 text-sm leading-tight">{item.name}</div>
                      <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                        <span className="font-bold text-brand-600">{item.id}</span> · {item.serialNo}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-extrabold text-[11px] bg-slate-100 px-2.5 py-1 rounded-lg text-slate-700 border border-slate-200">
                        {item.department}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-extrabold text-slate-900 text-sm">{item.available}</span>
                      <span className="text-slate-400"> / {item.quantity}</span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{item.location}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        item.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : item.status === 'Low Stock' ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          item.status === 'Available' ? 'bg-emerald-500'
                          : item.status === 'Low Stock' ? 'bg-rose-500'
                          : 'bg-amber-500'
                        }`} />
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onIssueReturn(item)} title="Issue / Return"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-orange-600 hover:bg-orange-50 hover:border-orange-200 transition-colors">
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => onQrView(item)} title="QR Code"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-cyan-600 hover:bg-cyan-50 hover:border-cyan-200 transition-colors">
                          <QrCode className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => onDelete(item.id)} title="Retire Asset"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
