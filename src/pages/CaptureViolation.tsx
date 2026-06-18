import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, CheckCircle, Camera, FileText,
  MapPin, CreditCard, AlertTriangle, Clock, Cpu, Sparkles, RefreshCw
} from 'lucide-react';
import type { Vehicle, OfficerProfile, Violation } from '../types';
import { VIOLATION_TYPES } from '../data/mockData';
import { vehicleDatabase } from '../data/vehicleDatabase';

interface CaptureViolationProps {
  officer: OfficerProfile;
  prefilledVehicle?: Vehicle | null;
  onSubmit: (violation: Violation) => void;
  onNavigate: (page: string) => void;
}

const STEPS = ['Capture', 'Vehicle Details', 'Generate Challan', 'Success'];
const TARGET_PLATE = 'MP09AB1234';

export const CaptureViolation: React.FC<CaptureViolationProps> = ({
  officer, prefilledVehicle, onSubmit, onNavigate,
}) => {
  const [step, setStep] = useState(prefilledVehicle ? 1 : 0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isFrozen, setIsFrozen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [cameraTime, setCameraTime] = useState(new Date());

  const [form, setForm] = useState({
    plateNumber:       prefilledVehicle?.plateNumber || '',
    ownerName:         prefilledVehicle?.ownerName || '',
    vehicleType:       prefilledVehicle?.vehicleType || '',
    violationType:     '',
    fineAmount:        0,
    speed:             (prefilledVehicle as any)?._speed || '',
    location:          `Lat ${officer.gpsCoordinates.lat.toFixed(5)}, Lng ${officer.gpsCoordinates.lng.toFixed(5)}`,
    notes:             '',
    photoCaptured:     !!prefilledVehicle,
    challanNumber:     `CHN-${Date.now().toString().slice(-8)}`,
  });

  const [linkedRecord, setLinkedRecord] = useState<any>(null);

  // Sync real-time camera clock
  useEffect(() => {
    const t = setInterval(() => setCameraTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Vahan DB linked record auto-lookup
  useEffect(() => {
    if (form.plateNumber) {
      const cleanPlate = form.plateNumber.replace(/[-\s]/g, '').toUpperCase();
      const match = vehicleDatabase.find(
        v => v.plateNumber.replace(/[-\s]/g, '').toUpperCase() === cleanPlate
      );
      if (match) {
        setLinkedRecord(match);
        setForm(f => ({
          ...f,
          ownerName: f.ownerName || match.ownerName,
          vehicleType: f.vehicleType || match.vehicleModel,
        }));
      } else {
        setLinkedRecord(null);
      }
    }
  }, [form.plateNumber]);

  // Simulated OCR/Detection processing timer
  useEffect(() => {
    if (!isProcessing) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          // Auto fill Rajesh Sharma Vahan details
          const match = vehicleDatabase.find(v => v.plateNumber === TARGET_PLATE);
          if (match) {
            setLinkedRecord(match);
            setForm(f => ({
              ...f,
              plateNumber: match.plateNumber,
              ownerName: match.ownerName,
              vehicleType: match.vehicleModel,
              photoCaptured: true,
            }));
          }
          return 100;
        }
        // Increment progress gradually
        return prev + 2;
      });
    }, 60); // 3 seconds total duration

    return () => clearInterval(interval);
  }, [isProcessing]);

  const startCapture = () => {
    setIsProcessing(true);
    setIsFrozen(true);
    setProgress(0);
  };

  const resetCapture = () => {
    setIsProcessing(false);
    setIsFrozen(false);
    setProgress(0);
    setForm(f => ({
      ...f,
      plateNumber: '',
      ownerName: '',
      vehicleType: '',
    }));
  };

  const getOcrDisplay = (prog: number) => {
    if (prog === 0) return '';
    const totalChars = TARGET_PLATE.length;
    const start = 10;
    const end = 90;
    if (prog < start) return '';
    if (prog >= end) return TARGET_PLATE;

    const pct = (prog - start) / (end - start);
    const charsToShow = Math.floor(pct * totalChars);
    return TARGET_PLATE.slice(0, charsToShow);
  };

  const getStatusText = (prog: number) => {
    if (prog < 35) return 'Detecting vehicle...';
    if (prog < 70) return 'Running OCR...';
    if (prog < 100) return 'Verifying registration...';
    return 'Verification Complete ✓';
  };

  const update = (field: string, value: any) => setForm(f => ({ ...f, [field]: value }));

  const handleSelectViolation = (vt: typeof VIOLATION_TYPES[0]) => {
    update('violationType', vt.type);
    update('fineAmount', vt.baseFine);
  };

  const handleSubmit = () => {
    const newV: Violation = {
      id:            `V-${Date.now()}`,
      plateNumber:   form.plateNumber,
      ownerName:     form.ownerName,
      vehicleType:   form.vehicleType || 'Unknown',
      violationType: form.violationType,
      fineAmount:    form.fineAmount,
      location:      form.location,
      notes:         form.notes,
      status:        'Pending',
      timestamp:     new Date().toISOString(),
      officerId:     officer.badgeNumber,
      challanNumber: form.challanNumber,
      speed:         parseInt(form.speed) || 0,
    };
    onSubmit(newV);
    setStep(3); // Advance to Success step
  };

  const canNext = () => {
    if (step === 0) return progress === 100 || !!prefilledVehicle;
    if (step === 1) return form.plateNumber.length >= 5 && form.ownerName.length >= 2;
    if (step === 2) return form.violationType !== '' && form.fineAmount > 0;
    return true;
  };

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-[calc(100vh-64px)]">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-gov-primary">Issue Traffic Challan</h1>
        <p className="text-sm text-gov-muted mt-0.5">
          {step === 3
            ? 'Process complete — challan filed'
            : `Step ${step + 1} of ${STEPS.length - 1} — ${STEPS[step]}`}
        </p>
      </div>

      {/* Stepper progress */}
      <div className="flex items-center justify-between max-w-2xl mx-auto bg-white border border-gov-border rounded-xl p-4 shadow-sm">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                i < step ? 'bg-gov-accent border-gov-accent text-white shadow-sm' :
                i === step ? 'bg-white border-gov-accent text-gov-accent ring-4 ring-blue-50' :
                'bg-white border-gov-border text-gov-light'
              }`}>
                {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`ml-2 text-xs font-semibold hidden md:block ${
                i === step ? 'text-gov-primary font-bold' :
                i < step ? 'text-gov-muted font-medium' :
                'text-gov-light'
              }`}>
                {s}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mx-4 transition-all duration-300 ${
                i < step ? 'bg-gov-accent' : 'bg-gov-border'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Main card */}
      <div className="gov-card max-w-2xl mx-auto overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="p-6"
          >
            {/* STEP 0: Capture */}
            {step === 0 && (
              <div className="space-y-5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Camera className="w-5 h-5 text-gov-accent" />
                    <h2 className="text-sm font-semibold text-gov-primary">Helmet Camera Capture Viewfinder</h2>
                  </div>
                  <span className="text-[10px] font-mono bg-red-50 text-red-600 border border-red-200 px-2 py-0.5 rounded flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                    SIM FEED
                  </span>
                </div>

                {/* Viewfinder panel */}
                <div className="relative aspect-video rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col justify-between p-4 shadow-inner">
                  {/* Camera scanline indicator */}
                  {!isFrozen && (
                    <div className="absolute inset-0 camera-scan-bar pointer-events-none" />
                  )}

                  {/* Top HUD overlays */}
                  <div className="z-10 flex justify-between text-[11px] font-mono text-cyan-400 select-none">
                    <div className="space-y-1 bg-black/40 px-2.5 py-1.5 rounded border border-white/5 backdrop-blur-sm">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{cameraTime.toLocaleTimeString([], { hour12: false })}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{officer.gpsCoordinates.lat.toFixed(5)}°N, {officer.gpsCoordinates.lng.toFixed(5)}°E</span>
                      </div>
                    </div>
                    <div className="space-y-1 text-right bg-black/40 px-2.5 py-1.5 rounded border border-white/5 backdrop-blur-sm">
                      <div>OFFICER: {officer.badgeNumber}</div>
                      <div className="flex items-center justify-end gap-1.5 text-green-400 font-semibold">
                        <Cpu className="w-3.5 h-3.5 animate-pulse" />
                        <span>AI ACTIVE</span>
                      </div>
                    </div>
                  </div>

                  {/* Center focus lock grid */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-36 h-20 border-2 border-dashed border-white/20 rounded relative">
                      <div className="absolute -top-1.5 -left-1.5 w-4.5 h-4.5 border-t-2 border-l-2 border-cyan-400" />
                      <div className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 border-t-2 border-r-2 border-cyan-400" />
                      <div className="absolute -bottom-1.5 -left-1.5 w-4.5 h-4.5 border-b-2 border-l-2 border-cyan-400" />
                      <div className="absolute -bottom-1.5 -right-1.5 w-4.5 h-4.5 border-b-2 border-r-2 border-cyan-400" />
                    </div>
                  </div>

                  {/* Processing Overlay */}
                  {isProcessing && (
                    <div className="absolute inset-0 bg-slate-950/80 z-20 flex flex-col items-center justify-center p-6 backdrop-blur-sm">
                      <div className="max-w-xs w-full text-center space-y-4">
                        <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                          <span>{getStatusText(progress)}</span>
                          <span>{progress}%</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden border border-white/5">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-75 shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        {/* Plate number typing indicator */}
                        {progress > 10 && (
                          <div className="bg-slate-900 border border-cyan-500/30 rounded-lg py-3 px-6 shadow-lg inline-block">
                            <span className="font-mono text-2xl font-bold tracking-widest text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
                              {getOcrDisplay(progress)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Post-processing completion display */}
                  {!isProcessing && progress === 100 && (
                    <div className="absolute inset-0 bg-slate-950/90 z-20 flex flex-col justify-between p-5 backdrop-blur-md overflow-y-auto">
                      <div className="space-y-4 my-auto">
                        {/* Title HUD header */}
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-2 text-cyan-400 text-xs font-mono border-b border-white/10 pb-2"
                        >
                          <Cpu className="w-4 h-4 animate-pulse" />
                          <span>AI SCAN COMPLETION telemetry — match 100%</span>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {/* Card 1: AI Detection */}
                          <motion.div
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.35, ease: 'easeOut' }}
                            className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3"
                          >
                            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">AI Detection</h3>
                            <div className="space-y-2.5">
                              <div className="flex justify-between items-center">
                                <span className="text-slate-400 text-xs font-medium">Violation</span>
                                <span className="text-xs font-bold text-red-400 bg-red-950/50 border border-red-500/20 px-2 py-0.5 rounded">No Helmet</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-slate-400 text-xs font-medium">Confidence</span>
                                <span className="text-xs font-bold text-green-400 bg-green-950/50 border border-green-500/20 px-2 py-0.5 rounded">98%</span>
                              </div>
                            </div>
                          </motion.div>

                          {/* Card 2: Vahan Registry */}
                          <motion.div
                            initial={{ opacity: 0, x: 15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3"
                          >
                            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Vahan Database</h3>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                                <span className="text-slate-400 text-[11px] font-medium">Vehicle Number</span>
                                <span className="font-mono text-xs font-bold text-white bg-white/10 px-1.5 py-0.5 rounded">{TARGET_PLATE}</span>
                              </div>
                              <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                                <span className="text-slate-400 text-[11px] font-medium">Owner Name</span>
                                <span className="text-[11px] font-semibold text-white">Rajesh Sharma</span>
                              </div>
                              <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                                <span className="text-slate-400 text-[11px] font-medium">Vehicle Type</span>
                                <span className="text-[11px] font-semibold text-white">Honda Activa 125</span>
                              </div>
                              <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                                <span className="text-slate-400 text-[11px] font-medium">Insurance Status</span>
                                <span className="inline-flex items-center text-[9px] uppercase font-bold bg-red-950/80 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded">
                                  Expired
                                </span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-slate-400 text-[11px] font-medium">PUC Status</span>
                                <span className="inline-flex items-center text-[9px] uppercase font-bold bg-red-950/80 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded">
                                  Expired
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.2 }}
                        className="flex gap-3 mt-4"
                      >
                        <button
                          onClick={resetCapture}
                          className="flex-1 py-2 border border-white/20 hover:border-white/40 rounded-lg text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                        >
                          Back
                        </button>
                        <button
                          onClick={() => {
                            setStep(1); // Advance to Step 1: Vehicle Details
                          }}
                          className="flex-1 py-2 bg-gov-accent hover:bg-blue-600 text-white rounded-lg text-xs font-bold transition-colors shadow-[0_0_12px_rgba(37,99,235,0.4)]"
                        >
                          Generate Challan
                        </button>
                      </motion.div>
                    </div>
                  )}

                  {/* Bottom details label */}
                  <div className="z-10 text-[10px] font-mono text-slate-400 flex justify-between bg-black/35 px-2.5 py-1 rounded backdrop-blur-sm border border-white/5">
                    <span>LENS: STEH-TELE-01</span>
                    <span>FOCUS: LOCK (14.2m)</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-center pt-2">
                  {!isFrozen ? (
                    <button
                      onClick={startCapture}
                      className="flex items-center gap-2.5 px-6 py-3 bg-gov-accent text-white rounded-lg text-sm font-bold hover:bg-blue-700 hover:shadow-lg transition-all"
                    >
                      <Camera className="w-4.5 h-4.5" />
                      Capture Violation
                    </button>
                  ) : (
                    progress < 100 && (
                      <div className="flex items-center gap-2 text-xs font-semibold text-gov-muted bg-gov-bg border border-gov-border rounded-lg px-4 py-2">
                        <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                        AI Telemetry Processing Frame...
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* STEP 1: Vehicle Details */}
            {step === 1 && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-gov-accent" />
                  <h2 className="text-sm font-semibold text-gov-primary">Verify Vahan Registration Details</h2>
                </div>

                {linkedRecord ? (
                  <div className="flex items-start gap-2.5 p-3.5 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800">
                    <Sparkles className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Vahan Registry Match Found</p>
                      <p className="mt-0.5 opacity-90">Telemetry scanner matched license plate and fetched registration credentials.</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5 p-3.5 bg-orange-50 border border-orange-200 rounded-lg text-xs text-orange-800">
                    <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Manual Record Creation</p>
                      <p className="mt-0.5 opacity-90">No active Vahan cache query matched. Please check input parameters.</p>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gov-muted mb-1.5">Plate Number</label>
                    <input
                      type="text"
                      value={form.plateNumber}
                      onChange={e => update('plateNumber', e.target.value)}
                      placeholder="e.g. DL-3C-AB-1234"
                      className="w-full border border-gov-border rounded-lg px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 bg-white text-gov-text transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gov-muted mb-1.5">Owner Name</label>
                    <input
                      type="text"
                      value={form.ownerName}
                      onChange={e => update('ownerName', e.target.value)}
                      placeholder="As registered in Vahan registry"
                      className="w-full border border-gov-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 bg-white text-gov-text transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gov-muted mb-1.5">Vehicle Model / Type</label>
                    <input
                      type="text"
                      value={form.vehicleType}
                      onChange={e => update('vehicleType', e.target.value)}
                      placeholder="e.g. Honda Activa 125"
                      className="w-full border border-gov-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 bg-white text-gov-text transition-all"
                    />
                  </div>
                </div>

                {/* Vahan Compliance Warnings */}
                {linkedRecord && (
                  <div className="pt-3 border-t border-gov-border space-y-2.5">
                    <p className="text-xs font-semibold text-gov-muted">National Registry Status Check</p>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className={`p-3 rounded-lg border flex flex-col gap-1 ${
                        linkedRecord.insuranceStatus === 'Valid'
                          ? 'bg-green-50/50 border-green-200 text-green-800'
                          : 'bg-red-50/50 border-red-200 text-red-800'
                      }`}>
                        <span className="text-[10px] uppercase font-bold text-gov-light">Third-Party Insurance</span>
                        <div className="flex items-center gap-1.5 text-xs font-bold mt-0.5">
                          {linkedRecord.insuranceStatus === 'Valid' ? (
                            <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                          )}
                          {linkedRecord.insuranceStatus}
                        </div>
                      </div>

                      <div className={`p-3 rounded-lg border flex flex-col gap-1 ${
                        linkedRecord.pucStatus === 'Valid'
                          ? 'bg-green-50/50 border-green-200 text-green-800'
                          : 'bg-red-50/50 border-red-200 text-red-800'
                      }`}>
                        <span className="text-[10px] uppercase font-bold text-gov-light">Pollution Under Control (PUC)</span>
                        <div className="flex items-center gap-1.5 text-xs font-bold mt-0.5">
                          {linkedRecord.pucStatus === 'Valid' ? (
                            <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                          )}
                          {linkedRecord.pucStatus}
                        </div>
                      </div>
                    </div>

                    {/* Expiry Warning Callout */}
                    {(linkedRecord.insuranceStatus !== 'Valid' || linkedRecord.pucStatus !== 'Valid') && (
                      <div className="p-3.5 bg-red-50 border border-red-100 rounded-lg text-xs text-red-800 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold">
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                          <span>Infraction Warning Detected</span>
                        </div>
                        <p className="opacity-95 leading-normal">
                          This vehicle registry lists expired compliance values: 
                          {linkedRecord.insuranceStatus !== 'Valid' && ' [Insurance Expired]'}
                          {linkedRecord.pucStatus !== 'Valid' && ' [PUC Expired]'}. 
                          You can generate specific challans to document these violations in the next step.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: Generate Challan */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-gov-warning" />
                    <h2 className="text-sm font-semibold text-gov-primary">Document Traffic Infraction</h2>
                  </div>
                  <span className="font-mono text-xs bg-navy-50 text-navy-800 font-bold px-2.5 py-1 rounded">
                    {form.plateNumber} · {form.ownerName}
                  </span>
                </div>

                {/* Violation Selector */}
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-gov-muted">Violation Category</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1 border border-gov-border rounded-lg p-2 bg-gov-bg">
                    {VIOLATION_TYPES.map(vt => (
                      <button
                        key={vt.type}
                        onClick={() => handleSelectViolation(vt)}
                        className={`flex items-center justify-between p-2.5 rounded-lg border text-xs text-left transition-all ${
                          form.violationType === vt.type
                            ? 'border-gov-accent bg-blue-50 text-gov-accent'
                            : 'border-gov-border bg-white hover:border-blue-200 hover:bg-gov-bg text-gov-text'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          {form.violationType === vt.type
                            ? <CheckCircle className="w-3.5 h-3.5 text-gov-accent flex-shrink-0" />
                            : <div className="w-3.5 h-3.5 rounded-full border-2 border-gov-border flex-shrink-0" />}
                          <span className="font-semibold truncate">{vt.type}</span>
                        </div>
                        <span className="font-bold text-gov-muted ml-1 flex-shrink-0">
                          ₹{vt.baseFine}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fine Summary & Speed */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gov-muted mb-1.5">Speed (km/h)</label>
                    <input
                      type="number"
                      value={form.speed}
                      onChange={e => update('speed', e.target.value)}
                      placeholder="Velocity reading if speeding"
                      className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 transition-all bg-white text-gov-text"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gov-muted mb-1.5">Calculated Penalty Fee</label>
                    <div className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-4 py-2 flex items-center justify-between">
                      <span className="text-xs text-slate-400">Total Fine:</span>
                      <span className="font-mono text-base font-black text-red-400">
                        ₹{form.fineAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs font-semibold text-gov-muted mb-1.5">Location Coordinate Ticker</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gov-light absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={form.location}
                      onChange={e => update('location', e.target.value)}
                      className="w-full border border-gov-border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 transition-all bg-white text-gov-text"
                    />
                  </div>
                </div>

                {/* Field Notes */}
                <div>
                  <label className="block text-xs font-semibold text-gov-muted mb-1.5">Incident Report Notes (Optional)</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={e => update('notes', e.target.value)}
                    placeholder="Describe environmental parameters, driver statement, or repeat history details..."
                    className="w-full border border-gov-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 transition-all resize-none bg-white text-gov-text"
                  />
                </div>
              </div>
            )}

            {/* STEP 3: Success */}
            {step === 3 && (
              <div className="space-y-6 text-center py-4">
                <div className="w-16 h-16 rounded-full bg-green-100 border border-green-200 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle className="w-9 h-9 text-gov-success animate-bounce" />
                </div>
                
                <div>
                  <h2 className="text-lg font-bold text-gov-primary">Challan Issued Successfully</h2>
                  <p className="text-xs text-gov-muted mt-1">
                    Record logged in registry cache and queued for Vahan SMS dispatch.
                  </p>
                </div>

                {/* Ticket Receipt panel */}
                <div className="bg-gov-bg border border-gov-border rounded-xl p-4 text-left max-w-sm mx-auto space-y-2.5 shadow-sm text-xs">
                  <div className="flex justify-between border-b border-gov-border/60 pb-2">
                    <span className="text-gov-muted uppercase font-bold text-[10px]">Challan Reference No.</span>
                    <span className="font-mono font-bold text-gov-primary">{form.challanNumber}</span>
                  </div>

                  {[
                    { label: 'Plate Number', value: form.plateNumber, mono: true },
                    { label: 'Registered Owner', value: form.ownerName },
                    { label: 'Infraction Type', value: form.violationType },
                    { label: 'Calculated Fine', value: `₹${form.fineAmount.toLocaleString('en-IN')}`, highlight: true },
                    { label: 'GPS Location', value: form.location },
                    { label: 'Issuing Officer ID', value: officer.badgeNumber }
                  ].map(row => (
                    <div key={row.label} className="flex justify-between items-center py-0.5">
                      <span className="text-gov-muted font-medium">{row.label}</span>
                      <span className={`font-semibold ${row.mono ? 'font-mono' : ''} ${row.highlight ? 'text-gov-danger font-bold text-sm' : 'text-gov-text'}`}>
                        {row.value || '—'}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Return actions */}
                <div className="flex gap-3 max-w-md mx-auto pt-2">
                  <button
                    onClick={() => {
                      setStep(0);
                      resetCapture();
                      setForm(f => ({
                        ...f,
                        plateNumber: '',
                        ownerName: '',
                        vehicleType: '',
                        violationType: '',
                        fineAmount: 0,
                        notes: '',
                        speed: '',
                        challanNumber: `CHN-${Date.now().toString().slice(-8)}`,
                      }));
                    }}
                    className="flex-1 py-2.5 border border-gov-border rounded-lg text-xs font-semibold text-gov-muted hover:bg-gov-bg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    New Scan
                  </button>
                  <button
                    onClick={() => onNavigate('recent-violations')}
                    className="flex-1 py-2.5 bg-gov-accent text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    View Recent List
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Wizard Footer Navigation controls (hidden on success step) */}
        {step < 3 && (
          <div className="flex justify-between items-center px-6 py-4 bg-gov-bg border-t border-gov-border">
            <button
              onClick={() => step > 0 && setStep(step - 1)}
              disabled={step === 0}
              className="px-4 py-2 border border-gov-border rounded-lg text-xs font-medium text-gov-muted hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Back
            </button>

            {step < 2 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canNext()}
                className="flex items-center gap-1.5 px-5 py-2 bg-gov-accent text-white rounded-lg text-xs font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
              >
                Continue
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canNext()}
                className="flex items-center gap-1.5 px-5 py-2 bg-gov-danger text-white rounded-lg text-xs font-bold hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
              >
                <CreditCard className="w-3.5 h-3.5" />
                Issue Challan
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
