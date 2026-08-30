import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'violet' | 'lavender' | 'success' | 'warning' | 'danger' | 'info' | 'default';
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  className = ''
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'violet':
        return 'bg-[#EEE4F9] text-[#67379C] border-[#D8CBE5] font-semibold';
      case 'lavender':
        return 'bg-[#F5EEFC] text-[#894FBE] border-[#E2D4F2] font-semibold';
      case 'success':
        return 'bg-[#EBF7F1] text-[#359769] border-[#B8E5CF] font-semibold';
      case 'warning':
        return 'bg-[#FDF3E9] text-[#D6802B] border-[#F5D4B5] font-semibold';
      case 'danger':
        return 'bg-[#FDEEEF] text-[#CD495B] border-[#F7C2C9] font-semibold';
      case 'info':
        return 'bg-[#EEF4FC] text-[#4676BE] border-[#C2DBF7] font-semibold';
      default:
        return 'bg-[#F9F7FC] text-[#696077] border-[#D8CBE5] font-medium';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'text-[10px] px-2 py-0.5';
      case 'md':
        return 'text-xs px-3 py-1.5';
      default:
        return 'text-[11px] px-2.5 py-1';
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-mono tracking-tight transition-colors ${getVariantStyles()} ${getSizeStyles()} ${className}`}
    >
      {children}
    </span>
  );
};
