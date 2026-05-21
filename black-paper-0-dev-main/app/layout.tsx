import type React from "react";
import type { Metadata } from "next";
import { Poppins, Source_Code_Pro } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Script from "next/script";
import "./globals.css";
import ContactModal from "@/components/contact-modal";
import TopNavBar from "@/components/topNavBar";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import GlobalLayoutWrapper from "@/components/global-layout-wrapper";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-code-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "BlackPapers - Leading Legal-Tech Marketplace in India | Registration, Compliance, Accounting, Taxes",
  description:
    "BlackPapers is a leading Legal-Tech Platform in India offering end-to-end financial and compliance services. Expert company registration, trademark filing, tax advisory, audit, and consultancy services.",
  keywords:
    "CA firm India, company registration, trademark filing, tax advisory, audit services, compliance, chartered accountant, company Secretary, CA Firm Noida, Legal Advocate, FSSAI, NGO Registration",
  generator: "BlackPapers Sarthies",
};

import { ThemeProvider } from "@/components/theme-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${sourceCodePro.variable}`}>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Script
            async
            src="https://www.googletagmanager.com/gtag/js?id=G-S304242FD4"
          />
          <Script id="google-analytics">
            {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-S304242FD4');
      `}
          </Script>

          <Script id="tawk-to" strategy="afterInteractive">
            {`
      var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
      (function () {
        var s1 = document.createElement("script"),
          s0 = document.getElementsByTagName("script")[0];
        s1.async = true;
        s1.src = "https://embed.tawk.to/6971040e8b91131980e10fbd/1jfgnfmla";
        s1.charset = "UTF-8";
        s1.setAttribute("crossorigin", "*");
        s0.parentNode.insertBefore(s1, s0);
      })();
    `}
          </Script>

          <GlobalLayoutWrapper>
            {children}
          </GlobalLayoutWrapper>
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
