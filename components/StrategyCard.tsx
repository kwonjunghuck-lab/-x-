import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StrategyCardProps {
  title: string;
  subtitle: string;
  description: string;
  Icon: LucideIcon;
  colorClass: string;
}

export const StrategyCard: React.FC<StrategyCardProps> = ({ title, subtitle, description, Icon, colorClass }) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm h-full flex flex-col hover:border-slate-300 transition-colors">
      <div className={`${colorClass} mb-4`}>
        <div className="p-3 rounded-xl bg-opacity-10 inline-block bg-current">
          <Icon size={28} />
        </div>
      </div>
      <h4 className="text-xl font-bold text-slate-800 mb-1">{title}</h4>
      <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">{subtitle}</p>
      <p className="text-slate-600 leading-relaxed flex-grow">{description}</p>
    </div>
  );
};