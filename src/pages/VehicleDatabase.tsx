import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Car, CheckCircle,
  AlertTriangle, FileText, Eye
} from 'lucide-react';
import type { Vehicle } from '../types';
import { VEHICLES } from '../data/mockData';

export const VehicleDatabase: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<Vehicle | null>(null);

  const filters = ['All', 'Two-Wheeler', 'Car', 'Heavy Vehicle', 'Expired Insurance', 'Expired PUC'];

  const filtered = VEHICLES.filter(v => {
    const q = search.toLowerCase();
    const matchSearch = !q || v.plateNumber.toLowerCase().includes(q) || v.ownerName.toLowerCase().includes(q);
    const matchFilter =
      filter === 'All'               ? true :
      filter === 'Expired Insurance' ? v.insuranceStatus !== 'Valid' :
      filter === 'Expired PUC'       ? v.pucStatus !== 'Valid' :
                                       v.vehicleType === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6 flex gap-5 h-[calc(100vh-64px)] overflow-hidden">
      {/* Left pane */}
      <div className="flex-1 flex flex-col min-w-0 gap-4">
        {/* Header */}
        <div className="flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="text-xl font-bold text-gov-primary">Vehicle Registry</h1>
            <p className="text-sm text-gov-muted mt-0.5">Vahan-linked records — Zone 5 NCR</p>
          </div>
          <span className="text-xs bg-blue-50 border border-blue-200 text-gov-accent font-semibold px-3 py-1.5 rounded-full">
            {VEHICLES.length.toLocaleString()} records
          </span>
        </div>

        {/* Search + Filters */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gov-light absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search plate number or owner name…"
              className="w-full bg-white border border-gov-border rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 transition-all"
            />
          </div>
        </div>

        <div className="flex gap-2 flex-wrap flex-shrink-0">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                filter === f
                  ? 'bg-gov-accent border-gov-accent text-white'
                  : 'bg-white border-gov-border text-gov-muted hover:border-blue-200 hover:text-gov-accent'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="gov-card overflow-hidden flex-1 min-h-0 flex flex-col">
          <div className="overflow-y-auto flex-1">
            <table className="w-full gov-table text-sm">
              <thead>
                <tr className="border-b border-gov-border">
                  {['Plate Number', 'Owner', 'Type', 'Insurance', 'PUC', 'Actions'].map(h => (
                    <th
                      key={h}
                      className="text-left text-[11px] font-semibold text-gov-muted px-4 py-3 bg-gov-bg uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((v, i) => (
                  <motion.tr
                    key={v.plateNumber}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => setSelected(v)}
                    className={`border-b border-gov-border cursor-pointer transition-colors ${selected?.plateNumber === v.plateNumber ? 'bg-blue-50 border-l-2 border-l-gov-accent' : ''}`}
                  >
                    <td className="px-4 py-3 font-mono font-semibold text-gov-primary">{v.plateNumber}</td>
                    <td className="px-4 py-3 text-gov-text">{v.ownerName}</td>
                    <td className="px-4 py-3 text-gov-muted text-xs">{v.vehicleType}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded border ${
                        v.insuranceStatus === 'Valid'
                          ? 'bg-green-50 text-gov-success border-green-200'
                          : 'bg-red-50 text-gov-danger border-red-200'
                      }`}>
                        {v.insuranceStatus === 'Valid'
                          ? <CheckCircle className="w-3 h-3" />
                          : <AlertTriangle className="w-3 h-3" />}
                        {v.insuranceStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded border ${
                        v.pucStatus === 'Valid'
                          ? 'bg-green-50 text-gov-success border-green-200'
                          : 'bg-orange-50 text-gov-warning border-orange-200'
                      }`}>
                        {v.pucStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={e => { e.stopPropagation(); setSelected(v); }}
                        className="text-gov-accent text-xs font-semibold hover:underline flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </button>
                    </td>
                  </motion.tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center text-gov-muted text-sm py-16">
                      No records match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2.5 border-t border-gov-border bg-gov-bg flex justify-between items-center text-xs text-gov-muted flex-shrink-0">
            <span>Showing {filtered.length} of {VEHICLES.length} records</span>
            <span>Source: MoRTH Vahan 4.0 · Updated: Today 06:00 IST</span>
          </div>
        </div>
      </div>

      {/* Right: Detail pane */}
      {selected && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-72 flex-shrink-0 gov-card p-5 flex flex-col gap-4 overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-gov-primary">Vehicle Details</h2>
            <button onClick={() => setSelected(null)} className="text-gov-light hover:text-gov-muted text-lg">×</button>
          </div>

          <div className="bg-navy-900 rounded-lg p-4 text-center">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-3">
              <Car className="w-7 h-7 text-white" />
            </div>
            <p className="font-black font-mono text-xl text-white tracking-widest">{selected.plateNumber}</p>
            <p className="text-blue-300 text-xs mt-1">{selected.vehicleType}</p>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Owner', value: selected.ownerName },
              { label: 'Registered', value: new Date(selected.registeredDate).toLocaleDateString('en-IN') },
              { label: 'Insurance', value: selected.insuranceStatus, expiry: selected.insuranceExpiry },
              { label: 'PUC', value: selected.pucStatus, expiry: selected.pucExpiry },
            ].map(row => (
              <div key={row.label} className="flex flex-col gap-0.5">
                <p className="text-[10px] font-semibold text-gov-light uppercase tracking-wide">{row.label}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gov-text">{row.value}</p>
                  {row.expiry && (
                    <span className="text-xs text-gov-muted">{new Date(row.expiry).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-gov-border space-y-2">
            <button className="w-full py-2.5 bg-gov-accent text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
              <FileText className="w-4 h-4" />
              Issue Challan
            </button>
            <button className="w-full py-2 border border-gov-border rounded-lg text-sm text-gov-muted hover:bg-gov-bg transition-colors">
              View Challan History
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
