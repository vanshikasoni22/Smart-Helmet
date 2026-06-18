import React from 'react';

interface SkeletonProps {
  type: 'card' | 'chart' | 'table' | 'feed';
}

export const LoadingSkeleton: React.FC<SkeletonProps> = ({ type }) => {
  if (type === 'card') {
    return (
      <div className="glass-panel border border-slate-800 p-6 rounded-xl animate-pulse flex flex-col justify-between h-32">
        <div className="flex justify-between items-center">
          <div className="h-4 bg-slate-800 rounded w-1/3"></div>
          <div className="h-8 w-8 bg-slate-800 rounded-full"></div>
        </div>
        <div className="h-8 bg-slate-800 rounded w-1/2 mt-4"></div>
        <div className="h-3 bg-slate-800 rounded w-2/3 mt-2"></div>
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="glass-panel border border-slate-800 p-6 rounded-xl animate-pulse h-80 flex flex-col justify-between">
        <div className="h-5 bg-slate-800 rounded w-1/4 mb-4"></div>
        <div className="flex-1 w-full bg-slate-900/40 rounded flex items-end justify-between p-4 space-x-2">
          <div className="w-full bg-slate-800 rounded-t h-1/3"></div>
          <div className="w-full bg-slate-800 rounded-t h-1/2"></div>
          <div className="w-full bg-slate-800 rounded-t h-2/3"></div>
          <div className="w-full bg-slate-800 rounded-t h-2/5"></div>
          <div className="w-full bg-slate-800 rounded-t h-4/5"></div>
          <div className="w-full bg-slate-800 rounded-t h-3/5"></div>
        </div>
      </div>
    );
  }

  if (type === 'table') {
    return (
      <div className="glass-panel border border-slate-800 p-6 rounded-xl animate-pulse">
        <div className="flex justify-between items-center mb-6">
          <div className="h-6 bg-slate-800 rounded w-1/5"></div>
          <div className="h-10 bg-slate-800 rounded w-1/3"></div>
        </div>
        <div className="space-y-4">
          <div className="h-10 bg-slate-800 rounded w-full"></div>
          <div className="h-12 bg-slate-900/50 rounded w-full"></div>
          <div className="h-12 bg-slate-900/50 rounded w-full"></div>
          <div className="h-12 bg-slate-900/50 rounded w-full"></div>
          <div className="h-12 bg-slate-900/50 rounded w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel border border-slate-800 p-6 rounded-xl animate-pulse space-y-4">
      <div className="h-5 bg-slate-800 rounded w-1/3 mb-4"></div>
      <div className="flex items-center space-x-3">
        <div className="h-8 w-8 bg-slate-800 rounded-full"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-slate-800 rounded w-3/4"></div>
          <div className="h-3 bg-slate-800 rounded w-1/2"></div>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <div className="h-8 w-8 bg-slate-800 rounded-full"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-slate-800 rounded w-2/3"></div>
          <div className="h-3 bg-slate-800 rounded w-1/3"></div>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <div className="h-8 w-8 bg-slate-800 rounded-full"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-slate-800 rounded w-5/6"></div>
          <div className="h-3 bg-slate-800 rounded w-1/2"></div>
        </div>
      </div>
    </div>
  );
};
