export default function Badge({ text, color }: { text: string; color: "green" | "gray" | "blue" | "purple" }) {
  const map = {
    green: "bg-green-100 text-green-700",
    gray: "bg-gray-100 text-gray-600",
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${map[color]}`}>{text}</span>;
}