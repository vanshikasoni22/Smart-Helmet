import React, { useState, useEffect } from 'react';
import {
  Search, Bell, MapPin, Clock, Battery,
  Cpu, User, LogOut, ChevronDown, Shield
} from 'lucide-react';
import type { OfficerProfile } from '../types';

interface TopbarProps {
  officer: OfficerProfile;
  setOfficer: React.Dispatch<React.SetStateAction<OfficerProfile>>;
  onSearch: (query: string) => void;
}

export const Topbar: React.FC<TopbarProps> = ({ officer, onSearch }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchVal(e.target.value);
    onSearch(e.target.value);
  };

  const batteryColor =
    officer.batteryLevel > 50 ? 'text-gov-success' :
    officer.batteryLevel > 20 ? 'text-gov-warning' : 'text-gov-danger';

  return (
    <header className="h-16 bg-white border-b border-gov-border px-6 flex items-center justify-between z-20 flex-shrink-0">
      {/* Left: Search */}
      <div className="relative w-72">
        <Search className="w-4 h-4 text-gov-light absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchVal}
          onChange={handleSearch}
          placeholder="Search plate, owner, challan…"
          className="w-full bg-gov-bg border border-gov-border rounded-lg pl-9 pr-4 py-2 text-sm text-gov-text placeholder-gov-light focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 transition-all"
        />
      </div>

      {/* Right: telemetry strip + profile */}
      <div className="flex items-center gap-4">
        {/* System status strip */}
        <div className="hidden lg:flex items-center gap-3 bg-gov-bg border border-gov-border rounded-lg px-3 py-1.5 text-xs text-gov-muted">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gov-accent" />
            {officer.gpsCoordinates.lat.toFixed(4)}°N, {officer.gpsCoordinates.lng.toFixed(4)}°E
          </span>
          <span className="w-px h-4 bg-gov-border" />
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-gov-accent" />
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
          </span>
          <span className="w-px h-4 bg-gov-border" />
          <span className="flex items-center gap-1.5">
            <Battery className={`w-3.5 h-3.5 ${batteryColor}`} />
            <span className={batteryColor}>{officer.batteryLevel}%</span>
          </span>
          <span className="w-px h-4 bg-gov-border" />
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-gov-success" />
            <span className="text-gov-success font-medium">AI Active</span>
          </span>
        </div>

        {/* Date */}
        <div className="hidden md:block text-xs text-gov-muted font-medium">
          {currentTime.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-gov-bg border border-transparent hover:border-gov-border transition-colors">
          <Bell className="w-4.5 h-4.5 text-gov-muted" style={{ width: 18, height: 18 }} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gov-danger border-2 border-white" />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-lg border border-gov-border hover:bg-gov-bg transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-semibold text-gov-text leading-tight">{officer.name}</p>
              <p className="text-[10px] text-gov-muted">{officer.badgeNumber}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-gov-light" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-60 rounded-xl bg-white border border-gov-border shadow-modal z-50 overflow-hidden">
              <div className="bg-navy-900 px-4 py-3">
                <p className="text-xs font-bold text-white">{officer.name}</p>
                <p className="text-[10px] text-navy-300 mt-0.5">{officer.rank}</p>
              </div>
              <div className="p-2">
                <div className="px-3 py-2 text-xs text-gov-muted border-b border-gov-border mb-1">
                  <p>{officer.department}</p>
                  <p className="mt-0.5">Region: <span className="font-medium text-gov-text">{officer.regionCode}</span></p>
                </div>
                <button
                  onClick={() => setProfileOpen(false)}
                  className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gov-bg rounded-lg text-xs text-gov-muted transition-colors"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>View Profile</span>
                </button>
                <button
                  onClick={() => setProfileOpen(false)}
                  className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-red-50 rounded-lg text-xs text-gov-danger transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>End Duty Shift</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
