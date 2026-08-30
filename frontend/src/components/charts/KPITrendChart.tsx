import React from 'react';

interface KPITrendChartProps {
  data: number[];
  height?: number;
  color?: string;
  isCurrency?: boolean;
}

export const KPITrendChart: React.FC<KPITrendChartProps> = ({
  data,
  height = 160,
  color = '#67379C',
  isCurrency = false
}) => {
  if (!data || data.length === 0) {
    return <div className="text-xs text-[#696077] text-center py-4 font-mono">No trend telemetry</div>;
  }

  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);
  const range = maxVal - minVal || 1;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * 300;
      const y = height - 20 - ((val - minVal) / range) * (height - 40);
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `0,${height} ${points} 300,${height}`;
  const cleanColor = color.replace(/[^a-zA-Z0-9]/g, '');

  return (
    <div className="w-full relative">
      <svg viewBox={`0 0 300 ${height}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id={`grad-${cleanColor}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#67379C" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#EEE4F9" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Background Grid Lines in lavender */}
        <line x1="0" y1={height - 20} x2="300" y2={height - 20} stroke="#E9E0F2" strokeDasharray="3 3" />
        <line x1="0" y1={height / 2} x2="300" y2={height / 2} stroke="#E9E0F2" strokeDasharray="3 3" />
        <line x1="0" y1="20" x2="300" y2="20" stroke="#E9E0F2" strokeDasharray="3 3" />

        {/* Gradient Fill Area */}
        <polygon points={areaPoints} fill={`url(#grad-${cleanColor})`} />

        {/* Trend Line */}
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data Circles */}
        {data.map((val, idx) => {
          const x = (idx / (data.length - 1)) * 300;
          const y = height - 20 - ((val - minVal) / range) * (height - 40);
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r="3.5"
              fill="#FFFFFF"
              stroke={color}
              strokeWidth="2"
              className="hover:r-5 transition-all cursor-pointer"
            />
          );
        })}
      </svg>

      <div className="flex items-center justify-between text-[10px] text-[#696077] font-mono mt-1">
        <span>7d Baseline</span>
        <span>Mid-Period</span>
        <span className="text-[#67379C] font-semibold">Today</span>
      </div>
    </div>
  );
};
