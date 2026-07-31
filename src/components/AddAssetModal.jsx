import React, { useState } from 'react';
import { X, Plus, Box, Building2, Tag, Hash, DollarSign, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AddAssetModal({ onClose, onAddAsset }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Laboratory Equipment');
  const [department, setDepartment] = useState('CSE');
  const [serialNo, setSerialNo] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useState('Lab 1 - Main Campus Block A');
  const [minThreshold, setMinThreshold] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newAsset = {
      id: `AIT-${department}-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      category,
      department,
      serialNo: serialNo || `SN-${Date.now().toString().slice(-6)}`,
      quantity: Number(quantity),
      available: Number(quantity),
      location,
      status: Number(quantity) <= minThreshold ? 'Low Stock' : 'Available',
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    // Confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // fallback
    }

    onAddAsset(newAsset);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-brand-900 to-brand-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/10 rounded-xl">
              <Box className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-display">Register New Asset</h3>
              <p className="text-xs text-blue-200">Add equipment or supplies to AIT inventory catalog</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white/80 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Asset Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Digital Storage Oscilloscope 100MHz"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Department Pool</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-500"
              >
                <option value="CSE">CSE</option>
                <option value="AI&DS">AI & DS</option>
                <option value="ECE">ECE</option>
                <option value="MECH">MECH</option>
                <option value="CIVIL">CIVIL</option>
                <option value="EEE">EEE</option>
                <option value="MBA">MBA</option>
                <option value="LIB">Central Library</option>
                <option value="SPORTS">Sports Dept</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-500"
              >
                <option value="Laboratory Equipment">Lab Equipment</option>
                <option value="IT Hardware & Computing">IT Hardware</option>
                <option value="Classroom Asset">Classroom Asset</option>
                <option value="Library Resource">Library Resource</option>
                <option value="Sports Equipment">Sports Equipment</option>
                <option value="Office Supplies">Office Supplies</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Serial / Tag Number</label>
              <input
                type="text"
                placeholder="e.g. SN-DS-99412"
                value={serialNo}
                onChange={(e) => setSerialNo(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Quantity</label>
              <input
                type="number"
                min="1"
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Campus Physical Location</label>
            <input
              type="text"
              required
              placeholder="e.g. Block B, CSE Lab 3, Rack 04"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-md flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Register Asset</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
