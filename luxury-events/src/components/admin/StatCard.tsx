import { type ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: ReactNode;
}

export default function StatCard({ label, value, change, trend = "neutral", icon }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-neutral-500 font-medium">{label}</p>
          <p className="text-2xl font-bold text-neutral-900 mt-1">{value}</p>
          {change && (
            <p
              className={`text-xs font-medium mt-2 ${
                trend === "up"
                  ? "text-emerald-600"
                  : trend === "down"
                    ? "text-red-500"
                    : "text-neutral-400"
              }`}
            >
              {trend === "up" && "↑ "}
              {trend === "down" && "↓ "}
              {change}
            </p>
          )}
        </div>
        <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
          {icon}
        </div>
      </div>
    </div>
  );
}
