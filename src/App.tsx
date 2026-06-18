import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { LiveDetection } from './pages/LiveDetection';
import { CaptureViolation } from './pages/CaptureViolation';
import { VehicleDatabase } from './pages/VehicleDatabase';
import { AIAnalytics } from './pages/AIAnalytics';
import { RecentViolations } from './pages/RecentViolations';
import { Settings } from './pages/Settings';
import {
  INITIAL_OFFICER,
  INITIAL_VIOLATIONS,
  INITIAL_LOGS,
} from './data/mockData';
import type { OfficerProfile, Violation, Vehicle } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [officer, setOfficer] = useState<OfficerProfile>(INITIAL_OFFICER);
  const [violations, setViolations] = useState<Violation[]>(INITIAL_VIOLATIONS);
  const [logs] = useState(INITIAL_LOGS);

  // Pre-filled vehicle from live detection → capture violation
  const [pendingVehicle, setPendingVehicle] = useState<Vehicle | null>(null);

  const handleCaptureTrigger = (vehicle: Vehicle, speed: number) => {
    setPendingVehicle(vehicle);
    setActivePage('capture-violation');
    // Inject speed into pending vehicle for the wizard
    setPendingVehicle({ ...vehicle, _speed: speed } as any);
  };

  const handleViolationSubmit = (v: Violation) => {
    setViolations(prev => [v, ...prev]);
    setPendingVehicle(null);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <Dashboard
            violations={violations}
            logs={logs}
            onNavigate={setActivePage}
          />
        );
      case 'live-detection':
        return (
          <LiveDetection
            onCaptureTrigger={handleCaptureTrigger}
            gpsCoordinates={officer.gpsCoordinates}
            batteryLevel={officer.batteryLevel}
          />
        );
      case 'capture-violation':
        return (
          <CaptureViolation
            officer={officer}
            prefilledVehicle={pendingVehicle}
            onSubmit={handleViolationSubmit}
            onNavigate={setActivePage}
          />
        );
      case 'vehicle-database':
        return <VehicleDatabase />;
      case 'ai-analytics':
        return <AIAnalytics />;
      case 'recent-violations':
        return <RecentViolations violations={violations} />;
      case 'settings':
        return <Settings officer={officer} setOfficer={setOfficer} />;
      default:
        return (
          <Dashboard
            violations={violations}
            logs={logs}
            onNavigate={setActivePage}
          />
        );
    }
  };

  return (
    <Layout
      activePage={activePage}
      setActivePage={setActivePage}
      officer={officer}
      setOfficer={setOfficer}
      onSearch={(q) => console.log('Search:', q)}
    >
      {renderPage()}
    </Layout>
  );
};

export default App;
