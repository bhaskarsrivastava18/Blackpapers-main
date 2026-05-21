"use client"
import { LayoutDashboard, Briefcase, CheckSquare, IndianRupee } from "lucide-react"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader } from "@/components/ui/sidebar"
import Image from "next/image"

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard/sarthi" },
  { title: "Allocated Work", icon: Briefcase, url: "/dashboard/sarthi" },
  { title: "Deliverables", icon: CheckSquare, url: "/dashboard/sarthi" },
  { title: "Earnings & Payouts", icon: IndianRupee, url: "/dashboard/sarthi" },
]

export function SarthiSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="p-4 flex items-center justify-center border-b border-sidebar-border">
        <Image src="/logo_white.png" alt="BlackPapers" width={140} height={45} className="object-contain" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sm font-semibold text-accent mt-4 mb-2">Sarthi Portal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-accent/10 hover:text-accent transition-colors py-5">
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span className="text-base">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
