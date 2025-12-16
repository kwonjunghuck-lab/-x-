import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Cell
} from 'recharts';

const efficacyData = [
  { name: '광채', baseline: 100, improvement: 108.17 },
  { name: '보습', baseline: 100, improvement: 144.58 },
];

const personaData = [
  { subject: '논리', A: 95, fullMark: 100 },
  { subject: '운동', A: 98, fullMark: 100 },
  { subject: '효율', A: 90, fullMark: 100 },
  { subject: '감각', A: 85, fullMark: 100 },
  { subject: '진정성', A: 92, fullMark: 100 },
];

export const EfficacyChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={efficacyData}
        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        barSize={32}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} 
            dy={5}
        />
        <YAxis hide />
        <Tooltip 
          cursor={{fill: '#f1f5f9'}}
          contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 'bold'}}
        />
        <Bar dataKey="baseline" stackId="a" fill="#cbd5e1" radius={[0, 0, 4, 4]} />
        <Bar dataKey="improvement" stackId="a" radius={[4, 4, 0, 0]}>
             {efficacyData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? '#4f46e5' : '#4f46e5'} fillOpacity={index === 0 ? 0.8 : 1} />
              ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export const PersonaRadarChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={personaData}>
        <PolarGrid stroke="#e2e8f0" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
        <Radar
          name="Synergy"
          dataKey="A"
          stroke="#8b5cf6"
          strokeWidth={2.5}
          fill="#8b5cf6"
          fillOpacity={0.2}
        />
        <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px'}} />
      </RadarChart>
    </ResponsiveContainer>
  );
};