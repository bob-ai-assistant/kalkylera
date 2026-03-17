interface BarSegment {
  label: string;
  value: number;
  color: string;
}

interface BarChartProps {
  segments: BarSegment[];
  formatValue: (v: number) => string;
}

export default function BarChart({ segments, formatValue }: BarChartProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  if (total <= 0) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h3 className="font-semibold text-gray-700 mb-4">Fördelning</h3>
      <div className="flex rounded-lg overflow-hidden h-10 mb-4">
        {segments.map(
          (seg, i) =>
            seg.value > 0 && (
              <div
                key={i}
                className="h-full transition-all duration-300"
                style={{
                  width: `${(seg.value / total) * 100}%`,
                  backgroundColor: seg.color,
                }}
              />
            )
        )}
      </div>
      <div className="flex flex-wrap gap-4">
        {segments.map(
          (seg, i) =>
            seg.value > 0 && (
              <div key={i} className="flex items-center gap-2 text-sm">
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="text-gray-600">
                  {seg.label}: {formatValue(seg.value)} (
                  {Math.round((seg.value / total) * 100)}%)
                </span>
              </div>
            )
        )}
      </div>
    </div>
  );
}
