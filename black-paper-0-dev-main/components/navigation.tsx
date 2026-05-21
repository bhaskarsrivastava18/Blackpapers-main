"use client";

import { useState, useEffect, Children, useCallback } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import {
  Menu,
  X,
  ChevronDown,
  LogIn,
  Search,
} from "lucide-react";
import MobileAccordion from "./ui/mobileAccordion";
import { openContactModal } from "./contact-modal";
import UserTypeSelector from "./UserTypeSelector";
import UserDropdown from "./UserDropdown";
import UniversalSearch, { SearchTrigger } from "./universal-search";
import ThemeToggle from "./theme-toggle";

// Configuration
const HOVER_DURATION = 300; // 1 second in milliseconds

const navigationItems = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Startup",
        children: [
          {
            label: "Business Registration",
            children: [
              {
                label: "Company Registration",
                href: "/services/company-registration/guide",
              },
              {
                label: "LLP Registration",
                href: "/services/llp-registration/guide",
              },
              {
                label: "Public Limited Company Registration",
                href: "/services/public-limited-company-registration/guide",
              },
              {
                label: "One Person Company Registration",
                href: "/services/one-person-company-registration/guide",
              },
              {
                label: "Partnership Firm Registration",
                href: "/services/partnership-firm-registration/guide",
              },
              {
                label: "Sole Proprietorship Registration",
                href: "/services/sole-proprietorship-registration/guide",
              },
              {
                label: "Nidhi Company Registration",
                href: "/services/nidhi-company-registration/guide",
              },
              {
                label: "Producer Company Registration",
                href: "/services/producer-company-registration/guide",
              },
              {
                label: "Sole Proprietorship to Pvt. Ltd. Company",
                href: "/services/sole-proprietorship-to-pvt-ltd-company/guide",
              },
              {
                label: "Conversion of Pvt. Ltd. to Public Limited",
                href: "/services/conversion-of-pvt-ltd-to-public-limited/guide",
              },
              {
                label: "Indian Subsidiary Company Registration",
                href: "/services/indian-subsidiary-company-registration/guide",
              },
            ],
          },
          {
            label: "Government Licenses",
            children: [
              {
                label: "Shop & Establishment License",
                href: "/services/shop-establishment-license/guide",
              },
              {
                label: "CE Certification",
                href: "/services/ce-certification/guide",
              },
              {
                label: "PSARA License",
                href: "/services/psara-license/guide",
              },
              {
                label: "Trade License",
                href: "/services/trade-license/guide",
              },
              {
                label: "Music License",
                href: "/services/music-license/guide",
              },
              {
                label: "Health Trade License",
                href: "/services/health-trade-license/guide",
              },
              {
                label: "Factory License",
                href: "/services/factory-license/guide",
              },
              {
                label: "FDA Certification",
                href: "/services/fda-certification/guide",
              },
              {
                label: "GMP Certification",
                href: "/services/gmp-certification/guide",
              },
              {
                label: "Liquor License",
                href: "/services/startup/government-licenses/liquor-license",
              },
              {
                label: "AYUSH License",
                href: "/services/startup/government-licenses/ayush-license",
              },
              {
                label: "WPC Certification",
                href: "/services/startup/government-licenses/wpc-certification",
              },
              {
                label: "PESO Certification",
                href: "/services/startup/government-licenses/peso-certification",
              },
              {
                label: "CAPEXIL Certificate",
                href: "/services/startup/government-licenses/capexil-certificate",
              },
              {
                label: "TEC Certification",
                href: "/services/startup/government-licenses/tec-certification",
              },
              {
                label: "NASSCOM Membership",
                href: "/services/startup/government-licenses/nasscom-membership",
              },
              {
                label: "MSO License",
                href: "/services/startup/government-licenses/mso-license",
              },
              {
                label: "DOT OSP Compliance",
                href: "/services/startup/government-licenses/dot-osp-compliance",
              },
              {
                label: "IP-1 License in India",
                href: "/services/startup/government-licenses/ip-1-license",
              },
              {
                label: "HITS Operator",
                href: "/services/startup/government-licenses/hits-operator",
              },
              {
                label: "FIFP Approval for Telecom",
                href: "/services/startup/government-licenses/fifp-approval-telecom",
              },
              {
                label: "Halal Certification",
                href: "/services/startup/government-licenses/halal-certification",
              },
              {
                label: "Homologation Certificate in India",
                href: "/services/startup/government-licenses/homologation-certification",
              },
              {
                label: "Vehicle Type Approval Certificate in India",
                href: "/services/startup/government-licenses/vehicle-type-approval",
              },
              {
                label: "IMEI Number Registration",
                href: "/services/startup/government-licenses/imei-number-registration",
              },
              {
                label: "IMEI Certificate for Import of Mobile Handsets",
                href: "/services/startup/government-licenses/imei-import-certificate",
              },
              {
                label: "IMEI Certificate Generation",
                href: "/services/startup/government-licenses/imei-certificate-generation",
              },
              {
                label: "GJEPC Certificate",
                href: "/services/startup/government-licenses/gjepc-certificate",
              },
            ],
          },
          {
            label: "Government Registration",
            children: [
              {
                label: "MSME Registration",
                href: "/services/startup/government-registration/msme-registration",
              },
              {
                label: "IEC Registration",
                href: "/services/startup/government-registration/iec-registration",
              },
              {
                label: "EPF Registration",
                href: "/services/startup/government-registration/epf-registration",
              },
              {
                label: "RERA Registration",
                href: "/services/startup/government-registration/rera-registration",
              },
              {
                label: "NSIC Registration",
                href: "/services/startup/government-registration/nsic-registration",
              },
              {
                label: "ESI Registration",
                href: "/services/startup/government-registration/esi-registration",
              },
              {
                label: "FIEO Registration",
                href: "/services/startup/government-registration/fieo-registration",
              },
              {
                label: "Building NOC",
                href: "/services/startup/government-registration/building-noc",
              },
              {
                label: "BOCW Act Registration",
                href: "/services/startup/government-registration/bocw-act-registration",
              },
              {
                label: "RERA Registration for Agents",
                href: "/services/startup/government-registration/rera-agents-registration",
              },
              {
                label: "RERA Registration For Promoters",
                href: "/services/startup/government-registration/rera-promoters-registration",
              },
              {
                label: "APEDA Registration",
                href: "/services/startup/government-registration/apeda-registration",
              },
              {
                label: "RNI Registration",
                href: "/services/startup/government-registration/rni-registration",
              },
              {
                label: "Spice Board Registration",
                href: "/services/startup/government-registration/spice-board-registration",
              },
              {
                label: "Guest House Registration",
                href: "/services/startup/government-registration/guest-house-registration",
              },
              {
                label: "Barcode Registration",
                href: "/services/startup/government-registration/barcode-registration",
              },
              {
                label: "World Manufacturer Identifier (WMI) Code",
                href: "/services/startup/government-registration/wmi-code",
              },
              {
                label: "Telemarketing Registration in India",
                href: "/services/startup/government-registration/telemarketing-registration",
              },
              {
                label: "Trusted Telecom Approval",
                href: "/services/startup/government-registration/trusted-telecom-approval",
              },
              {
                label: "Uplinking or Downlinking Channels Permission",
                href: "/services/startup/government-registration/uplinking-downlinking-permission",
              },
              {
                label: "PM-WANI Registration",
                href: "/services/startup/government-registration/pm-wani-registration",
              },
              {
                label: "Flipkart Seller Registration",
                href: "/services/startup/government-registration/flipkart-seller-registration",
              },
              {
                label: "Sanitary Import Permit",
                href: "/services/startup/government-registration/sanitary-import-permit",
              },
              {
                label: "NPOP Certification",
                href: "/services/startup/government-registration/npop-certification",
              },
              {
                label: "Coconut Board Registration",
                href: "/services/startup/government-registration/coconut-board-registration",
              },
              {
                label: "Drone Registration",
                href: "/services/startup/government-registration/drone-registration",
              },
              {
                label: "IEC Code Renewal",
                href: "/services/startup/government-registration/iec-renewal",
              },
              {
                label: "Political Party Registration",
                href: "/services/startup/government-registration/political-party-registration",
              },
            ],
          },
          {
            label: "NGO/Trust",
            children: [
              {
                label: "NGO Registration",
                href: "/services/startup/ngo-trust/ngo-registration",
              },
              {
                label: "80G and 12A Registration",
                href: "/services/startup/ngo-trust/80g-12a",
              },
              {
                label: "Section 8 Company Registration",
                href: "/services/startup/ngo-trust/section-8",
              },
              {
                label: "Society Registration",
                href: "/services/startup/ngo-trust/society",
              },
              {
                label: "FCRA Registration",
                href: "/services/startup/ngo-trust/fcra",
              },
              {
                label: "eAnudaan",
                href: "/services/e-anudaan-registration-for-ng-os-in-india",
              },
              {
                label: "Trust Registration",
                href: "/services/startup/ngo-trust/trust",
              },
              {
                label: "DARPAN/ Niti Ayog",
                href: "/services/darpan-niti-aayog-registration",
              },
              {
                label: "Strike off Section 8 Companies",
                href: "/services/ngo-trust/strike-off-section-8",
              },
              {
                label: "NGO CSR-1 Filing",
                href: "/services/startup/ngo-trust/csr-1",
              },
            ],
          },
          {
            label: "ISO",
            children: [
              {
                label: "ISO Registration",
                href: "/services/startup/iso-registration",
              },
              { label: "ISO 14001 EMS", href: "/services/startup/iso-14001" },
              { label: "ISO 22000 FSMS", href: "/services/startup/iso-22000" },
              {
                label: "ISO 9001 2015",
                href: "/services/startup/iso-9001-2015",
              },
              {
                label: "ISO 50001 Energy Management",
                href: "/services/startup/iso-50001",
              },
              {
                label: "ISO 45001 certification",
                href: "/services/startup/iso-45001",
              },
              {
                label: "ISO 20000 Certification",
                href: "/services/startup/iso-20000",
              },
              {
                label: "ISO 31000 Certification",
                href: "/services/startup/iso-31000",
              },
              {
                label: "ISO 13485 Certification",
                href: "/services/startup/iso-13485",
              },
              {
                label: "ISO 21101:2014 Certification",
                href: "/services/startup/iso-21101",
              },
              {
                label: "ISO 37001:2016 Certification",
                href: "/services/startup/iso-37001",
              },
              {
                label: "ISO 27001 ISMS Certification",
                href: "/services/startup/iso-27001",
              },
              {
                label: "ISO 16001 Certification",
                href: "/services/startup/iso-16001",
              },
              {
                label: "ISO 39001 Certification",
                href: "/services/startup/iso-39001",
              },
              {
                label: "ISO 2768-1 Certification",
                href: "/services/startup/iso-2768-1",
              },
            ],
          },
        ],
      },

      {
        label: "IP & Trademark",
        href: "/services/ipr",
        children: [
          {
            label: "Trademark",
            children: [
              {
                label: "Trademark Registration",
                href: "/services/ipr/trademark/trademark-registration",
              },
              {
                label: "Trademark Objection",
                href: "/services/ipr/trademark/trademark-objection",
              },
              {
                label: "Trademark Assignment",
                href: "/services/ipr/trademark/trademark-assignment",
              },
              {
                label: "Design Registration",
                href: "/services/ipr/trademark/design-registration",
              },
              {
                label: "Trademark Rectification",
                href: "/services/ipr/trademark/trademark-rectification",
              },
              {
                label: "Intellectual Property Dispute",
                href: "/services/ipr/trademark/intellectual-property-dispute",
              },
              {
                label: "International Trademark Registration",
                href: "/services/ipr/trademark/international-trademark-registration",
              },
              {
                label: "Trademark Renewal",
                href: "/services/ipr/trademark/trademark-renewal",
              },
              {
                label: "Trademark Classes Finder",
                href: "/services/ipr/trademark/trademark-classes-finder",
              },
              {
                label: "Trademark Hearing",
                href: "/services/ipr/trademark/trademark-hearing",
              },
            ],
          },
          {
            label: "TM Watch",
            children: [
              {
                label: "Compliance Calendar",
                href: "/services/ipr/tm-watch/compliance-calendar",
              },
              {
                label: "Trademark Watch Services",
                href: "/services/ipr/tm-watch/trademark-watch-services",
              },
              {
                label: "Trademark Monitoring",
                href: "/services/ipr/tm-watch/trademark-monitoring",
              },
            ],
          },
          {
            label: "International TM",
            children: [
              {
                label: "International Trademark Registration",
                href: "/services/ipr/international-tm/international-trademark-registration",
              },
              {
                label: "Trademark Registration USA",
                href: "/services/ipr/international-tm/trademark-registration-usa",
              },
              {
                label: "Trademark Registration Mauritius",
                href: "/services/ipr/international-tm/trademark-registration-mauritius",
              },
              {
                label: "Trademark Registration Dubai",
                href: "/services/ipr/international-tm/trademark-registration-dubai",
              },
              {
                label: "Trademark Registration France",
                href: "/services/ipr/international-tm/trademark-registration-france",
              },
              {
                label: "Trademark Registration Singapore",
                href: "/services/ipr/international-tm/trademark-registration-singapore",
              },
              {
                label: "UK Trademark Registration",
                href: "/services/ipr/international-tm/uk-trademark-registration",
              },
              {
                label: "Trademark Registration Luxembourg",
                href: "/services/ipr/international-tm/trademark-registration-luxembourg",
              },
              {
                label: "Trademark Registration Indonesia",
                href: "/services/ipr/international-tm/trademark-registration-indonesia",
              },
              {
                label: "Trademark Registration Poland",
                href: "/services/ipr/international-tm/trademark-registration-poland",
              },
              {
                label: "Trademark Registration Japan",
                href: "/services/ipr/international-tm/trademark-registration-japan",
              },
              {
                label: "Trademark Registration Germany",
                href: "/services/ipr/international-tm/trademark-registration-germany",
              },
              {
                label: "Trademark Registration Sri Lanka",
                href: "/services/ipr/international-tm/trademark-registration-sri-lanka",
              },
              {
                label: "Trademark Registration Egypt",
                href: "/services/ipr/international-tm/trademark-registration-egypt",
              },
            ],
          },
          {
            label: "Designs",
            children: [
              {
                label: "Design Registration",
                href: "/services/ipr/designs/design-registration",
              },
              {
                label: "Design Registration Renewal",
                href: "/services/ipr/designs/design-registration-renewal",
              },
            ],
          },
          {
            label: "GI",
            children: [
              {
                label: "Registration of Geographical Indication (GI)",
                href: "/services/ipr/gi/registration-of-gi",
              },
            ],
          },
          {
            label: "Copyright",
            children: [
              {
                label: "Copyright Registration",
                href: "/services/ipr/copyright/copyright-registration",
              },
              {
                label: "Copyright Disclaimer",
                href: "/services/ipr/copyright/copyright-disclaimer",
              },
              {
                label: "Copyright Licensing",
                href: "/services/ipr/copyright/copyright-licensing",
              },
              {
                label: "Copyright Objection",
                href: "/services/ipr/copyright/copyright-objection",
              },
              {
                label: "Copyright Assignment",
                href: "/services/ipr/copyright/copyright-assignment",
              },
            ],
          },
          {
            label: "Patent",
            children: [
              {
                label: "Patent Registration",
                href: "/services/ipr/patent/patent-registration",
              },
              {
                label: "Indian Patent Search",
                href: "/services/ipr/patent/indian-patent-search",
              },
              {
                label: "Patent Opposition",
                href: "/services/ipr/patent/patent-opposition",
              },
              {
                label: "Patent Revocation",
                href: "/services/ipr/patent/patent-revocation",
              },
            ],
          },
          {
            label: "Global Trademark Registration",
            children: [
              {
                label: "Trademark Registration in USA",
                href: "/services/ipr/global-trademark-registration/usa",
              },
              {
                label: "Trademark Registration in Mauritius",
                href: "/services/ipr/global-trademark-registration/mauritius",
              },
              {
                label: "Trademark Registration in Dubai",
                href: "/services/ipr/global-trademark-registration/dubai",
              },
              {
                label: "Trademark Registration in France",
                href: "/services/ipr/global-trademark-registration/france",
              },
              {
                label: "Trademark Registration in Singapore",
                href: "/services/ipr/global-trademark-registration/singapore",
              },
              {
                label: "UK Trademark Registration",
                href: "/services/ipr/global-trademark-registration/uk",
              },
              {
                label: "Trademark Registration in Luxembourg",
                href: "/services/ipr/global-trademark-registration/luxembourg",
              },
              {
                label: "Trademark Registration in Indonesia",
                href: "/services/ipr/global-trademark-registration/indonesia",
              },
              {
                label: "Trademark Registration in Poland",
                href: "/services/ipr/global-trademark-registration/poland",
              },
              {
                label: "Trademark Registration in Japan",
                href: "/services/ipr/global-trademark-registration/japan",
              },
            ],
          },
        ],
      },
      {
        label: "Compliance",
        href: "/services/compliance",
        children: [
          {
            label: "Tax Filing",
            children: [
              {
                label: "GST Registration",
                href: "/services/tax/tax-filing/gst-registration",
              },
              {
                label: "GST Return Filing",
                href: "/services/tax/tax-filing/gst-return-filing",
              },
              {
                label: "TDS Return Filing",
                href: "/services/tax/tax-filing/tds-return-filing",
              },
              {
                label: "Professional Tax Registration",
                href: "/services/tax/tax-filing/professional-tax-registration",
              },
              {
                label: "Income Tax Return Filing",
                href: "/services/tax/tax-filing/income-tax-return-filing",
              },
              {
                label: "GST Annual Return Filing",
                href: "/services/tax/tax-filing/gst-annual-return-filing",
              },
              {
                label: "GST LUT Form",
                href: "/services/tax/tax-filing/gst-lut-form",
              },
            ],
          },
          {
            label: "Service Related",
            children: [
              {
                label: "Service Level Agreement",
                href: "/services/tax/service-related/service-level-agreement",
              },
              {
                label: "Share Purchase Agreement",
                href: "/services/tax/service-related/share-purchase-agreement",
              },
              {
                label: "Franchise Agreement",
                href: "/services/tax/service-related/franchise-agreement",
              },
              {
                label: "Shareholder's Agreement",
                href: "/services/tax/service-related/shareholders-agreement",
              },
              {
                label: "Joint Venture Agreement",
                href: "/services/tax/service-related/joint-venture-agreement",
              },
            ],
          },
          {
            label: "Property Related",
            children: [
              {
                label: "Sale Deed Registration",
                href: "/services/tax/property-related/sale-deed-registration",
              },
              {
                label: "Gift Deed",
                href: "/services/tax/property-related/gift-deed",
              },
              {
                label: "Residential Rental Agreement",
                href: "/services/tax/property-related/residential-rental-agreement",
              },
              {
                label: "Commercial Rental Agreement",
                href: "/services/tax/property-related/commercial-rental-agreement",
              },
              {
                label: "Relinquishment Deed",
                href: "/services/tax/property-related/relinquishment-deed",
              },
              {
                label: "Probate of Will",
                href: "/services/tax/property-related/probate-of-will",
              },
            ],
          },
          {
            label: "Secretarial",
            children: [
              {
                label: "Winding Up of Private Limited Company",
                href: "/services/secretarial/winding-up-private-limited-company",
              },
              {
                label: "Closing a Limited Liability Partnership",
                href: "/services/secretarial/closing-llp",
              },
              {
                label: "Annual Compliance of a Pvt. Ltd. Company",
                href: "/services/secretarial/annual-compliance-pvt-ltd",
              },
              {
                label: "Annual Filing for LLP",
                href: "/services/secretarial/annual-filing-llp",
              },
              {
                label: "Event Based Compliances in a Company",
                href: "/services/secretarial/event-based-compliances",
              },
              {
                label: "Change in Object Clause",
                href: "/services/secretarial/change-object-clause",
              },
              {
                label: "Appointment and Resignation of Directors",
                href: "/services/secretarial/appointment-resignation-directors",
              },
              {
                label: "Change in Name Clause",
                href: "/services/secretarial/change-name-clause",
              },
              {
                label: "Removal of Director",
                href: "/services/secretarial/removal-director",
              },
              {
                label: "Nidhi Company Compliance",
                href: "/services/secretarial/nidhi-company-compliance",
              },
              {
                label: "Section 8 Company Compliance",
                href: "/services/secretarial/section-8-company-compliance",
              },
              {
                label: "NBFC Compliance",
                href: "/services/secretarial/nbfc-compliance",
              },
              {
                label: "Change in Registered Office",
                href: "/services/secretarial/change-registered-office",
              },
              {
                label: "Change in Share Capital",
                href: "/services/secretarial/change-share-capital",
              },
              {
                label: "Revival of Struck Off Companies",
                href: "/services/secretarial/revival-struck-off-companies",
              },
              {
                label: "MCA Compliance",
                href: "/services/secretarial/mca-compliance",
              },
              {
                label: "Change in Directors",
                href: "/services/secretarial/change-directors",
              },
              {
                label: "Change in LLP Agreement",
                href: "/services/secretarial/change-llp-agreement",
              },
              {
                label: "Liquidation of Company",
                href: "/services/secretarial/liquidation-company",
              },
              {
                label: "AGR-Return Filing",
                href: "/services/secretarial/agr-return-filing",
              },
              {
                label: "Form AOC-4",
                href: "/services/secretarial/form-aoc-4",
              },
              {
                label: "Form MGT-7",
                href: "/services/secretarial/form-mgt-7",
              },
              {
                label: "SPICe+ Form",
                href: "/services/secretarial/spice-form",
              },
              {
                label: "AGILE PRO S",
                href: "/services/secretarial/agile-pro-s",
              },
            ],
          },
          {
            label: "Tax Filing/Compliance",
            children: [
              {
                label: "GST Registration",
                href: "/services/tax/tax-filing-compliance/gst-registration",
              },
              {
                label: "GST Return Filing",
                href: "/services/tax/tax-filing-compliance/gst-return-filing",
              },
              {
                label: "TDS Return Filing",
                href: "/services/tax/tax-filing-compliance/tds-return-filing",
              },
              {
                label: "Professional Tax Registration",
                href: "/services/tax/tax-filing-compliance/professional-tax-registration",
              },
              {
                label: "Income Tax Return Filing",
                href: "/services/tax/tax-filing-compliance/income-tax-return-filing",
              },
              {
                label: "GST Annual Return Filing",
                href: "/services/tax/tax-filing-compliance/gst-annual-return-filing",
              },
              {
                label: "GST LUT Form",
                href: "/services/tax/tax-filing-compliance/gst-lut-form",
              },
              {
                label: "GST Compliance Services",
                href: "/services/tax/tax-filing-compliance/gst-compliance-services",
              },
              {
                label: "Income Tax Compliance",
                href: "/services/tax/tax-filing-compliance/income-tax-compliance",
              },
            ],
          },
          {
            label: "Accounting & CFO",
            children: [
              {
                label: "Due Diligence",
                href: "/services/accounting-cfo/due-diligence",
              },
              {
                label: "Business Plan",
                href: "/services/accounting-cfo/business-plan",
              },
              {
                label: "Virtual CFO Services",
                href: "/services/accounting-cfo/virtual-cfo-services",
              },
              {
                label: "Accounts Payable Service",
                href: "/services/accounting-cfo/accounts-payable-service",
              },
              {
                label: "Accounts Receivable Services",
                href: "/services/accounting-cfo/accounts-receivable-services",
              },
              {
                label: "Tax Audit",
                href: "/services/accounting-cfo/tax-audit",
              },
              {
                label: "Forensic Audit",
                href: "/services/accounting-cfo/forensic-audit",
              },
              {
                label: "Bookkeeping Services",
                href: "/services/accounting-cfo/bookkeeping-services",
              },
              {
                label: "Fundraising Services",
                href: "/services/accounting-cfo/fundraising-services",
              },
              {
                label: "Term sheet",
                href: "/services/accounting-cfo/term-sheet",
              },
              {
                label: "Manufacturing Audit",
                href: "/services/accounting-cfo/manufacturing-audit",
              },
              {
                label: "Technical Audit",
                href: "/services/accounting-cfo/technical-audit",
              },
              {
                label: "Factory Sanitation Audit",
                href: "/services/accounting-cfo/factory-sanitation-audit",
              },
              {
                label: "M2M Communications",
                href: "/services/accounting-cfo/m2m-communications",
              },
              {
                label: "Ethical Audits",
                href: "/services/accounting-cfo/ethical-audits",
              },
              {
                label: "Insurance Audit",
                href: "/services/accounting-cfo/insurance-audit",
              },
              {
                label: "Fractional CFO Services",
                href: "/services/accounting-cfo/fractional-cfo-services",
              },
            ],
          },
          {
            label: "Contracts & Agreements",
            children: [
              {
                label: "Service Level Agreement",
                href: "/services/contracts-agreements/service-level-agreement",
              },
              {
                label: "Share Purchase Agreement",
                href: "/services/contracts-agreements/share-purchase-agreement",
              },
              {
                label: "Franchise Agreement",
                href: "/services/contracts-agreements/franchise-agreement",
              },
              {
                label: "Sale Deed Registration",
                href: "/services/contracts-agreements/sale-deed-registration",
              },
              {
                label: "Gift Deed",
                href: "/services/contracts-agreements/gift-deed",
              },
              {
                label: "Residential Rental Agreement",
                href: "/services/contracts-agreements/residential-rental-agreement",
              },
              {
                label: "Commercial Rental Agreement",
                href: "/services/contracts-agreements/commercial-rental-agreement",
              },
              {
                label: "Relinquishment Deed",
                href: "/services/contracts-agreements/relinquishment-deed",
              },
              {
                label: "Probate of Will",
                href: "/services/contracts-agreements/probate-of-will",
              },
              {
                label: "Shareholder’s Agreement",
                href: "/services/contracts-agreements/shareholders-agreement",
              },
              {
                label: "Joint Venture Agreement",
                href: "/services/contracts-agreements/joint-venture-agreement",
              },
            ],
          },
          {
            label: "Legal Services",
            children: [
              {
                label: "Legal Notice",
                href: "/services/legal-services/legal-notice",
              },
              {
                label: "RERA Complaint",
                href: "/services/legal-services/rera-complaint",
              },
              {
                label: "Cheque Bounce Notice",
                href: "/services/legal-services/cheque-bounce-notice",
              },
              {
                label: "Consumer Complaint",
                href: "/services/legal-services/consumer-complaint",
              },
              {
                label: "Public Interest Litigation",
                href: "/services/legal-services/public-interest-litigation",
              },
              {
                label: "Caveat Petition",
                href: "/services/legal-services/caveat-petition",
              },
              {
                label: "Legal Heir Certificate",
                href: "/services/legal-services/legal-heir-certificate",
              },
              {
                label: "Section 8-Demand Notice",
                href: "/services/legal-services/section-8-demand-notice",
              },
              {
                label: "Succession Certificate in India",
                href: "/services/legal-services/succession-certificate",
              },
              {
                label: "Lease Agreement Drafting",
                href: "/services/legal-services/lease-agreement-drafting",
              },
              {
                label: "Will Drafting",
                href: "/services/legal-services/will-drafting",
              },
              {
                label: "Mutual Divorce",
                href: "/services/legal-services/mutual-divorce",
              },
              {
                label: "Marriage Registration",
                href: "/services/legal-services/marriage-registration",
              },
              {
                label: "Divorce Notice",
                href: "/services/legal-services/divorce-notice",
              },
              {
                label: "Property Registration",
                href: "/services/legal-services/property-registration",
              },
              {
                label: "Property Valuation",
                href: "/services/legal-services/property-valuation",
              },
              {
                label: "Property Verification",
                href: "/services/legal-services/property-verification",
              },
              {
                label: "Lease Registration",
                href: "/services/legal-services/lease-registration",
              },
              {
                label: "Will Registration",
                href: "/services/legal-services/will-registration",
              },
              {
                label: "Power of Attorney (POA)",
                href: "/services/legal-services/power-of-attorney",
              },
              {
                label: "Vendor Agreement",
                href: "/services/legal-services/vendor-agreement",
              },
              {
                label: "License Agreement",
                href: "/services/legal-services/license-agreement",
              },
              {
                label: "Legal Notice for Defamation",
                href: "/services/legal-services/legal-notice-defamation",
              },
              {
                label: "Legal Notice for Non-Payment of Salary",
                href: "/services/legal-services/legal-notice-non-payment-salary",
              },
              {
                label: "Quashing of FIR",
                href: "/services/legal-services/quashing-fir",
              },
              {
                label: "Asset Purchase Agreement",
                href: "/services/legal-services/asset-purchase-agreement",
              },
              {
                label: "Writ Petition",
                href: "/services/legal-services/writ-petition",
              },
              {
                label: "Domestic Violence",
                href: "/services/legal-services/domestic-violence",
              },
              {
                label: "Defamation Law in India",
                href: "/services/legal-services/defamation-law-india",
              },
              {
                label: "Legal Notice for Non-Payment of Dues",
                href: "/services/legal-services/legal-notice-non-payment-dues",
              },
              {
                label: "Online Dispute Resolution",
                href: "/services/legal-services/online-dispute-resolution",
              },
              {
                label: "Online Legal India Services",
                href: "/services/legal-services/online-legal-india",
              },
              {
                label: "Company Dispute Resolution",
                href: "/services/legal-services/company-dispute-resolution",
              },
              {
                label: "Consumer Dispute Resolution",
                href: "/services/legal-services/consumer-dispute-resolution",
              },
            ],
          },
          {
            label: "Convert Your Business",
            children: [
              {
                label: "Secretarial Audit",
                href: "/services/convert-your-business/secretarial-audit",
              },
              {
                label: "Sole Proprietorship to Pvt. Ltd. Company",
                href: "/services/convert-your-business/sole-to-pvt",
              },
              {
                label: "Conversion of Pvt. Ltd. to Public Limited",
                href: "/services/convert-your-business/pvt-to-public",
              },
              {
                label: "Conversion of LLP to Private Company",
                href: "/services/convert-your-business/llp-to-private-company",
              },
              {
                label: "Partnership Firm into Pvt. Ltd. Company",
                href: "/services/convert-your-business/partnership-to-pvt-ltd",
              },
            ],
          },
        ],
      },

      {
        label: "Regulatory",
        href: "/services/regulatory",
        children: [
          {
            label: "Legal Metrology",
            children: [
              {
                label: "Legal Metrology Act Registration",
                href: "/services/regulatory/legal-metrology/act-registration",
              },
              {
                label: "Model Approval Certificate for Weights and Measures",
                href: "/services/regulatory/legal-metrology/model-approval-certificate",
              },
              {
                label: "LMPC Importer License",
                href: "/services/regulatory/legal-metrology/lmpc-importer-license",
              },
              {
                label: "Legal Metrology Dealer License",
                href: "/services/regulatory/legal-metrology/dealer-license",
              },
              {
                label: "Legal Metrology Manufacturer License",
                href: "/services/regulatory/legal-metrology/manufacturer-license",
              },
              {
                label: "Legal Metrology Repairer License",
                href: "/services/regulatory/legal-metrology/repairer-license",
              },
              {
                label: "Packaged Commodity Registration",
                href: "/services/regulatory/legal-metrology/packaged-commodity-registration",
              },
              {
                label: "Legal Metrology License Renewal",
                href: "/services/regulatory/legal-metrology/license-renewal",
              },
              {
                label: "Legal Metrology Compliance & Audit",
                href: "/services/regulatory/legal-metrology/compliance-audit",
              },
            ],
          },
          {
            label: "BIS",
            children: [
              {
                label: "BIS Registration",
                href: "/services/regulatory/bis/bis-registration",
              },
              {
                label: "Eco Mark Scheme Certification",
                href: "/services/regulatory/bis/eco-mark-scheme-certification",
              },
              {
                label: "ISI Mark Certification",
                href: "/services/regulatory/bis/isi-mark-certification",
              },
              {
                label: "BIS CRS Registration",
                href: "/services/regulatory/bis/bis-crs-registration",
              },
              {
                label: "BIS LAB Recognition Scheme",
                href: "/services/regulatory/bis/bis-lab-recognition-scheme",
              },
              {
                label: "Hallmark Registration",
                href: "/services/regulatory/bis/hallmark-registration",
              },
              {
                label: "Assaying and Hallmarking Centre",
                href: "/services/regulatory/bis/assaying-hallmarking-centre",
              },
              {
                label: "BIS CRS Certification for Power Banks",
                href: "/services/regulatory/bis/bis-crs-certification-power-banks",
              },
              {
                label: "AGMARK License",
                href: "/services/regulatory/bis/agmark-license",
              },
              {
                label: "BIS Certification for Toys",
                href: "/services/regulatory/bis/bis-certification-for-toys",
              },
              {
                label: "FMCS BIS Certification",
                href: "/services/regulatory/bis/fmcs-bis-certification",
              },
              {
                label: "Development, Planning & Implementation of CSR Strategy",
                href: "/services/regulatory/bis/csr-strategy-implementation",
              },
            ],
          },
          {
            label: "CDSCO",
            children: [
              {
                label: "Drug License",
                href: "/services/regulatory/cdsco/drug-license",
              },
              {
                label: "Retail Drug License",
                href: "/services/regulatory/cdsco/retail-drug-license",
              },
              {
                label: "Manufacturing Drug License",
                href: "/services/regulatory/cdsco/manufacturing-drug-license",
              },
              {
                label: "Wholesale Drug License",
                href: "/services/regulatory/cdsco/wholesale-drug-license",
              },
              {
                label: "Medical Device Registration",
                href: "/services/regulatory/cdsco/medical-device-registration",
              },
              {
                label: "CDSCO Registration",
                href: "/services/regulatory/cdsco/cdsco-registration",
              },
              {
                label: "CDSCO Cosmetic Import Registration",
                href: "/services/regulatory/cdsco/cdsco-cosmetic-import-registration",
              },
              {
                label: "CDSCO Medical Device Import License",
                href: "/services/regulatory/cdsco/cdsco-medical-device-import-license",
              },
              {
                label: "Cosmetic Manufacturing License",
                href: "/services/regulatory/cdsco/cosmetic-manufacturing-license",
              },
              {
                label: "In Vitro Diagnostic Device Manufacturing License",
                href: "/services/regulatory/cdsco/in-vitro-diagnostic-device-manufacturing-license",
              },
              {
                label: "InVitro Diagnostic Device Import License",
                href: "/services/regulatory/cdsco/invitro-diagnostic-device-import-license",
              },
              {
                label: "Drug Export NOC",
                href: "/services/regulatory/cdsco/drug-export-noc",
              },
              {
                label: "Dual-Use NOC",
                href: "/services/regulatory/cdsco/dual-use-noc",
              },
              {
                label: "CDSCO Test License",
                href: "/services/regulatory/cdsco/cdsco-test-license",
              },
              {
                label: "ADC NOC",
                href: "/services/regulatory/cdsco/adc-noc",
              },
              {
                label: "CDSCO Drugs Import License",
                href: "/services/regulatory/cdsco/cdsco-drugs-import-license",
              },
            ],
          },
          {
            label: "SEBI",
            children: [
              {
                label: "Alternative Investment Fund Registration",
                href: "/services/regulatory/sebi/alternative-investment-fund-registration",
              },
              {
                label: "Mergers and Acquisitions",
                href: "/services/regulatory/sebi/mergers-and-acquisitions",
              },
              {
                label: "Recovery of Shares",
                href: "/services/regulatory/sebi/recovery-of-shares",
              },
              {
                label: "Merchant Banker License",
                href: "/services/regulatory/sebi/merchant-banker-license",
              },
              {
                label: "AMFI Registration",
                href: "/services/regulatory/sebi/amfi-registration",
              },
              {
                label: "Collective Investment Scheme",
                href: "/services/regulatory/sebi/collective-investment-scheme",
              },
              {
                label: "Registration of Underwriters with SEBI",
                href: "/services/regulatory/sebi/registration-underwriters",
              },
              {
                label: "PMS Registration SEBI",
                href: "/services/regulatory/sebi/pms-registration",
              },
              {
                label: "Insurance Repository Registration",
                href: "/services/regulatory/sebi/insurance-repository-registration",
              },
            ],
          },
          {
            label: "IRDA",
            children: [
              {
                label: "Insurance Company License",
                href: "/services/regulatory/irda/insurance-company-license",
              },
              {
                label: "Insurance Web Aggregator License",
                href: "/services/regulatory/irda/insurance-web-aggregator-license",
              },
              {
                label: "Insurance Broker License",
                href: "/services/regulatory/irda/insurance-broker-license",
              },
              {
                label: "Insurance Surveyors and Loss Assessors Registration",
                href: "/services/regulatory/irda/insurance-surveyors-loss-assessors-registration",
              },
              {
                label: "Insurance Marketing Firm",
                href: "/services/regulatory/irda/insurance-marketing-firm",
              },
              {
                label: "Insurance Self-Network Platform",
                href: "/services/regulatory/irda/insurance-self-network-platform",
              },
            ],
          },
          {
            label: "FEMA",
            children: [
              {
                label: "FEMA Compliance",
                href: "/services/regulatory/fema/fema-compliance",
              },
              {
                label: "Liaison Office Registration",
                href: "/services/regulatory/fema/liaison-office-registration",
              },
              {
                label: "Branch Office Registration",
                href: "/services/regulatory/fema/branch-office-registration",
              },
              {
                label: "Project Office Registration",
                href: "/services/regulatory/fema/project-office-registration",
              },
            ],
          },
          {
            label: "Telecom",
            children: [
              {
                label: "UL VNO License",
                href: "/services/regulatory/telecom/ul-vno-license",
              },
              {
                label: "WPC Import License",
                href: "/services/regulatory/telecom/wpc-import-license",
              },
              {
                label: "IPLC License",
                href: "/services/regulatory/telecom/iplc-license",
              },
              {
                label: "Non-Network License Services",
                href: "/services/regulatory/telecom/non-network-license-services",
              },
              {
                label: "Network License",
                href: "/services/regulatory/telecom/network-license",
              },
              {
                label: "Access Service License Registration",
                href: "/services/regulatory/telecom/access-service-license-registration",
              },
              {
                label: "DPL/NDPL License",
                href: "/services/regulatory/telecom/dpl-ndpl-license",
              },
              {
                label: "Demonstration License",
                href: "/services/regulatory/telecom/demonstration-license",
              },
              {
                label: "FCC Certification",
                href: "/services/regulatory/telecom/fcc-certification",
              },
            ],
          },
        ],
      },

      {
        label: "Environmental",
        href: "/services/environmental",
        children: [
          {
            label: "Pollution NOC",
            children: [
              {
                label: "Fire Department NOC",
                href: "/services/environmental/pollution-noc/fire-department-noc",
              },
              {
                label: "Delhi Pollution Control Committee",
                href: "/services/environmental/pollution-noc/dpcc",
              },
              {
                label: "Delhi | Lucknow Pollution Control Board",
                href: "/services/environmental/pollution-noc/up-pcb",
              },
              {
                label: "NOC Pollution Control Board",
                href: "/services/environmental/pollution-noc/noc-pcb",
              },
              {
                label: "CGWA-Water Boring",
                href: "/services/environmental/pollution-noc/cgwa-water-boring",
              },
              {
                label: "E-waste License for Dismantling",
                href: "/services/environmental/pollution-noc/e-waste-dismantling-license",
              },
              {
                label: "License for charging station in UP",
                href: "/services/environmental/pollution-noc/license-charging-station-up",
              },
              {
                label: "Phase II Soil and Groundwater Investigations",
                href: "/services/environmental/pollution-noc/phase-ii-soil-groundwater-investigations",
              },
              {
                label: "Consent for Establishment (CFE) from SPCB",
                href: "/services/environmental/pollution-noc/consent-for-establishment",
              },
            ],
          },
          {
            label: "E-Waste Management",
            children: [
              {
                label: "EPR Registration",
                href: "/services/environmental/e-waste-management/epr-registration",
              },
              {
                label: "Refurbisher Authorization and License",
                href: "/services/environmental/e-waste-management/refurbisher-authorization",
              },
              {
                label: "PRO Authorization",
                href: "/services/environmental/e-waste-management/pro-authorization",
              },
              {
                label: "Plastic Waste Authorization",
                href: "/services/environmental/e-waste-management/plastic-waste-authorization",
              },
              {
                label: "E-Waste Recycling Authorization",
                href: "/services/environmental/e-waste-management/e-waste-recycling-authorization",
              },
              {
                label: "EPR Authorization for E-waste",
                href: "/services/environmental/e-waste-management/epr-authorization-e-waste",
              },
              {
                label: "EPR Post Compliance (E-Waste)",
                href: "/services/environmental/e-waste-management/epr-post-compliance",
              },
              {
                label: "Authorization for Export of E-waste",
                href: "/services/environmental/e-waste-management/authorization-export-e-waste",
              },
              {
                label: "EPR Target Fulfilment",
                href: "/services/environmental/e-waste-management/epr-target-fulfilment",
              },
              {
                label: "EPR Authorization For Battery Waste",
                href: "/services/environmental/e-waste-management/epr-authorization-battery-waste",
              },
            ],
          },
          {
            label: "Plastic Waste Management",
            children: [
              {
                label: "EPR Authorization for Plastic Waste Management",
                href: "/services/environmental/plastic-waste-management/epr-authorization-plastic-waste",
              },
              {
                label: "EPR Post Compliance – Plastic Waste",
                href: "/services/environmental/plastic-waste-management/epr-post-compliance-plastic-waste",
              },
              {
                label: "Plastic Waste Recycling Plant & PWM",
                href: "/services/environmental/plastic-waste-management/plastic-waste-recycling-plant-pwm",
              },
              {
                label: "Plastic Waste Processors Authorisation",
                href: "/services/environmental/plastic-waste-management/plastic-waste-processors-authorization",
              },
              {
                label: "EPR Fulfilment For Plastic Waste Management",
                href: "/services/environmental/plastic-waste-management/epr-fulfilment-plastic-waste-management",
              },
            ],
          },
          {
            label: "Hazardous Waste Management",
            children: [
              {
                label: "Solid Waste Management Authorization",
                href: "/services/environmental/hazardous-waste-management/solid-waste-management-authorization",
              },
              {
                label: "Hazardous Waste Management Authorization",
                href: "/services/environmental/hazardous-waste-management/hazardous-waste-management-authorization",
              },
              {
                label: "Authorization for Import of Hazardous Waste",
                href: "/services/environmental/hazardous-waste-management/authorization-import-hazardous-waste",
              },
              {
                label: "Authorization for Export of Hazardous Waste",
                href: "/services/environmental/hazardous-waste-management/authorization-export-hazardous-waste",
              },
              {
                label: "Bio Medical Waste Recycling Plant",
                href: "/services/environmental/hazardous-waste-management/bio-medical-waste-recycling-plant",
              },
              {
                label: "Hazardous Waste Export Authorization",
                href: "/services/environmental/hazardous-waste-management/hazardous-waste-export-authorization",
              },
              {
                label: "Land Waste Management",
                href: "/services/environmental/hazardous-waste-management/land-waste-management",
              },
              {
                label: "Hazardous Waste Management and Compliance Assurance",
                href: "/services/environmental/hazardous-waste-management/hazardous-waste-management-compliance-assurance",
              },
              {
                label: "Industrial Waste Management",
                href: "/services/environmental/hazardous-waste-management/industrial-waste-management",
              },
            ],
          },
          {
            label: "Battery Waste Management",
            children: [
              {
                label: "New Lead Acid Battery Import License",
                href: "/services/environmental/battery-waste-management/new-lead-acid-battery-import-license",
              },
              {
                label: "Lithium-Ion Battery Import License",
                href: "/services/environmental/battery-waste-management/lithium-ion-battery-import-license",
              },
              {
                label: "Registration for Lead Acid Battery Recycling",
                href: "/services/environmental/battery-waste-management/lead-acid-battery-recycling-registration",
              },
              {
                label: "Registration for Scrap Battery Import",
                href: "/services/environmental/battery-waste-management/scrap-battery-import-registration",
              },
            ],
          },
          {
            label: "Environmental Licensing",
            children: [
              {
                label: "Authorized Vehicle Scrapping Facility (AVSF)",
                href: "/services/environmental/environmental-licensing/authorized-vehicle-scrapping-facility",
              },
              {
                label: "TSDF Facility Services",
                href: "/services/environmental/environmental-licensing/tsdf-facility-services",
              },
              {
                label: "iCAT Certification",
                href: "/services/environmental/environmental-licensing/icat-certification",
              },
              {
                label: "Carbon Credit Accounting",
                href: "/services/environmental/environmental-licensing/carbon-credit-accounting",
              },
              {
                label: "LEED Zero Carbon Certification",
                href: "/services/environmental/environmental-licensing/leed-zero-carbon-certification",
              },
              {
                label: "LEED Zero Water Certification",
                href: "/services/environmental/environmental-licensing/leed-zero-water-certification",
              },
              {
                label: "Green Building Certification",
                href: "/services/environmental/environmental-licensing/green-building-certification",
              },
              {
                label: "PEFC Certification",
                href: "/services/environmental/environmental-licensing/pefc-certification",
              },
              {
                label: "FSC Certification",
                href: "/services/environmental/environmental-licensing/fsc-certification",
              },
              {
                label: "Vriksh Certification",
                href: "/services/environmental/environmental-licensing/vriksh-certification",
              },
              {
                label: "Carbon Footprint Calculation Consulting",
                href: "/services/environmental/environmental-licensing/carbon-footprint-consulting",
              },
            ],
          },
          {
            label: "Environmental Advisory",
            children: [
              {
                label: "Environment, Social and Governance (ESG) Strategies",
                href: "/services/environmental/environmental-advisory/esg-strategies",
              },
              {
                label: "Construction and Demolition (C&D) Waste Recycling",
                href: "/services/environmental/environmental-advisory/cd-waste-recycling",
              },
              {
                label: "Risk Assessment",
                href: "/services/environmental/environmental-advisory/risk-assessment",
              },
              {
                label:
                  "Supply Chain and Human Rights and Environmental Due Diligence",
                href: "/services/environmental/environmental-advisory/supply-chain-human-rights-due-diligence",
              },
              {
                label: "Carbon Credit Trading Scheme",
                href: "/services/environmental/environmental-advisory/carbon-credit-trading",
              },
              {
                label: "Environmental Due Diligence Services",
                href: "/services/environmental/environmental-advisory/environmental-due-diligence",
              },
            ],
          },
          {
            label: "EIA",
            children: [
              {
                label: "State Pollution Control Board (SPCB) - NOC",
                href: "/services/environmental/eia/spcb-noc",
              },
              {
                label: "Environmental Auditing",
                href: "/services/environmental/eia/environmental-auditing",
              },
              {
                label: "Environmental Clearance",
                href: "/services/environmental/eia/environmental-clearance",
              },
              {
                label: "Environmental Impact Assessment (EIA)",
                href: "/services/environmental/eia/environmental-impact-assessment",
              },
              {
                label: "Hydrogeological Survey Report",
                href: "/services/environmental/eia/hydrogeological-survey-report",
              },
              {
                label: "Half-Yearly Environmental Compliance",
                href: "/services/environmental/eia/half-yearly-compliance",
              },
              {
                label: "Social Impact Assessment",
                href: "/services/environmental/eia/social-impact-assessment",
              },
              {
                label: "Wildlife Conservation Plan",
                href: "/services/environmental/eia/wildlife-conservation-plan",
              },
              {
                label: "Environmental Management Plan Report",
                href: "/services/environmental/eia/environmental-management-plan-report",
              },
              {
                label: "Consent for Operation (CFO)",
                href: "/services/environmental/eia/consent-for-operation",
              },
              {
                label: "Extended Producer Responsibility",
                href: "/services/environmental/eia/extended-producer-responsibility",
              },
              {
                label: "Soil Testing",
                href: "/services/environmental/eia/soil-testing",
              },
              {
                label: "CDP Reporting",
                href: "/services/environmental/eia/cdp-reporting",
              },
            ],
          },
          {
            label: "Environmental Industry",
            children: [
              {
                label: "ESDD in Food Processing Industry",
                href: "/services/environmental/environmental-industry/esdd-food-processing-industry",
              },
              {
                label: "ESDD in Tobacco Industry",
                href: "/services/environmental/environmental-industry/esdd-tobacco-industry",
              },
              {
                label: "ESDD in Aerospace Industry",
                href: "/services/environmental/environmental-industry/esdd-aerospace-industry",
              },
              {
                label: "ESDD in Renewable Energy Industry",
                href: "/services/environmental/environmental-industry/esdd-renewable-energy-industry",
              },
              {
                label: "ESDD in Financial & Banking Sector",
                href: "/services/environmental/environmental-industry/esdd-financial-banking-sector",
              },
              {
                label: "ESDD in Dairy Industry",
                href: "/services/environmental/environmental-industry/esdd-dairy-industry",
              },
              {
                label: "ESDD in the Sugar Industry",
                href: "/services/environmental/environmental-industry/esdd-sugar-industry",
              },
              {
                label: "ESDD in Iron and Steel Industry",
                href: "/services/environmental/environmental-industry/esdd-iron-steel-industry",
              },
              {
                label: "ESDD in Agricultural Equipment Manufacturing Industry",
                href: "/services/environmental/environmental-industry/esdd-agricultural-equipment-manufacturing",
              },
              {
                label: "ESDD in Solar Energy Industry",
                href: "/services/environmental/environmental-industry/esdd-solar-energy-industry",
              },
              {
                label: "ESDD in Furniture and Fixtures Industry",
                href: "/services/environmental/environmental-industry/esdd-furniture-fixtures-industry",
              },
            ],
          },
        ],
      },
    ],
  },
  { label: "Resources", href: "/blog" },
  { label: "Sarthies", href: "/sarthi" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  {
    label: "Other",
    isSimpleDropdown: true,
    children: [
      { label: "Careers", href: "/careers" },
      { label: "Partner Us", href: "/partner-us" },
      { label: "BGC Login", href: "https://next.telecrm.in" },
      { label: "Employee Login", href: "https://kredily.com/hrms-payroll-software/" },
      { label: "MarkedEDGE Login", href: "https://markededge.in" },
      { label: "NGO Grooming", href: "https://ngogrooming.in" },
      { label: "Gallery", href: "https://share.google/3VoFsfXgjXtG0jKBL" },
    ]
  },
];

