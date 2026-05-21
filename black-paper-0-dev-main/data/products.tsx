// products.ts
import { CreditCard, Users, BarChart3, Database } from "lucide-react"
import { ReactElement } from "react"

// Product type declaration
export interface Product {
  id: string
  icon: ReactElement
  title: string
  description: string
  priceINR: number
  priceUSD: number
  period: "month" | "year"
  features: string[]
  popular: boolean
}

// Products data
const products: Product[] = [
  {
    id: "loan-system",
    icon: <CreditCard className="h-8 w-8" />,
    title: "Loan Application System",
    description: "RBI-compliant loan management platform with advanced risk assessment",
    priceINR: 30000,
    priceUSD: 600,
    period: "month",
    features: [
      "KYC Integration",
      "Risk Assessment AI",
      "Automated Processing",
      "RBI Compliance",
      "Document Management",
    ],
    popular: true,
  },
  {
    id: "hrms",
    icon: <Users className="h-8 w-8" />,
    title: "HRMS Platform",
    description: "Complete human resource management solution for modern businesses",
    priceINR: 25000,
    priceUSD: 500,
    period: "month",
    features: [
      "Employee Management",
      "Payroll Processing",
      "Performance Tracking",
      "Leave Management",
      "Recruitment Tools",
    ],
    popular: true,
  },
  {
    id: "accounting-software",
    icon: <BarChart3 className="h-8 w-8" />,
    title: "Accounting Software",
    description: "GST-compliant accounting and comprehensive financial management",
    priceINR: 15000,
    priceUSD: 300,
    period: "year",
    features: ["GST Filing", "Invoice Management", "Financial Reports", "Tax Calculations", "Expense Tracking"],
    popular: false,
  },
  {
    id: "crm-software",
    icon: <Database className="h-8 w-8" />,
    title: "CRM Software",
    description: "Advanced customer relationship management platform",
    priceINR: 20000,
    priceUSD: 400,
    period: "year",
    features: [
      "Lead Management",
      "Sales Pipeline",
      "Customer Analytics",
      "Communication Tools",
      "Reporting Dashboard",
    ],
    popular: false,
  },
]

export default products
