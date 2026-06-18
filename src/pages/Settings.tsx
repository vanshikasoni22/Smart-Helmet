import React, { useState } from 'react';
import {
  User, Shield, Bell, Wifi, Camera,
  Save, Info
} from 'lucide-react';
import type { OfficerProfile } from '../types';

interface SettingsProps {
  officer: OfficerProfile;
  setOfficer: React.Dispatch<React.SetStateAction<OfficerProfile>>;
}

const Section: React.FC<{ title: string; subtitle: string; icon: React.ReactNode; children: React.ReactNode }> = ({
  title, subtitle, icon, children,
}) => (
  <div className="gov-card">
    <div className="flex items-center gap-3 px-5 py-4 border-b border-gov-border bg-gov-bg rounded-t-lg">
      <div className="p-2 bg-blue-50 rounded-lg">{icon}</div>
      <div>
        <h2 className="text-sm font-semibold text-gov-primary">{title}</h2>
        <p className="text-xs text-gov-muted mt-0.5">{subtitle}</p>
      </div>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const Toggle: React.FC<{ label: string; sub?: string; value: boolean; onChange: (v: boolean) => void }> = ({
  label, sub, value, onChange,
}) => (
  <div className="flex items-center justify-between py-3 border-b border-gov-border last:border-b-0">
    <div>
      <p className="text-sm font-medium text-gov-text">{label}</p>
      {sub && <p className="text-xs text-gov-muted mt-0.5">{sub}</p>}
    </div>
    <button
      onClick={() => onChange(!value)}
      className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${value ? 'bg-gov-accent' : 'bg-gray-200'}`}
    >
      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  </div>
);

const Field: React.FC<{ label: string; value: string; onChange: (v: string) => void; type?: string; readOnly?: boolean }> = ({
  label, value, onChange, type = 'text', readOnly = false,
}) => (
  <div>
    <label className="block text-xs font-semibold text-gov-muted mb-1.5">{label}</label>
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      readOnly={readOnly}
      className={`w-full border border-gov-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 transition-all ${readOnly ? 'bg-gov-bg text-gov-muted cursor-not-allowed' : 'bg-white text-gov-text'}`}
    />
  </div>
);

export const Settings: React.FC<SettingsProps> = ({ officer, setOfficer }) => {
  const [saved, setSaved] = useState(false);

  const [notifications, setNotifications] = useState({
    violations: true, systemAlerts: true, challansDelivered: true, shiftReminder: false,
  });
  const [camera, setCamera] = useState({
    autoCapture: true, hdRecording: true, nightMode: false, overlayHUD: true,
  });
  const [system, setSystem] = useState({
    autoSync: true, offlineMode: false, debugLogs: false,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-6 space-y-5 overflow-y-auto h-[calc(100vh-64px)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gov-primary">System Settings</h1>
          <p className="text-sm text-gov-muted mt-0.5">Configure helmet system, officer profile and preferences</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            saved
              ? 'bg-green-50 border border-green-200 text-gov-success'
              : 'bg-gov-accent hover:bg-blue-700 text-white'
          }`}
        >
          <Save className="w-4 h-4" />
          {saved ? 'Settings Saved ✓' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Officer Profile */}
        <Section
          title="Officer Profile"
          subtitle="Personal identification and assignment details"
          icon={<User className="w-4 h-4 text-gov-accent" />}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4 mb-5 p-3 bg-navy-900 rounded-lg">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-bold text-white text-sm">{officer.name}</p>
                <p className="text-blue-300 text-xs">{officer.rank} · {officer.badgeNumber}</p>
                <p className="text-blue-400 text-[11px] mt-0.5">{officer.department}</p>
              </div>
            </div>
            <Field label="Full Name" value={officer.name} onChange={v => setOfficer(o => ({ ...o, name: v }))} />
            <Field label="Badge Number" value={officer.badgeNumber} onChange={() => {}} readOnly />
            <Field label="Rank" value={officer.rank} onChange={v => setOfficer(o => ({ ...o, rank: v }))} />
            <Field label="Department" value={officer.department} onChange={v => setOfficer(o => ({ ...o, department: v }))} />
            <Field label="Region Code" value={officer.regionCode} onChange={() => {}} readOnly />
          </div>
        </Section>

        {/* Notifications */}
        <Section
          title="Notification Preferences"
          subtitle="Choose what triggers alerts on your device"
          icon={<Bell className="w-4 h-4 text-gov-accent" />}
        >
          <Toggle
            label="Violation Alerts"
            sub="Push alert on every new detection"
            value={notifications.violations}
            onChange={v => setNotifications(n => ({ ...n, violations: v }))}
          />
          <Toggle
            label="System Alerts"
            sub="Battery low, GPS lost, connectivity"
            value={notifications.systemAlerts}
            onChange={v => setNotifications(n => ({ ...n, systemAlerts: v }))}
          />
          <Toggle
            label="Challan Delivery Confirmation"
            sub="Notify when e-challan is dispatched"
            value={notifications.challansDelivered}
            onChange={v => setNotifications(n => ({ ...n, challansDelivered: v }))}
          />
          <Toggle
            label="Shift Reminder"
            sub="Alert 15 mins before duty ends"
            value={notifications.shiftReminder}
            onChange={v => setNotifications(n => ({ ...n, shiftReminder: v }))}
          />
        </Section>

        {/* Camera */}
        <Section
          title="Helmet Camera Settings"
          subtitle="Configure the edge-AI camera module"
          icon={<Camera className="w-4 h-4 text-gov-accent" />}
        >
          <Toggle
            label="Auto Capture on Detection"
            sub="Automatically snap when plate is locked"
            value={camera.autoCapture}
            onChange={v => setCamera(c => ({ ...c, autoCapture: v }))}
          />
          <Toggle
            label="HD Recording (1080p)"
            sub="Higher quality, more battery usage"
            value={camera.hdRecording}
            onChange={v => setCamera(c => ({ ...c, hdRecording: v }))}
          />
          <Toggle
            label="Low-Light / Night Mode"
            sub="Enhanced IR processing after sunset"
            value={camera.nightMode}
            onChange={v => setCamera(c => ({ ...c, nightMode: v }))}
          />
          <Toggle
            label="HUD Overlay"
            sub="Display plate info in viewfinder"
            value={camera.overlayHUD}
            onChange={v => setCamera(c => ({ ...c, overlayHUD: v }))}
          />
        </Section>

        {/* System */}
        <Section
          title="System & Connectivity"
          subtitle="Data sync and edge processing options"
          icon={<Wifi className="w-4 h-4 text-gov-accent" />}
        >
          <Toggle
            label="Auto-Sync to Central Server"
            sub="Sync challan data every 5 minutes"
            value={system.autoSync}
            onChange={v => setSystem(s => ({ ...s, autoSync: v }))}
          />
          <Toggle
            label="Offline Mode"
            sub="Store locally when no network available"
            value={system.offlineMode}
            onChange={v => setSystem(s => ({ ...s, offlineMode: v }))}
          />
          <Toggle
            label="Debug / Diagnostic Logs"
            sub="Verbose logging for IT troubleshooting"
            value={system.debugLogs}
            onChange={v => setSystem(s => ({ ...s, debugLogs: v }))}
          />

          <div className="mt-4 pt-4 border-t border-gov-border space-y-2">
            {[
              { label: 'Firmware Version', value: 'v2.4.9-edge' },
              { label: 'Last Sync', value: 'Today 13:10 IST' },
              { label: 'Device ID', value: 'HWKEYE-TX9087' },
            ].map(row => (
              <div key={row.label} className="flex justify-between text-xs">
                <span className="text-gov-muted">{row.label}</span>
                <span className="font-mono font-medium text-gov-text">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex gap-2 text-xs text-blue-800">
            <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
            This device is registered under MoRTH STEH IoT Program — Batch 2025-B.
          </div>
        </Section>
      </div>
    </div>
  );
};
