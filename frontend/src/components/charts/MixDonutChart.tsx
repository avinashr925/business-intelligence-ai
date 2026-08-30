import React, { useState } from 'react';

export interface DonutSegment {
  id: string;
  label: string;
  value: number;
  pct: number;
  colorStart: string;
  colorEnd: string;
}

interface MixDonutChartProps {
  title?: string;
  centerLabel?: string;
  centerValue?: string;
  segments: DonutSegment[];
  selectedSegmentId?: string | null;
  onSelectSegment?: (id: string) => void;
  size?: number;
}

export const MixDonutChart: React.FC<MixDonutChartProps> = ({
  title = 'Mix Composition',
  centerLabel = 'Total',
  centerValue = '100%',
  segments,
  selectedSegmentId,
  onSelectSegment,
  size = 180
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (!segments || segments.length === 0) {
    return (
      <div className="h-44 flex items-center justify-center text-xs text-[#696077] font-mono">
        No composition telemetry
      </div>
    );
  }

  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  // Calculate cumulative offsets
  let accumulatedAngle = -90; // Start at 12 o'clock

  const activeSegment = segments.find(s => s.id === (hoveredId || selectedSegmentId));

  return (
    <div className="flex flex-col items-center space-y-4 select-none">
      {title && (
        <span className="text-xs font-bold uppercase tracking-wider text-[#696077] font-mono self-start">
          {title}
        </span>
      )}

      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
          <defs>
            {segments.map((seg, i) => (
              <linearGradient
                key={seg.id}
                id={`donut-grad-${seg.id}`}
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor={seg.colorStart} />
                <stop offset="100%" stopColor={seg.colorEnd} />
              </linearGradient>
            ))}
          </defs>

          {/* Background circle track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#EEE4F9"
            strokeWidth={strokeWidth}
          />

          {/* Segment Arcs */}
          {segments.map((seg) => {
            const isHovered = hoveredId === seg.id;
            const isSelected = selectedSegmentId === seg.id;
            const strokeDasharray = `${(seg.pct / 100) * circumference} ${circumference}`;
            const transform = `rotate(${accumulatedAngle} ${center} ${center})`;
            accumulatedAngle += (seg.pct / 100) * 360;

            return (
              <circle
                key={seg.id}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={`url(#donut-grad-${seg.id})`}
                strokeWidth={isHovered || isSelected ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={0}
                transform={transform}
                strokeLinecap="round"
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredId(seg.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectSegment?.(seg.id)}
              />
            );
          })}
        </svg>

        {/* Center Text Circle */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none p-4">
          <span className="text-[10px] uppercase font-mono text-[#696077] truncate max-w-[85px] block font-semibold">
            {activeSegment ? activeSegment.label : centerLabel}
          </span>
          <span className="text-sm font-bold font-mono text-[#261F33] tracking-tight block">
            {activeSegment && activeSegment.pct != null ? `${activeSegment.pct.toFixed(1)}%` : centerValue}
          </span>
        </div>
      </div>

      {/* Interactive Legend */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 w-full text-xs pt-2 border-t border-[#E9E0F2]">
        {segments.map((seg) => {
          const isSelected = selectedSegmentId === seg.id;
          const isHovered = hoveredId === seg.id;

          return (
            <button
              key={seg.id}
              onClick={() => onSelectSegment?.(seg.id)}
              onMouseEnter={() => setHoveredId(seg.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`flex items-center justify-between p-1.5 rounded-xl border text-left transition-all ${
                isSelected || isHovered
                  ? 'bg-[#EEE4F9] border-[#894FBE] text-[#67379C]'
                  : 'bg-transparent border-transparent text-[#696077] hover:bg-[#F9F7FC]'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: `linear-gradient(135deg, ${seg.colorStart}, ${seg.colorEnd})` }}
                />
                <span className="truncate text-[11px] font-medium">{seg.label}</span>
              </div>
              <span className="font-mono text-[11px] font-bold text-[#261F33] ml-1">
                {seg.pct != null ? `${seg.pct.toFixed(0)}%` : ''}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
