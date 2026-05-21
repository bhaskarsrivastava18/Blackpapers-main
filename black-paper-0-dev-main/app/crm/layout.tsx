import React from "react";
import Link from "next/link";
import { Users, LayoutDashboard, Settings, FileText, Briefcase, FileSpreadsheet, Database, CheckSquare } from "lucide-react";

export default function CRMLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row mt-16">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 flex-shrink-0 z-10 hidden md:block min-h-[calc(100vh-4rem)]">
        <div className="p-6 border-b border-gray-100 mb-6">
          <Link href="/crm" className="flex items-center gap-3">
            <img src="/logo_black.png" alt="BlackPapers" className="h-10 w-auto" />
          </Link>
        </div>
        <div className="px-6">
          <nav className="space-y-1 text-sm font-medium">
            <Link href="/crm" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
              <LayoutDashboard className="w-5 h-5 text-gray-500" />
              Dashboard
            </Link>
            <Link href="/crm/import" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
              <Database className="w-5 h-5 text-gray-500" />
              Data Import
            </Link>
            <Link href="/crm/leads" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors">
              <Users className="w-5 h-5 text-indigo-500" />
              Leads & Pipeline
            </Link>
            <Link href="/crm/sales" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
              <Briefcase className="w-5 h-5 text-gray-500" />
              Sales & Quotations
            </Link>
            <Link href="/crm/execution" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
              <FileSpreadsheet className="w-5 h-5 text-gray-500" />
              Execution Board
            </Link>
            <Link href="/crm/my-work" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
              <CheckSquare className="w-5 h-5 text-gray-500" />
              My Work (EXE)
            </Link>
            <Link href="/crm/documents" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
              <FileText className="w-5 h-5 text-gray-500" />
              Documents
            </Link>
            <Link href="/crm/settings" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
              <Settings className="w-5 h-5 text-gray-500" />
              Settings
            </Link>
          </nav>
        </div>
      </aside>

      {/* Mobile Sidebar (minimal) */}
      <div className="md:hidden bg-white border-b border-gray-200 p-4 flex overflow-x-auto gap-4 scrollbar-hide">
        <Link href="/crm" className="text-sm font-medium whitespace-nowrap text-gray-600 hover:text-indigo-600">Dashboard</Link>
        <Link href="/crm/leads" className="text-sm font-medium whitespace-nowrap text-indigo-600">Leads</Link>
        <Link href="/crm/sales" className="text-sm font-medium whitespace-nowrap text-gray-600 hover:text-indigo-600">Sales</Link>
        <Link href="/crm/execution" className="text-sm font-medium whitespace-nowrap text-gray-600 hover:text-indigo-600">Execution</Link>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden relative">
        {children}
      </main>
    </div>
  );
}
