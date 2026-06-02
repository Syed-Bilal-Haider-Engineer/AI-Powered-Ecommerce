import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: LucideIcon;
  trend?: number;
  color: string;
}

export default function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  trend,
  color,
}: StatCardProps) {
  return (
    <div className="rounded-xl border p-4 bg-white shadow-sm">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-gray-500">
            {label}
          </p>

          <h3 className="text-2xl font-bold">
            {value}
          </h3>

          {sub && (
            <p className="text-xs text-gray-400">
              {sub}
            </p>
          )}
        </div>

        <Icon
          size={24}
          style={{ color }}
        />
      </div>

      {trend !== undefined && (
        <p className="mt-2 text-sm">
          {trend > 0 ? "+" : ""}
          {trend}%
        </p>
      )}
    </div>
  );
}