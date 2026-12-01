import { Pencil, Trash2 } from "lucide-react";
import { User } from "@/lib/types";
import Badge from "@/components/ui/Badge";

export default function UserTable({ users, onEdit, onDelete }: {
  users: User[]; onEdit: (u: User) => void; onDelete: (u: User) => void;
}) {
  if (users.length === 0) return <p className="p-8 text-center text-sm text-gray-500">No users found.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3">Name</th><th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Joined</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-gray-50">
              <td className="px-4 py-3">
                <p className="font-medium">{u.name}</p>
                <p className="text-gray-500">{u.email}</p>
              </td>
              <td className="px-4 py-3"><Badge text={u.status} color={u.status === "Active" ? "green" : "gray"} /></td>
              <td className="px-4 py-3 text-gray-600">{u.joinedAt}</td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <button onClick={() => onEdit(u)} className="rounded p-1.5 text-gray-500 hover:bg-gray-100" aria-label="Edit"><Pencil size={16} /></button>
                  <button onClick={() => onDelete(u)} className="rounded p-1.5 text-red-500 hover:bg-red-50" aria-label="Delete"><Trash2 size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}