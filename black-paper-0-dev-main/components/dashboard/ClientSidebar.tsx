"use client"
import { Home, FileText, UploadCloud, Receipt } from "lucide-react"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader } from "@/components/ui/sidebar"
import Image from "next/image"

const menuItems = [
  { title: "Dashboard", icon: Home, url: "/dashboard/client" },
  { title: "Active Services", icon: FileText, url: "/dashboard/client" },
  { title: "Document Vault", icon: UploadCloud, url: "/dashboard/client" },
  { title: "Invoices & Payments", icon: Receipt, url: "/dashboard/client" },
]

export function ClientSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="p-4 flex items-center justify-center border-b border-sidebar-border">
        <Image src="/logo_white.png" alt="BlackPapers" width={140} height={45} className="object-contain" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sm font-semibold text-primary mt-4 mb-2">Client Portal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-primary/10 hover:text-primary transition-colors py-5">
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
