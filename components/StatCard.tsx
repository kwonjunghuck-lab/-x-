import React from 'react';
import { ArrowUp, Activity } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  description: string;
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, change, description, icon }) => {
  return (
    <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 transition-all hover:bg-white hover:shadow-md hover:border-slate-200 group">
      <div className="flex justify-between items-start mb-2">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider group-hover:text-slate-700">{title}</p>
        <div className="p-1.5 bg-white rounded-lg text-slate-400 border border-slate-100 group-hover:border-emerald-100 group-hover:text-emerald-500 transition-colors">
          {icon || <Activity size={16} />}
        </div>
      </div>
      <div className="flex items-baseline gap-2 mb-3">
         <h3 className="text-3xl font-black text-slate-800 tracking-tight">{value}</h3>
         <span className="flex items-center text-emerald-600 text-xs font-bold bg-emerald-100 px-1.5 py-0.5 rounded">
          <ArrowUp size={12} className="mr-0.5 stroke-[3]" />
          {change}
        </span>
      </div>
      <p className="text-slate-500 text-sm leading-snug font-medium">{description}</p>
    </div>
  );
};