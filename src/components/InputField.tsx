"use client";

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
  type?: string;
  min?: number;
  max?: number;
  step?: number;
  helpText?: string;
}

export default function InputField({
  label,
  value,
  onChange,
  suffix = "kr",
  type = "text",
  min,
  max,
  step,
  helpText,
}: InputFieldProps) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          min={min}
          max={max}
          step={step}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
          inputMode={type === "text" ? "numeric" : undefined}
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
            {suffix}
          </span>
        )}
      </div>
      {helpText && <p className="text-xs text-gray-500 mt-1">{helpText}</p>}
    </div>
  );
}
