import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, Camera, ShieldAlert,
  MapPin, Clock, AlertTriangle, CheckCircle
} from 'lucide-react';
import { useLiveScanner } from '../hooks/useLiveScanner';
import type { Vehicle } from '../types';

interface LiveDetectionProps {
  onCaptureTrigger: (vehicle: Vehicle, speed: number) => void;
  gpsCoordinates: { lat: number; lng: number };
  batteryLevel: number;
}

export const LiveDetection: React.FC<LiveDetectionProps> = ({
  onCaptureTrigger, gpsCoordinates, batteryLevel,
}) => {
  const [isActive, setIsActive] = useState(true);
  const { status, currentVehicle, confidence, speed, targetBox } = useLiveScanner(isActive);

  const handleCapture = () => {
    if (currentVehicle) {
      onCaptureTrigger(currentVehicle, speed);
    } else {
      const fallback: Vehicle = {
        plateNumber: 'DL-3CA-9999', ownerName: 'Unknown Rider',
        vehicleType: 'Two-Wheeler', insuranceStatus: 'Expired',
        insuranceExpiry: '2025-01-01', pucStatus: 'Expired',
        pucExpiry: '2025-01-01', registeredDate: '2022-01-01',
      };
      onCaptureTrigger(fallback, 55);
    }
  };

  const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
    detecting:    { label: 'Detecting Vehicle…',    bg: 'bg-blue-50 border-blue-200',   text: 'text-gov-accent',  dot: 'bg-gov-accent' },
    processing:   { label: 'Processing Plate…',     bg: 'bg-orange-50 border-orange-200', text: 'text-gov-warning', dot: 'bg-gov-warning' },
    'ocr-matched':{ label: `OCR Match — ${confidence}% confidence`, bg: 'bg-green-50 border-green-200', text: 'text-gov-success', dot: 'bg-gov-success' },
    locked:       { label: 'Target Locked',          bg: 'bg-red-50 border-red-200',      text: 'text-gov-danger',  dot: 'bg-gov-danger' },
    idle:         { label: 'Scanner Paused',          bg: 'bg-gray-50 border-gray-200',    text: 'text-gov-muted',   dot: 'bg-gov-light' },
  };
  const sc = statusConfig[status] ?? statusConfig.idle;

  return (
    <div className="p-6 h-[calc(100vh-64px)] flex flex-col gap-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold text-gov-primary">Live Detection Feed</h1>
          <p className="text-sm text-gov-muted mt-0.5">
            Helmet camera — edge AI plate recognition module
          </p>
        </div>
        <button
          onClick={() => setIsActive(!isActive)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            isActive
              ? 'bg-red-50 border-red-200 text-gov-danger hover:bg-red-100'
              : 'bg-green-50 border-green-200 text-gov-success hover:bg-green-100'
          }`}
        >
          {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isActive ? 'Pause Scanner' : 'Resume Scanner'}
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4 overflow-hidden min-h-0">
        {/* Camera Viewport */}
        <div className="lg:col-span-3 gov-card overflow-hidden flex flex-col min-h-0">
          {/* Status bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gov-border bg-gov-bg flex-shrink-0">
            <div className="flex items-center gap-3">
              <span className={`flex items-center gap-2 text-xs font-semibold px-2.5 py-1 rounded-full border ${sc.bg} ${sc.text}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${sc.dot} ${isActive ? 'animate-pulse' : ''}`} />
                {sc.label}
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-gov-muted font-mono">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3" />
                {gpsCoordinates.lat.toFixed(4)}°N · {gpsCoordinates.lng.toFixed(4)}°E
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <span className={`font-semibold flex items-center gap-1 ${isActive ? 'text-red-600' : 'text-gov-light'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-red-500 animate-pulse' : 'bg-gov-light'}`} />
                {isActive ? 'REC' : 'PAUSED'}
              </span>
            </div>
          </div>

          {/* Camera area */}
          <div className="relative flex-1 bg-slate-900 overflow-hidden min-h-0">
            {/* Road simulation - clean, no neon */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <svg className="w-full h-full opacity-25" viewBox="0 0 800 500" fill="none" preserveAspectRatio="xMidYMid slice">
                <rect width="800" height="500" fill="#0F172A" />
                {/* Road */}
                <path d="M 300 500 L 370 200 L 430 200 L 500 500 Z" fill="#1E293B" />
                {/* Road markings */}
                <path d="M 395 500 L 390 350" stroke="#64748B" strokeWidth="3" strokeDasharray="20 15" />
                <path d="M 405 500 L 410 350" stroke="#64748B" strokeWidth="3" strokeDasharray="20 15" />
                {/* Horizon */}
                <path d="M 0 200 L 800 200" stroke="#334155" strokeWidth="1" />
                {/* Trees */}
                <rect x="100" y="100" width="20" height="120" fill="#1E3A2F" />
                <rect x="680" y="80" width="20" height="140" fill="#1E3A2F" />
                {/* Sky */}
                <rect x="0" y="0" width="800" height="200" fill="#0C1A2E" />
              </svg>
            </div>

            {/* Subtle scan line - professional, not cyberpunk */}
            {isActive && (
              <div className="camera-scan-bar absolute left-0 right-0 h-12 z-10 pointer-events-none" />
            )}

            {/* Detection overlay box */}
            <AnimatePresence>
              {isActive && (status === 'processing' || status === 'ocr-matched' || status === 'locked') && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    position: 'absolute',
                    left:   `${targetBox.x}%`,
                    top:    `${targetBox.y}%`,
                    width:  `${targetBox.w}%`,
                    height: `${targetBox.h}%`,
                  }}
                  className={`z-20 pointer-events-none ${
                    status === 'locked'        ? 'border-2 border-red-400' :
                    status === 'ocr-matched'   ? 'border-2 border-green-400' :
                                                 'border-2 border-blue-400'
                  }`}
                >
                  {/* Corner brackets */}
                  {['tl', 'tr', 'bl', 'br'].map(pos => (
                    <div key={pos} className={`absolute w-4 h-4 ${
                      pos === 'tl' ? '-top-0.5 -left-0.5 border-t-2 border-l-2' :
                      pos === 'tr' ? '-top-0.5 -right-0.5 border-t-2 border-r-2' :
                      pos === 'bl' ? '-bottom-0.5 -left-0.5 border-b-2 border-l-2' :
                                     '-bottom-0.5 -right-0.5 border-b-2 border-r-2'
                    } ${
                      status === 'locked'      ? 'border-red-400' :
                      status === 'ocr-matched' ? 'border-green-400' : 'border-blue-400'
                    }`} />
                  ))}

                  {/* Tag */}
                  {currentVehicle && (
                    <div className="absolute -top-7 left-0 bg-gov-primary text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded whitespace-nowrap">
                      {currentVehicle.plateNumber} · {speed} km/h
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Camera overlay info */}
            <div className="absolute bottom-0 left-0 right-0 p-3 flex justify-between items-end z-20 pointer-events-none">
              <div className="bg-gov-primary/90 text-white text-[10px] font-mono px-3 py-1.5 rounded">
                <p>CAM · STEH TX-9087</p>
                <p className="text-blue-300">1080p · 60fps · 28mm</p>
              </div>
              <div className="bg-gov-primary/90 text-white text-[10px] font-mono px-3 py-1.5 rounded text-right">
                <p className="text-blue-300">BATT: {batteryLevel}%</p>
                <p>SIGNAL: 92dB</p>
              </div>
            </div>
          </div>
        </div>

        {/* Side panel */}
        <div className="gov-card flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-gov-border flex-shrink-0">
            <h3 className="text-sm font-semibold text-gov-primary">Detection Panel</h3>
            <p className="text-[11px] text-gov-muted mt-0.5">Real-time OCR telemetry</p>
          </div>

          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            <AnimatePresence mode="wait">
              {currentVehicle ? (
                <motion.div
                  key={currentVehicle.plateNumber}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="space-y-3"
                >
                  {/* Plate */}
                  <div className="bg-gov-primary rounded-lg p-4 text-center">
                    <p className="text-[10px] text-blue-300 font-medium mb-1">DETECTED PLATE</p>
                    <p className="text-white font-black font-mono text-xl tracking-wider">
                      {currentVehicle.plateNumber}
                    </p>
                    <p className="text-blue-300 text-[10px] mt-1 font-mono">
                      OCR CONFIDENCE: {confidence}%
                    </p>
                  </div>

                  {/* Details */}
                  <div className="space-y-2">
                    {[
                      { label: 'Owner', value: currentVehicle.ownerName },
                      { label: 'Type', value: currentVehicle.vehicleType },
                    ].map(f => (
                      <div key={f.label} className="flex justify-between items-center text-xs py-2 border-b border-gov-border">
                        <span className="text-gov-muted">{f.label}</span>
                        <span className="font-medium text-gov-text">{f.value}</span>
                      </div>
                    ))}

                    <div className="flex justify-between items-center text-xs py-2 border-b border-gov-border">
                      <span className="text-gov-muted">Insurance</span>
                      <span className={`flex items-center gap-1 font-semibold ${currentVehicle.insuranceStatus === 'Valid' ? 'text-gov-success' : 'text-gov-danger'}`}>
                        {currentVehicle.insuranceStatus === 'Valid'
                          ? <CheckCircle className="w-3.5 h-3.5" />
                          : <AlertTriangle className="w-3.5 h-3.5" />}
                        {currentVehicle.insuranceStatus}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs py-2 border-b border-gov-border">
                      <span className="text-gov-muted">PUC Status</span>
                      <span className={`flex items-center gap-1 font-semibold ${currentVehicle.pucStatus === 'Valid' ? 'text-gov-success' : 'text-gov-danger'}`}>
                        {currentVehicle.pucStatus === 'Valid'
                          ? <CheckCircle className="w-3.5 h-3.5" />
                          : <AlertTriangle className="w-3.5 h-3.5" />}
                        {currentVehicle.pucStatus}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs py-2">
                      <span className="text-gov-muted">Speed</span>
                      <span className={`font-bold font-mono ${speed > 70 ? 'text-gov-danger' : 'text-gov-text'}`}>
                        {speed} km/h {speed > 70 && '⚠ Over Limit'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-center">
                  <Camera className="w-8 h-8 text-gov-light mb-2" />
                  <p className="text-xs text-gov-muted font-medium">Awaiting detection…</p>
                  <p className="text-[11px] text-gov-light mt-1">Scanner will lock on next vehicle</p>
                </div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-4 border-t border-gov-border flex-shrink-0 space-y-2">
            <button
              onClick={handleCapture}
              disabled={!currentVehicle}
              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                currentVehicle
                  ? 'bg-gov-danger hover:bg-red-700 text-white'
                  : 'bg-gray-100 text-gov-light cursor-not-allowed border border-gov-border'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              Raise Violation
            </button>
            <p className="text-[10px] text-center text-gov-light">
              Sends plate data to challan wizard
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
