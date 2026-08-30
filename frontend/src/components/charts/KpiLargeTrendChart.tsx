import React, { useState } from 'react';

interface KpiLargeTrendChartProps {
  data: number[];
  height?: number;
  color?: string;
  gradientId?: string;
  isCurrency?: boolean;
  unitSuffix?: string;
  labels?: string[];
}

export const KpiLargeTrendChart: React.FC<KpiLargeTrendChartProps> = ({
  data,
  height = 240,
  color = '#67379C',
  gradientId = 'kpi-main-grad',
  isCurrency = false,
  unitSuffix = '',
  labels
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-xs text-[#696077] font-mono">
        No trend series telemetry available
      </div>
    );
  }

  const defaultLabels = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Today'];
  const chartLabels = labels || (data.length === 7 ? defaultLabels : data.map((_, i) => `T-${data.length - 1 - i}d`));

  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);
  const paddingY = (maxVal - minVal) * 0.15 || (maxVal * 0.05) || 1;
  const effectiveMin = Math.max(0, minVal - paddingY);
  const effectiveMax = maxVal + paddingY;
  const range = effectiveMax - effectiveMin || 1;

  const viewBoxWidth = 600;
  const viewBoxHeight = height;
  const padLeft = 20;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 30;
  const plotWidth = viewBoxWidth - padLeft - padRight;
  const plotHeight = viewBoxHeight - padTop - padBottom;

  // Calculate coordinates for points
  const points = data.map((val, idx) => {
    const x = padLeft + (idx / Math.max(1, data.length - 1)) * plotWidth;
    const y = padTop + plotHeight - ((val - effectiveMin) / range) * plotHeight;
    return { x, y, val, label: chartLabels[idx] || `Point ${idx + 1}` };
  });

  // Create smooth bezier curve path
  const createSmoothPath = (pts: typeof points) => {
    if (pts.length === 0) return '';
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;

    let path = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i === 0 ? i : i - 1];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return path;
  };

  const linePath = createSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${padTop + plotHeight} L ${points[0].x} ${padTop + plotHeight} Z`;

  const formatValue = (val: number) => {
    if (isCurrency) {
      if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
      if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
      return `$${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    if (unitSuffix === '%') return `${val.toFixed(2)}%`;
    return `${val.toLocaleString()}${unitSuffix}`;
  };

  return (
    <div className="w-full relative select-none">
      <svg
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        className="w-full h-auto overflow-visible"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#67379C" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#EEE4F9" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#F9F7FC" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Subtle Horizontal Grid Lines in lavender */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = padTop + plotHeight * ratio;
          return (
            <line
              key={i}
              x1={padLeft}
              y1={y}
              x2={padLeft + plotWidth}
              y2={y}
              stroke="#E9E0F2"
              strokeDasharray="4 4"
            />
          );
        })}

        {/* Gradient Area Fill */}
        <path d={areaPath} fill={`url(#${gradientId})`} />

        {/* Smooth Line */}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data Interactive Nodes */}
        {points.map((pt, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <g
              key={idx}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
            >
              {/* Hit target */}
              <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />

              {/* Outer circle halo */}
              {isHovered && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="7"
                  fill="#894FBE"
                  fillOpacity="0.25"
                  className="animate-ping"
                />
              )}

              {/* Core Circle */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? '5' : '3.5'}
                fill="#FFFFFF"
                stroke={isHovered ? '#67379C' : color}
                strokeWidth={isHovered ? '2.5' : '2'}
                className="transition-all duration-150"
              />
            </g>
          );
        })}

        {/* Active Hover Vertical Guide */}
        {hoveredIdx !== null && points[hoveredIdx] && (
          <line
            x1={points[hoveredIdx].x}
            y1={padTop}
            x2={points[hoveredIdx].x}
            y2={padTop + plotHeight}
            stroke="#894FBE"
            strokeWidth="1.5"
            strokeDasharray="2 2"
            strokeOpacity="0.8"
          />
        )}
      </svg>

      {/* Floating Tooltip */}
      {hoveredIdx !== null && points[hoveredIdx] && (
        <div
          style={{
            left: `${(points[hoveredIdx].x / viewBoxWidth) * 100}%`,
            top: `${(points[hoveredIdx].y / viewBoxHeight) * 100}%`,
            transform: 'translate(-50%, -125%)'
          }}
          className="absolute z-20 pointer-events-none bg-white border border-[#D8CBE5] rounded-xl px-3 py-1.5 shadow-card text-center whitespace-nowrap animate-slide-up"
        >
          <span className="text-[10px] text-[#696077] font-mono block">
            {points[hoveredIdx].label}
          </span>
          <span className="text-xs font-bold text-[#67379C] font-mono">
            {formatValue(points[hoveredIdx].val)}
          </span>
        </div>
      )}

      {/* X-Axis Baseline Labels */}
      <div className="flex items-center justify-between text-[11px] text-[#696077] font-mono px-2 pt-2 border-t border-[#E9E0F2]">
        <span>{chartLabels[0]}</span>
        <span className="text-[#696077]">Mid-Period</span>
        <span className="text-[#67379C] font-semibold">{chartLabels[chartLabels.length - 1]} (Latest)</span>
      </div>
    </div>
  );
};
