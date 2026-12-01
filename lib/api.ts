import { User, UserInput } from "./types";
import { initialUsers } from "./mock-data";

let users = [...initialUsers];
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export async function getUsers(): Promise<User[]> {
  await delay();
  return [...users];
}
export async function createUser(data: UserInput): Promise<User> {
  await delay();
  const user: User = { ...data, id: crypto.randomUUID(), joinedAt: new Date().toISOString().slice(0, 10) };
  users = [user, ...users];
  return user;
}
export async function updateUser(id: string, data: UserInput): Promise<User> {
  await delay();
  users = users.map((u) => (u.id === id ? { ...u, ...data } : u));
  return users.find((u) => u.id === id)!;
}
export async function deleteUser(id: string): Promise<void> {
  await delay();
  users = users.filter((u) => u.id !== id);
}