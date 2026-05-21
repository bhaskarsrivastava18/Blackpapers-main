"use client"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, LogOut, Settings } from "lucide-react"
import Link from "next/link"

export function Topbar({ type }: { type: "client" | "sarthi" }) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b px-6 bg-white sticky top-0 z-10 justify-between">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="-ml-1" />
        <div className="font-bold text-xl hidden sm:block text-slate-800">
          {type === "client" ? "Business / NGO Dashboard" : "Sarthi Dashboard"}
        </div>
      </div>
      <div className="flex items-center gap-6">
        <button className="relative p-2 rounded-full hover:bg-slate-100 transition-colors">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 rounded-full hover:bg-slate-100 transition-colors hidden sm:block">
          <Settings className="w-5 h-5 text-slate-600" />
        </button>
        <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-slate-800">
              {type === "client" ? "TechNova Solutions" : "Ramesh Kumar (CA)"}
            </p>
            <p className="text-xs text-slate-500">
              {type === "client" ? "Client ID: BP-7890" : "Sarthi ID: SR-4521"}
            </p>
          </div>
          <Avatar className="h-10 w-10 border-2 border-slate-100">
            <AvatarImage src={type === "client" ? "/placeholder-user.jpg" : "/founder12.jpg"} />
            <AvatarFallback className={type === "client" ? "bg-primary text-white" : "bg-accent text-white"}>
              {type === "client" ? "TN" : "RK"}
            </AvatarFallback>
          </Avatar>
        </div>
        <Link href="/" className="p-2 rounded-full hover:bg-red-50 text-slate-600 hover:text-red-500 transition-colors ml-2" title="Logout">
          <LogOut className="w-5 h-5" />
        </Link>
      </div>
    </header>
  )
}
