import React from 'react';
import { Shield, Briefcase, Truck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const RoleBadge: React.FC = () => {
  const { currentRole, currentUser } = useAuth();

  const roleIcons = {
    'CEO': <Shield className="w-3.5 h-3.5 text-[#67379C]" />,
    'Marketing Manager': <Briefcase className="w-3.5 h-3.5 text-[#4676BE]" />,
    'Operations Manager': <Truck className="w-3.5 h-3.5 text-[#D6802B]" />
  };

  const roleColors = {
    'CEO': 'bg-[#EEE4F9] border-[#D8CBE5] text-[#67379C]',
    'Marketing Manager': 'bg-[#EEF4FC] border-[#C2DBF7] text-[#4676BE]',
    'Operations Manager': 'bg-[#FDF3E9] border-[#F5D4B5] text-[#D6802B]'
  };

  return (
    <div className={`hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-2xl border ${roleColors[currentRole]} text-xs font-sans`}>
      <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center border border-[#D8CBE5] shadow-subtle">
        {roleIcons[currentRole]}
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-[#261F33] leading-tight text-[11px]">{currentRole}</span>
        <span className="text-[10px] text-[#696077] font-mono">{currentUser.full_name}</span>
      </div>
    </div>
  );
};
