import type { Metadata } from "next";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Havana Bar & Restaurant management dashboard.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
