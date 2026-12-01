"use client";
import { useCallback, useEffect, useState } from "react";
import { User, UserInput } from "@/lib/types";
import * as api from "@/lib/api";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setUsers(await api.getUsers());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const addUser = async (data: UserInput) => { await api.createUser(data); await load(); };
  const editUser = async (id: string, data: UserInput) => { await api.updateUser(id, data); await load(); };
  const removeUser = async (id: string) => { await api.deleteUser(id); await load(); };

  return { users, loading, addUser, editUser, removeUser };
}