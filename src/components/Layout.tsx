import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import type { OfficerProfile } from '../types';

interface LayoutProps {
  activePage: string;
  setActivePage: (page: string) => void;
  officer: OfficerProfile;
  setOfficer: React.Dispatch<React.SetStateAction<OfficerProfile>>;
  onSearch: (query: string) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activePage, setActivePage, officer, setOfficer, onSearch, children,
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen w-screen bg-gov-bg overflow-hidden font-sans">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
        <Topbar officer={officer} setOfficer={setOfficer} onSearch={onSearch} />

        <main className="flex-1 overflow-y-auto bg-gov-bg">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
