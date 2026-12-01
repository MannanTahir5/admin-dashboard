import { Search } from "lucide-react";

export interface Filters { search: string; status: string }

export default function UserFilters({ filters, onChange }: { filters: Filters; onChange: (f: Filters) => void }) {
  const select = "rounded-lg border border-gray-300 px-3 py-2 text-sm";
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm"
          placeholder="Search by name or email..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
      </div>
      <select className={select} value={filters.status} onChange={(e) => onChange({ ...filters, status: e.target.value })}>
        <option value="">All status</option><option>Active</option><option>Inactive</option>
      </select>
    </div>
  );
}