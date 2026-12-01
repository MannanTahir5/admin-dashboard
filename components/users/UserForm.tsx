"use client";
import { useState } from "react";
import { Status, User, UserInput } from "@/lib/types";
import Button from "@/components/ui/Button";

const field = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none";

export default function UserForm({ initial, onSubmit, onCancel }: {
  initial?: User; onSubmit: (d: UserInput) => Promise<void>; onCancel: () => void;
}) {
  const [form, setForm] = useState<UserInput>({
    name: initial?.name ?? "",
    email: initial?.email ?? "",
    status: initial?.status ?? "Active",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Name is required");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Enter a valid email");
    setSaving(true);
    await onSubmit(form);
    setSaving(false);
  };

  return (
    <form onSubmit={handle} className="space-y-4">
      <input className={field} placeholder="Full name" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className={field} placeholder="Email" value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <select className={field} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Status })}>
        <option>Active</option><option>Inactive</option>
      </select>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
      </div>
    </form>
  );
}