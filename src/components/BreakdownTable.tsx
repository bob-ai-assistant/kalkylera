interface BreakdownRow {
  label: string;
  value: string;
  bold?: boolean;
  indent?: boolean;
}

interface BreakdownTableProps {
  rows: BreakdownRow[];
  title?: string;
}

export default function BreakdownTable({ rows, title }: BreakdownTableProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      {title && (
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="font-semibold text-gray-700">{title}</h3>
        </div>
      )}
      <div className="divide-y divide-gray-100">
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex justify-between px-6 py-3 ${
              row.bold ? "font-semibold bg-gray-50" : ""
            }`}
          >
            <span
              className={`text-gray-700 ${row.indent ? "pl-4 text-gray-500" : ""}`}
            >
              {row.label}
            </span>
            <span className="text-gray-900 tabular-nums">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
