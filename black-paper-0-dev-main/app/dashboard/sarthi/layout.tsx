import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { SarthiSidebar } from "@/components/dashboard/SarthiSidebar"
import { Topbar } from "@/components/dashboard/Topbar"

export default function SarthiDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <SarthiSidebar />
      <SidebarInset>
        <Topbar type="sarthi" />
        <main className="flex-1 p-4 md:p-8 bg-slate-50 min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
