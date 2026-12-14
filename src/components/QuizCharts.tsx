import type { TrajectoryPoint } from '../utils/nutrition';

interface WeightForecastChartProps {
  points: TrajectoryPoint[];
  startWeight: number;
  endWeightLabel: string;
  stageBadge: string;
}

export function YoYoComparisonChart() {
  return (
    <div className="rounded-2xl border border-[#DDE8DF] bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#E85D4A]">
          <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-[#E85D4A]" />
          Ăn kiêng khắt khe / Nhịn ăn
        </span>
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#2E7D4F]">
          <span className="inline-block h-1 w-4 rounded-full bg-[#2E7D4F]" />
          Eat Clean món Việt
        </span>
      </div>

      <svg
        viewBox="0 0 360 190"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Biểu đồ so sánh cân nặng giữa ăn kiêng khắt khe và Eat Clean món Việt"
      >
        <defs>
          <linearGradient id="eatCleanFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E7D4F" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2E7D4F" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[35, 78, 121, 160].map((y) => (
          <line key={y} x1="18" y1={y} x2="345" y2={y} stroke="#E7EFE9" strokeWidth="1" />
        ))}

        <path
          d="M 28 45 C 105 56, 175 110, 248 134 C 288 147, 316 148, 336 148 L 336 164 L 28 164 Z"
          fill="url(#eatCleanFill)"
        />

        <path
          d="M 28 45 C 62 45, 78 122, 114 114 C 150 106, 170 32, 212 40 C 254 48, 268 106, 300 94 C 318 87, 328 52, 336 42"
          fill="none"
          stroke="#E85D4A"
          strokeWidth="2.5"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />

        <path
          d="M 28 45 C 105 56, 175 110, 248 134 C 288 147, 316 148, 336 148"
          fill="none"
          stroke="#2E7D4F"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        <circle cx="28" cy="45" r="5" fill="#18261E" />
        <circle cx="212" cy="40" r="4.5" fill="#E85D4A" />
        <circle cx="336" cy="42" r="4.5" fill="#E85D4A" />
        <circle cx="336" cy="148" r="6" fill="#2E7D4F" stroke="#FFFFFF" strokeWidth="2.5" />

        <text x="155" y="23" fontSize="10.5" fill="#C44535" fontWeight="600">
          Mệt lả, tăng cân lại
        </text>
        <text x="184" y="160" fontSize="10.5" fill="#2E7D4F" fontWeight="700">
          Giảm êm &amp; giữ dáng ổn định
        </text>

        <text x="20" y="180" fontSize="10" fill="#52645A">
          Tuần 1
        </text>
        <text x="115" y="180" fontSize="10" fill="#52645A">
          Tuần 4
        </text>
        <text x="215" y="180" fontSize="10" fill="#52645A">
          Tuần 8
        </text>
        <text x="305" y="180" fontSize="10" fill="#52645A">
          Duy trì
        </text>
      </svg>
    </div>
  );
}

export function WeightForecastChart({
  points,
  startWeight,
  endWeightLabel,
  stageBadge,
}: WeightForecastChartProps) {
  const weights = points.map((p) => p.weight);
  const minW = Math.min(...weights, startWeight) - 1;
  const maxW = Math.max(...weights, startWeight) + 1;
  const range = Math.max(maxW - minW, 2);

  const width = 340;
  const padX = 34;
  const topY = 38;
  const bottomY = 148;

  const coords = points.map((pt, idx) => {
    const x = padX + ((width - padX * 2) * idx) / Math.max(points.length - 1, 1);
    const ratioY = (pt.weight - minW) / range;
    const y = bottomY - ratioY * (bottomY - topY);
    return { ...pt, x, y };
  });

  const linePath = coords.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${bottomY + 12} L ${coords[0].x} ${bottomY + 12} Z`;

  return (
    <div className="rounded-2xl border border-[#DDE8DF] bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#52645A]">
        <span>
          Bắt đầu: <strong className="text-[#18261E] tabular-nums">{startWeight} kg</strong>
        </span>
        <span className="rounded-full bg-[#E3F1E8] px-2.5 py-0.5 font-bold text-[#2E7D4F] tabular-nums">
          {stageBadge} · {endWeightLabel}
        </span>
      </div>

      <svg
        viewBox="0 0 340 190"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`Biểu đồ lộ trình cân nặng ${stageBadge} từ ${startWeight} kg đến ${endWeightLabel}`}
      >
        <defs>
          <linearGradient id="forecastFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E7D4F" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#2E7D4F" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[40, 82, 124, 160].map((y) => (
          <line key={y} x1="18" y1={y} x2="322" y2={y} stroke="#EAF2EC" strokeWidth="1" />
        ))}

        <path d={areaPath} fill="url(#forecastFill)" />
        <path
          d={linePath}
          fill="none"
          stroke="#2E7D4F"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {coords.map((pt, index) => {
          const isFirst = index === 0;
          const isLast = index === coords.length - 1;
          return (
            <g key={pt.label}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isFirst || isLast ? 6 : 4}
                fill={isLast ? '#E85D4A' : '#2E7D4F'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x={pt.x}
                y={pt.y - 12}
                textAnchor={isFirst ? 'start' : isLast ? 'end' : 'middle'}
                fontSize="11"
                fontWeight="700"
                fill={isLast ? '#E85D4A' : '#18261E'}
              >
                {pt.weight} kg
              </text>
              <text
                x={pt.x}
                y="178"
                textAnchor={isFirst ? 'start' : isLast ? 'end' : 'middle'}
                fontSize="10"
                fill="#52645A"
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
