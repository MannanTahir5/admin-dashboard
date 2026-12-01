import { DollarSign, Users, ShoppingCart, Activity, LucideIcon } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import { stats } from "@/lib/mock-data";

const icons: Record<string, LucideIcon> = {
  revenue: DollarSign,
  users: Users,
  orders: ShoppingCart,
  sessions: Activity,
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold color-grey-800">Dashboard Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.key} title={s.title} value={s.value} change={s.change} icon={icons[s.key]} />
        ))}
      </div>
      <RevenueChart />
    </div>
  );
}