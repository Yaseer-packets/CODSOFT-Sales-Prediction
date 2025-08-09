import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface Props {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
  description: string;
}

const MetricsCard: React.FC<Props> = ({ title, value, icon: Icon, color, description }) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg bg-gradient-to-r ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">{value}</div>
          <div className="text-xs text-purple-300">{description}</div>
        </div>
      </div>
      <h3 className="text-purple-200 font-medium">{title}</h3>
    </div>
  );
};

export default MetricsCard;