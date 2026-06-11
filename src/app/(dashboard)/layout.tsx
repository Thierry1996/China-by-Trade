import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardTopbar } from "@/components/dashboard/topbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 grid-bg opacity-20 pointer-events-none" />
      <DashboardSidebar />
      <div className="lg:pl-64">
        <DashboardTopbar />
        <main className="px-4 sm:px-8 py-8 max-w-[1600px] mx-auto">{children}</main>
      </div>
    </div>
  );
}
