import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { ClientSidebar } from "@/components/dashboard/ClientSidebar"
import { Topbar } from "@/components/dashboard/Topbar"

export default function ClientDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <ClientSidebar />
      <SidebarInset>
        <Topbar type="client" />
        <main className="flex-1 p-4 md:p-8 bg-slate-50 min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
