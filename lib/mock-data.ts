import { User } from "./types";

export const initialUsers: User[] = [
  { id: "1", name: "Ayesha Khan", email: "ayesha.khan@example.com", status: "Active", joinedAt: "2025-01-12" },
  { id: "2", name: "Ali Raza", email: "ali.raza@example.com", status: "Active", joinedAt: "2025-01-28" },
  { id: "3", name: "Sara Ahmed", email: "sara.ahmed@example.com", status: "Inactive", joinedAt: "2025-02-03" },
  { id: "4", name: "Usman Tariq", email: "usman.tariq@example.com", status: "Active", joinedAt: "2025-02-19" },
  { id: "5", name: "Hira Malik", email: "hira.malik@example.com", status: "Active", joinedAt: "2025-03-07" },
  { id: "6", name: "Bilal Sheikh", email: "bilal.sheikh@example.com", status: "Inactive", joinedAt: "2025-03-21" },
  { id: "7", name: "Fatima Noor", email: "fatima.noor@example.com", status: "Active", joinedAt: "2025-04-02" },
  { id: "8", name: "Hamza Iqbal", email: "hamza.iqbal@example.com", status: "Active", joinedAt: "2025-04-15" },
  { id: "9", name: "Zainab Hussain", email: "zainab.hussain@example.com", status: "Active", joinedAt: "2025-05-01" },
  { id: "10", name: "Omar Farooq", email: "omar.farooq@example.com", status: "Inactive", joinedAt: "2025-05-18" },
  { id: "11", name: "Maryam Siddiqui", email: "maryam.siddiqui@example.com", status: "Active", joinedAt: "2025-06-09" },
  { id: "12", name: "Hassan Javed", email: "hassan.javed@example.com", status: "Active", joinedAt: "2025-06-24" },
  { id: "13", name: "Nimra Aslam", email: "nimra.aslam@example.com", status: "Active", joinedAt: "2025-07-11" },
  { id: "14", name: "Danish Butt", email: "danish.butt@example.com", status: "Inactive", joinedAt: "2025-08-05" },
  { id: "15", name: "Rabia Chaudhry", email: "rabia.chaudhry@example.com", status: "Active", joinedAt: "2025-08-30" },
];

export const revenueData = [
  { month: "Jan", revenue: 4200 },
  { month: "Feb", revenue: 5100 },
  { month: "Mar", revenue: 4800 },
  { month: "Apr", revenue: 6200 },
  { month: "May", revenue: 7100 },
  { month: "Jun", revenue: 6800 },
  { month: "Jul", revenue: 8300 },
  { month: "Aug", revenue: 9100 },
  { month: "Sep", revenue: 8700 },
  { month: "Oct", revenue: 9800 },
  { month: "Nov", revenue: 10400 },
  { month: "Dec", revenue: 12000 },
];

export const stats = [
  { key: "revenue", title: "Total Revenue", value: "$84,200", change: 12.5 },
  { key: "users", title: "Total Users", value: "2,340", change: 8.2 },
  { key: "orders", title: "Orders", value: "1,128", change: -3.1 },
  { key: "sessions", title: "Active Sessions", value: "573", change: 5.4 },
] as const;