import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({ title, value, change, icon: Icon }: {
  title: string; value: string; change: number; icon: LucideIcon;
}) {
  const up = change >= 0;
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600"><Icon size={20} /></div>
      </div>
      <p className="mt-3 text-2xl font-bold">{value}</p>
      <p className={`mt-1 flex items-center gap-1 text-sm ${up ? "text-green-600" : "text-red-600"}`}>
        {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {Math.abs(change)}% vs last month
      </p>
    </div>
  );
}