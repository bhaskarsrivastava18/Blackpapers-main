"use client"
import { usePathname } from "next/navigation"
import TopNavBar from "@/components/topNavBar"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ContactModal from "@/components/contact-modal"

export default function GlobalLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith('/dashboard');

  if (isDashboard) {
    return <>{children}</>;
  }

  return (
    <>
      <ContactModal />
      <TopNavBar />
      <Navigation />
      {children}
      <Footer />
    </>
  )
}
