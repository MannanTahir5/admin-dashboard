export type Status = "Active" | "Inactive";

export interface User {
  id: string;
  name: string;
  email: string;
  status: Status;
  joinedAt: string;
}
export type UserInput = Omit<User, "id" | "joinedAt">;