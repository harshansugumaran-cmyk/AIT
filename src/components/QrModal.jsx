import React, { useState } from 'react';
import { X, QrCode, Printer, Camera, CheckCircle2, ShieldCheck, Copy } from 'lucide-react';

export default function QrModal({ asset, onClose }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('view'); // 'view' or 'scanner'
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  if (!asset) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(`AIT-ASSET:${asset.id}:${asset.serialNo}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const startScannerSim = () => {
    setIsScanning(true);
    setScanResult(null);
    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        assetId: asset.id,
        name: asset.name,
        dept: asset.department,
        status: asset.status,
        timestamp: new Date().toLocaleTimeString()
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-slate-900 via-brand-900 to-cyan-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <QrCode className="w-6 h-6 text-cyan-400" />
            <div>
              <h3 className="text-lg font-bold font-display">AIT QR Asset Scanner</h3>
              <p className="text-xs text-slate-300">{asset.id} • {asset.department}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-full text-slate-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold">
          <button
            onClick={() => setActiveTab('view')}
            className={`flex-1 py-3 text-center transition-colors ${
              activeTab === 'view' ? 'bg-white text-brand-600 border-b-2 border-brand-600' : 'text-slate-500'
            }`}
          >
            Asset Label & QR
          </button>
          <button
            onClick={() => setActiveTab('scanner')}
            className={`flex-1 py-3 text-center transition-colors ${
              activeTab === 'scanner' ? 'bg-white text-cyan-600 border-b-2 border-cyan-600' : 'text-slate-500'
            }`}
          >
            Live Optical Scanner
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 text-center space-y-4">
          
          {activeTab === 'view' ? (
            <>
              {/* QR Code Container */}
              <div className="inline-block p-4 bg-white border-2 border-slate-900 rounded-2xl shadow-md">
                <svg viewBox="0 0 100 100" className="w-44 h-44 mx-auto">
                  {/* Outer Frame */}
                  <rect x="0" y="0" width="100" height="100" fill="white" />
                  {/* Top-Left Corner Box */}
                  <rect x="5" y="5" width="30" height="30" fill="#0F172A" />
                  <rect x="10" y="10" width="20" height="20" fill="white" />
                  <rect x="15" y="15" width="10" height="10" fill="#2563EB" />

                  {/* Top-Right Corner Box */}
                  <rect x="65" y="5" width="30" height="30" fill="#0F172A" />
                  <rect x="70" y="10" width="20" height="20" fill="white" />
                  <rect x="75" y="15" width="10" height="10" fill="#2563EB" />

                  {/* Bottom-Left Corner Box */}
                  <rect x="5" y="65" width="30" height="30" fill="#0F172A" />
                  <rect x="10" y="70" width="20" height="20" fill="white" />
                  <rect x="15" y="75" width="10" height="10" fill="#2563EB" />

                  {/* Data Pattern Modules */}
                  <rect x="40" y="10" width="8" height="8" fill="#F97316" />
                  <rect x="50" y="10" width="8" height="8" fill="#0F172A" />
                  <rect x="40" y="25" width="18" height="6" fill="#0F172A" />
                  <rect x="10" y="40" width="8" height="8" fill="#0F172A" />
                  <rect x="25" y="40" width="12" height="12" fill="#06B6D4" />
                  <rect x="42" y="42" width="16" height="16" fill="#0F172A" />
                  <rect x="65" y="40" width="10" height="10" fill="#0F172A" />
                  <rect x="80" y="40" width="12" height="8" fill="#F97316" />
                  <rect x="40" y="65" width="12" height="12" fill="#2563EB" />
                  <rect x="58" y="65" width="8" height="24" fill="#0F172A" />
                  <rect x="70" y="75" width="22" height="12" fill="#0F172A" />
                </svg>
              </div>

              {/* Asset Meta Info */}
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 text-base">{asset.name}</h4>
                <p className="text-xs text-slate-500 font-mono">SN: {asset.serialNo} • Tag: {asset.id}</p>
                <div className="pt-2 flex justify-center gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                    Location: {asset.location}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-3 flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'Copied Tag!' : 'Copy Code'}</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print QR Label</span>
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="relative w-full h-48 bg-slate-950 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-cyan-500/50">
                {isScanning ? (
                  <div className="space-y-3 text-cyan-400">
                    <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-xs font-bold">Scanning Optical Code...</p>
                  </div>
                ) : scanResult ? (
                  <div className="p-4 text-emerald-400 space-y-2 text-xs">
                    <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400" />
                    <p className="font-bold text-sm text-white">QR Match Verified!</p>
                    <p>Asset: {scanResult.name}</p>
                    <p>Department: {scanResult.dept}</p>
                    <p className="text-[10px] text-slate-400">Scanned at {scanResult.timestamp}</p>
                  </div>
                ) : (
                  <div className="space-y-2 text-slate-400">
                    <Camera className="w-10 h-10 mx-auto text-cyan-400" />
                    <p className="text-xs">Webcam Ready for Asset Tag Scan</p>
                  </div>
                )}

                {/* Laser Overlay Line */}
                {isScanning && (
                  <div className="absolute left-0 right-0 h-0.5 bg-rose-500 shadow-glow animate-pulse top-1/2" />
                )}
              </div>

              <button
                onClick={startScannerSim}
                disabled={isScanning}
                className="w-full py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
              >
                <Camera className="w-4 h-4" />
                <span>Simulate Camera QR Scan</span>
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
