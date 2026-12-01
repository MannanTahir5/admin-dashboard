"use client";
import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { useUsers } from "@/hooks/useUsers";
import { User } from "@/lib/types";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import UserTable from "@/components/users/UserTable";
import UserForm from "@/components/users/UserForm";
import UserFilters, { Filters } from "@/components/users/UserFilter";

export default function UsersPage() {
  const { users, loading, addUser, editUser, removeUser } = useUsers();
  const [filters, setFilters] = useState<Filters>({ search: "", status: "" });
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<User | undefined>();

  const filtered = useMemo(() => {
    const q = filters.search.toLowerCase();
    return users.filter((u) =>
      (u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) &&
      (!filters.status || u.status === filters.status)
    );
  }, [users, filters]);

  const openAdd = () => { setEditing(undefined); setModalOpen(true); };
  const openEdit = (u: User) => { setEditing(u); setModalOpen(true); };

  const handleDelete = async (u: User) => {
    if (confirm(`Delete ${u.name}?`)) await removeUser(u.id);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">User Management</h1>
        <Button onClick={openAdd}><Plus size={16} /> Add User</Button>
      </div>

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="border-b p-4"><UserFilters filters={filters} onChange={setFilters} /></div>
        {loading ? (
          <p className="p-8 text-center text-sm text-gray-500">Loading...</p>
        ) : (
          <UserTable users={filtered} onEdit={openEdit} onDelete={handleDelete} />
        )}
      </div>

      <Modal open={modalOpen} title={editing ? "Edit User" : "Add User"} onClose={() => setModalOpen(false)}>
        <UserForm
          key={editing?.id ?? "new"}
          initial={editing}
          onCancel={() => setModalOpen(false)}
          onSubmit={async (data) => {
            if (editing) await editUser(editing.id, data);
            else await addUser(data);
            setModalOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}