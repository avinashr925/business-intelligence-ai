import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  accent?: 'violet' | 'lavender' | 'success' | 'warning' | 'danger' | 'info' | 'none';
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  accent = 'none',
  hoverable = false
}) => {
  const getAccentClass = () => {
    switch (accent) {
      case 'violet':
        return 'border-l-4 border-l-[#67379C]';
      case 'lavender':
        return 'border-l-4 border-l-[#894FBE]';
      case 'success':
        return 'border-l-4 border-l-[#359769]';
      case 'warning':
        return 'border-l-4 border-l-[#D6802B]';
      case 'danger':
        return 'border-l-4 border-l-[#CD495B]';
      case 'info':
        return 'border-l-4 border-l-[#4676BE]';
      default:
        return '';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl sm:rounded-3xl border border-[#D8CBE5] p-5 sm:p-7 shadow-card ${
        hoverable ? 'card-hover-effect cursor-pointer' : ''
      } ${getAccentClass()} ${className}`}
    >
      {children}
    </div>
  );
};