export default function Navigation() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserTypeModal, setShowUserTypeModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [hoveredSubItem, setHoveredSubItem] = useState<string | null>(null);
  const [hoveredNestedItem, setHoveredNestedItem] = useState<string | null>(
    null
  );
  const [hoverTimeouts, setHoverTimeouts] = useState<{
    item?: NodeJS.Timeout;
    subItem?: NodeJS.Timeout;
    nestedItem?: NodeJS.Timeout;
  }>({});
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [megaSearchQuery, setMegaSearchQuery] = useState("");
  const [isMegaSearchExpanded, setIsMegaSearchExpanded] = useState(false);
  const [isMegaMenuAtBottom, setIsMegaMenuAtBottom] = useState(false);

  // Global Ctrl+K / Cmd+K shortcut to open search
  useEffect(() => {
    setMounted(true);
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const handleScroll = () => {
    if (window.scrollY > 100) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const clearAllTimeouts = () => {
    Object.values(hoverTimeouts).forEach((timeout) => {
      if (timeout) clearTimeout(timeout);
    });
    setHoverTimeouts({});
  };

  const handleMouseEnter = (itemLabel: string) => {
    clearAllTimeouts();

    const timeout = setTimeout(() => {
      setHoveredItem(itemLabel);
      // Auto-select first sub-item when mega menu opens
      const item = navigationItems.find((item) => item.label === itemLabel);
      if (item?.children && item.children.length > 0) {
        const firstSubItem = item.children[0];
        setHoveredSubItem(firstSubItem.label);
        // Auto-select first nested item if it has children
        if ("children" in firstSubItem && firstSubItem.children && firstSubItem.children.length > 0) {
          const firstNestedWithChildren = firstSubItem.children.find(
            (nested: any) =>
              "children" in nested &&
              nested.children &&
              nested.children.length > 0
          );
          if (firstNestedWithChildren) {
            setHoveredNestedItem(firstNestedWithChildren.label);
          }
        }
      }
    }, HOVER_DURATION);

    setHoverTimeouts((prev) => ({ ...prev, item: timeout }));
  };

  const handleMouseLeave = () => {
    clearAllTimeouts();
    setHoveredItem(null);
    setHoveredSubItem(null);
    setHoveredNestedItem(null);
    setMegaSearchQuery("");
    setIsMegaSearchExpanded(false);
    setIsMegaMenuAtBottom(false);
  };

  const handleSubItemMouseEnter = (subItemLabel: string) => {
    clearAllTimeouts();

    const timeout = setTimeout(() => {
      setHoveredSubItem(subItemLabel);
      // Auto-select first nested item if it has children
      const currentItem = navigationItems.find(
        (item) => item.label === hoveredItem
      );
      const currentSubItem = currentItem?.children?.find(
        (subItem) => subItem.label === subItemLabel
      );

      if (currentSubItem && "children" in currentSubItem && currentSubItem.children && currentSubItem.children.length > 0) {
        const firstNestedWithChildren = currentSubItem.children.find(
          (nested: any) =>
            "children" in nested &&
            nested.children &&
            nested.children.length > 0
        );
        if (firstNestedWithChildren) {
          setHoveredNestedItem(firstNestedWithChildren.label);
        }
      }
    }, HOVER_DURATION);

    setHoverTimeouts((prev) => ({ ...prev, subItem: timeout }));
  };

  const handleNestedItemMouseEnter = (nestedItemLabel: string) => {
    clearAllTimeouts();

    const timeout = setTimeout(() => {
      setHoveredNestedItem(nestedItemLabel);
    }, HOVER_DURATION);

    setHoverTimeouts((prev) => ({ ...prev, nestedItem: timeout }));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
  };

  // Only allow transparent nav on the homepage — internal pages always get a solid navbar
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isTransparent = isHomePage && !isScrolled;
  const isLight = mounted ? (resolvedTheme === "light") : true; // Default to light if not mounted
  
  // When transparent, text is always white. When scrolled, it matches the theme foreground.
const navTextColor =
  isTransparent && !isLight
    ? "text-white"
    : "text-foreground";

const navTextMuted =
  isTransparent && !isLight
    ? "text-white/80"
    : "text-foreground/80";

const hoverTextColor =
  isTransparent && !isLight
    ? "hover:text-white"
    : "hover:text-accent";

const navMenuBtnColor =
  isTransparent && !isLight
    ? "text-white"
    : "text-foreground";
  // Logo logic: Use the dark logo when the background is solid white (light mode, scrolled).
const currentLogoSrc =
  isLight
    ? "/LOGO_BP_DAY.png"
    : "/logo_white.png";

  return (
    <>
    <nav
  className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-in-out
        ${isScrolled 
          ? "top-0 bg-background/95 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-b border-border/50" 
          : "top-14 bg-background/70 backdrop-blur-md border-b border-border/20"} 
        dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]`}
>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20 w-full">
            {/* LEFT: logo + socials */}
            <div className="flex items-center gap-10">
              {/* Logo */}
              <Link href="/" className="flex items-center flex-shrink-0">
                <img
                  src={currentLogoSrc}
                  alt="BlackPapers"
                  className="h-10 md:h-14 w-auto object-contain transition-all duration-300"
                />
              </Link>

            
            </div>

            {/* RIGHT: nav items + Search + Login + CTA (Desktop) */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <nav className="flex items-center gap-6 lg:gap-8">
                {navigationItems.map((item) => (
                  <div key={item.label} className="relative">
                    {item.children ? (
                      <div
                        className="relative"
                        onMouseEnter={() => handleMouseEnter(item.label)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <button className={`flex items-center gap-1 transition-colors underline-hover whitespace-nowrap font-semibold text-sm uppercase tracking-wide ${navTextMuted} ${hoverTextColor}`}>
                          {item.label} <ChevronDown className="w-4 h-4 opacity-60" />
                        </button>

                        {/* Dropdown Menu */}
                        {hoveredItem === item.label && (
                          "isSimpleDropdown" in item && item.isSimpleDropdown ? (
                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4">
                              <div className="bg-gradient-to-br from-slate-900/98 to-slate-800/98 backdrop-blur-xl shadow-2xl py-4 min-w-[240px] rounded-2xl border border-white/10 animate-in fade-in-0 slide-in-from-top-2 duration-200">
                                <ul className="flex flex-col">
                                  {item.children.map((child: any) => (
                                    <li key={child.label}>
                                      <Link 
                                        href={child.href || "#"} 
                                        target={child.href?.startsWith("http") ? "_blank" : undefined}
                                        rel={child.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                                        className="block px-6 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                                      >
                                        {child.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          ) : (
                            <div className="absolute top-full left-0 pt-4 z-50">
                              <div className="relative group/mega">
                                {/* Scroll Indicator (Bottom Right) */}
                                <div className={`absolute bottom-6 right-8 z-20 pointer-events-none text-white/60 animate-bounce flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 transition-opacity duration-300 shadow-lg ${isMegaMenuAtBottom ? "opacity-0" : "opacity-70 group-hover/mega:opacity-100"}`}>
                                  <span className="text-xs font-semibold uppercase tracking-widest">Scroll</span>
                                  <ChevronDown className="w-4 h-4" />
                                </div>
                                
                                {/* Integrated Search Box (Top Right) */}
                                <div className="absolute top-6 right-6 z-30">
                                  <div className="relative flex items-center justify-end group">
                                    <input 
                                      type="text" 
                                      value={megaSearchQuery}
                                      onChange={(e) => setMegaSearchQuery(e.target.value)}
                                      onFocus={() => setIsMegaSearchExpanded(true)}
                                      onBlur={() => {
                                        if (!megaSearchQuery) setIsMegaSearchExpanded(false);
                                      }}
                                      placeholder="Search all services..." 
                                      className={`bg-slate-900/90 backdrop-blur-md border rounded-full py-2.5 pr-4 text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-300 ease-out shadow-lg ${isMegaSearchExpanded ? "w-64 pl-11 border-white/30 shadow-purple-500/20" : "w-11 pl-11 opacity-0 cursor-pointer border-transparent"}`}
                                    />
                                    <button 
                                      onClick={(e) => {
                                        e.preventDefault();
                                        if (!isMegaSearchExpanded) {
                                          setIsMegaSearchExpanded(true);
                                        } else {
                                          setIsSearchOpen(true);
                                        }
                                      }}
                                      className={`absolute left-0 top-0 bottom-0 flex items-center justify-center transition-all duration-300 ${isMegaSearchExpanded ? "w-11 text-white hover:text-purple-400" : "w-11 text-white/70 bg-white/5 rounded-full border border-white/10 shadow-sm group-hover:bg-white/10 group-hover:scale-110"}`}
                                    >
                                      <Search className={`transition-colors ${isMegaSearchExpanded ? "w-4 h-4 text-purple-400" : "w-5 h-5"}`} />
                                    </button>
                                  </div>
                                </div>

                              <div 
                                className="bg-gradient-to-br from-slate-900/98 via-slate-800/98 to-slate-900/98 backdrop-blur-xl shadow-2xl py-8 px-6 min-w-[900px] max-h-[80vh] overflow-y-auto rounded-2xl border border-white/10 animate-in fade-in-0 slide-in-from-top-2 duration-200 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent hover:scrollbar-thumb-white/30 relative"
                                onScroll={(e) => {
                                  const target = e.currentTarget;
                                  const isBottom = Math.abs(target.scrollHeight - target.scrollTop - target.clientHeight) < 10;
                                  if (isBottom !== isMegaMenuAtBottom) {
                                    setIsMegaMenuAtBottom(isBottom);
                                  }
                                }}
                              >
                                {" "}
                                {megaSearchQuery ? (
                                  <div className="min-h-[300px]">
                                    <h3 className="text-white/50 text-sm font-semibold mb-6 px-2">Search Results for "{megaSearchQuery}"</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                      {(() => {
                                        const results: any[] = [];
                                        const query = megaSearchQuery.toLowerCase();
                                        if (item.children) {
                                          item.children.forEach((sub: any) => {
                                            if (sub.children) {
                                              sub.children.forEach((nested: any) => {
                                                if (nested.children) {
                                                  nested.children.forEach((link: any) => {
                                                    if (link.label.toLowerCase().includes(query)) {
                                                      results.push({ ...link, parent: nested.label });
                                                    }
                                                  });
                                                }
                                              });
                                            }
                                          });
                                        }
                                        
                                        if (results.length === 0) {
                                          return <div className="col-span-full flex flex-col items-center justify-center text-white/40 py-20">
                                            <Search className="w-12 h-12 mb-4 opacity-20" />
                                            <p>No services found matching "{megaSearchQuery}"</p>
                                          </div>;
                                        }

                                        return results.map((link, idx) => (
                                          <Link
                                            key={idx}
                                            href={link.href || "#"}
                                            className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all group flex flex-col"
                                          >
                                            <span className="text-white font-medium text-sm group-hover:text-purple-400 transition-colors">{link.label}</span>
                                            <span className="text-[11px] text-white/40 mt-1.5 uppercase tracking-wider">{link.parent}</span>
                                          </Link>
                                        ));
                                      })()}
                                    </div>
                                  </div>
                                ) : (
                                  <>
                            {/* Top Row - Main Categories (Horizontal) */}
                            <div className="flex gap-2 mb-8 pb-6 border-b border-gradient-to-r from-transparent via-white/20 to-transparent pr-12">
                              {item.children.map((subItem) => (
                                <div
                                  key={subItem.label}
                                  className={`group relative flex items-center gap-2 px-6 py-3 text-white cursor-pointer transition-all duration-300 rounded-xl font-medium ${hoveredSubItem === subItem.label
                                      ? "bg-gradient-to-r from-purple-600/40 to-blue-600/30 text-white shadow-lg shadow-purple-500/20 ring-1 ring-purple-400/30 transform scale-[1.03]"
                                      : "hover:bg-white/10 hover:text-white hover:shadow-md"
                                    }`}
                                  onMouseEnter={() =>
                                    handleSubItemMouseEnter(subItem.label)
                                  }
                                  onMouseLeave={() => {
                                    if (hoverTimeouts.subItem) {
                                      clearTimeout(hoverTimeouts.subItem);
                                      setHoverTimeouts((prev) => ({
                                        ...prev,
                                        subItem: undefined,
                                      }));
                                    }
                                  }}
                                >
                                  <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/20 transition-colors">
                                    <ChevronDown
                                      className={`w-4 h-4 transition-transform duration-300 ${hoveredSubItem === subItem.label
                                          ? "rotate-[-90deg]"
                                          : ""
                                        }`}
                                    />
                                  </div>
                                  <span className="relative z-10">
                                    {subItem.label}
                                  </span>
                                  {/* Animated underline */}
                                  <div
                                    className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 transition-all duration-300 rounded-full ${hoveredSubItem === subItem.label
                                        ? "w-full opacity-100"
                                        : "w-0 opacity-0"
                                      }`}
                                  />
                                </div>
                              ))}
                            </div>
                            {/* Bottom Section - Two Column Layout */}
                            <div className="flex gap-8 min-h-[280px]">
                              {/* Left Column - Sub Categories (Vertical) */}
                              <div className="w-80 flex flex-col gap-2">
                                {hoveredSubItem &&
                                  (() => {
                                    const currentSubItem = item.children.find(
                                      (subItem: any) =>
                                        subItem.label === hoveredSubItem
                                    );
                                    return currentSubItem && "children" in currentSubItem && currentSubItem.children ? (
                                      <>
                                        <div className="text-sm text-white/50 font-semibold mb-3 px-2">
                                          {hoveredSubItem} Services
                                        </div>
                                        {currentSubItem.children.map(
                                          (nestedItem: any) => (
                                            <div
                                              key={nestedItem.label}
                                              className={`group relative flex items-center justify-between px-4 py-3 cursor-pointer transition-all duration-300 rounded-xl ${hoveredNestedItem ===
                                                  nestedItem.label
                                                  ? "bg-gradient-to-r from-purple-600/25 to-indigo-600/20 text-white shadow-lg shadow-purple-500/10 ring-1 ring-purple-400/20 translate-x-1"
                                                  : "text-white/80 hover:bg-white/8 hover:text-white hover:translate-x-1"
                                                }`}
                                              onMouseEnter={() =>
                                                handleNestedItemMouseEnter(
                                                  nestedItem.label
                                                )
                                              }
                                              onMouseLeave={() => {
                                                if (hoverTimeouts.nestedItem) {
                                                  clearTimeout(
                                                    hoverTimeouts.nestedItem
                                                  );
                                                  setHoverTimeouts((prev) => ({
                                                    ...prev,
                                                    nestedItem: undefined,
                                                  }));
                                                }
                                              }}
                                            >
                                              <span className="font-medium">
                                                {nestedItem.label}
                                              </span>
                                              {"children" in nestedItem &&
                                                nestedItem.children && (
                                                  <div className="flex items-center">
                                                    <ChevronDown className="w-4 h-4 rotate-[-90deg] group-hover:rotate-[-45deg] transition-transform duration-200" />
                                                  </div>
                                                )}
                                              {/* Left border accent */}
                                              <div
                                                className={`absolute left-0 top-1 w-[3px] h-[calc(100%-8px)] bg-gradient-to-b from-purple-400 via-blue-400 to-purple-400 rounded-full transition-all duration-300 ${hoveredNestedItem ===
                                                    nestedItem.label
                                                    ? "opacity-100 scale-100"
                                                    : "opacity-0 scale-75"
                                                  }`}
                                              />
                                            </div>
                                          )
                                        )}
                                      </>
                                    ) : null;
                                  })()}
                              </div>

                              {/* Right Column - Final Links */}
                              <div className="flex-1 border-l border-white/10 pl-8">
                                {hoveredSubItem &&
                                  hoveredNestedItem &&
                                  (() => {
                                    const currentSubItem = item.children.find(
                                      (subItem: any) =>
                                        subItem.label === hoveredSubItem
                                    );
                                    const currentNestedItem =
                                      currentSubItem && "children" in currentSubItem ? currentSubItem.children?.find(
                                        (nested: any) =>
                                          nested.label === hoveredNestedItem
                                      ) : undefined;

                                    return currentNestedItem && "children" in currentNestedItem && currentNestedItem.children ? (
                                      <div className="animate-in fade-in-0 slide-in-from-right-2 duration-300">
                                        <div className="flex items-center gap-3 mb-6">
                                          <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse" />
                                          <h4 className="font-bold text-white text-lg">
                                            {hoveredNestedItem}
                                          </h4>
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                          {currentNestedItem.children.map(
                                            (link: any, index: number) => (
                                              <Link
                                                key={link.label}
                                                href={link.href || "#"}
                                                className="group relative px-4 py-3 text-sm text-white/80 hover:text-white transition-all duration-300 rounded-lg hover:bg-gradient-to-r hover:from-purple-600/15 hover:to-blue-600/10 hover:shadow-md hover:ring-1 hover:ring-purple-400/15 hover:transform hover:scale-[1.03] animate-in fade-in-0 slide-in-from-bottom-1"
                                                style={{
                                                  animationDelay: `${index * 50
                                                    }ms`,
                                                }}
                                                onClick={handleMouseLeave}
                                              >
                                                <span className="relative z-10">
                                                  {link.label}
                                                </span>
                                                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-purple-500/8 group-hover:via-blue-500/8 group-hover:to-purple-500/8 rounded-lg transition-all duration-500" />
                                              </Link>
                                            )
                                          )}
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="flex flex-col items-center justify-center h-full text-white/50 animate-in fade-in-0">
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center mb-4">
                                          <ChevronDown className="w-8 h-8" />
                                        </div>
                                        <p className="text-center font-medium">
                                          Select a service category to explore
                                          options
                                        </p>
                                      </div>
                                    );
                                  })()}
                                {(!hoveredSubItem || !hoveredNestedItem) && (
                                  <div className="flex flex-col items-center justify-center h-full text-white/50 animate-in fade-in-0">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center mb-4">
                                      <ChevronDown className="w-8 h-8" />
                                    </div>
                                    <p className="text-center font-medium">
                                      Explore our comprehensive services
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                                  </>
                                )}
                          </div>
                             </div>
                          </div>
                          )
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href || "#"}
                        className={`transition-colors underline-hover font-semibold text-sm uppercase tracking-wide whitespace-nowrap ${navTextMuted} ${hoverTextColor}`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              {/* Desktop Actions */}
              <div className="flex items-center gap-4 lg:gap-6">
                {/* Theme Toggle */}
                <ThemeToggle isTransparent={isTransparent} />

                {/* Search Trigger */}
                <SearchTrigger onClick={() => setIsSearchOpen(true)} isTransparent={isTransparent} />

                {/* Login Button or User Dropdown */}
                {isLoggedIn ? (
                  <UserDropdown username={username} onLogout={handleLogout} />
                ) : (
                  <Button
                    className="bg-accent hover:bg-accent/90 text-white font-bold flex items-center gap-2 rounded-xl px-6 shadow-lg shadow-accent/20 transition-all hover:scale-105"
                    onClick={() => setShowUserTypeModal(true)}
                  >
                    <LogIn className="w-4 h-4" />
                    Login
                  </Button>
                )}

                {/* CTA Button */}
                <Button
                  className="btn-gradient text-white font-bold px-8 py-2.5 rounded-xl flex-shrink-0 shadow-xl hover:scale-105 transition-all ring-1 ring-white/20"
                  onClick={openContactModal}
                >
                  Get Started
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              className={`ml-auto md:hidden p-2 rounded-lg transition ${navMenuBtnColor} hover:bg-foreground/5`}
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-7 h-7" />
              ) : (
                <Menu className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background/98 backdrop-blur-2xl border-t border-border animate-in slide-in-from-top-4 duration-300 ease-out h-[calc(100vh-80px)] overflow-y-auto">
            <div className="px-6 pt-6 pb-12 space-y-8">

              {/* CTA & Actions */}
              <div className="grid grid-cols-2 gap-4">
                <Button
                  className="w-full btn-gradient text-white font-bold py-7 rounded-2xl shadow-xl"
                  onClick={() => {
                    openContactModal();
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Get Started
                </Button>
                <Button
                  className="w-full bg-foreground text-background font-bold py-7 rounded-2xl shadow-lg"
                  onClick={() => {
                    setShowUserTypeModal(true);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Login
                </Button>
              </div>

              {/* Nested accordion nav */}
              <div className="pt-4">
                <MobileAccordion
                  items={navigationItems}
                  onNavigate={() => setIsMobileMenuOpen(false)}
                />
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* User Type Selector Modal */}
      {showUserTypeModal && (
        <UserTypeSelector onClose={() => setShowUserTypeModal(false)} />
      )}

      {/* Universal Search Overlay */}
      <UniversalSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
