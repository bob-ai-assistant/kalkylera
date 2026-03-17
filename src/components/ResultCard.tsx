interface ResultCardProps {
  label: string;
  value: string;
  highlight?: boolean;
  subtext?: string;
}

export default function ResultCard({
  label,
  value,
  highlight = false,
  subtext,
}: ResultCardProps) {
  return (
    <div
      className={`rounded-xl p-6 ${
        highlight
          ? "bg-primary text-white"
          : "bg-white border border-gray-200"
      }`}
    >
      <p
        className={`text-sm ${highlight ? "text-gray-200" : "text-gray-500"} mb-1`}
      >
        {label}
      </p>
      <p className="text-3xl font-bold">{value}</p>
      {subtext && (
        <p
          className={`text-xs mt-1 ${highlight ? "text-gray-300" : "text-gray-400"}`}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
