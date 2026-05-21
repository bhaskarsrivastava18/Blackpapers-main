"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, FileText, Building2, Shield, Briefcase, BookOpen, Phone, Users, HelpCircle } from "lucide-react";

// Types
interface SearchItem {
  title: string;
  href: string;
  category: string;
  icon: React.ElementType;
  keywords?: string[];
}

// Build a flat index of all searchable items
const searchIndex: SearchItem[] = [
  // ─── PAGES ───
  { title: "Home", href: "/", category: "Pages", icon: Building2, keywords: ["homepage", "main", "landing"] },
  { title: "About BlackPapers", href: "/about", category: "Pages", icon: Users, keywords: ["about us", "company", "team", "founders"] },
  { title: "Contact Us", href: "/contact", category: "Pages", icon: Phone, keywords: ["contact", "email", "phone", "reach", "message"] },
  { title: "Resources & Blog", href: "/resources", category: "Pages", icon: BookOpen, keywords: ["blog", "articles", "resources", "guides"] },
  { title: "Sarthies (Experts)", href: "/sarthi", category: "Pages", icon: Users, keywords: ["sarthi", "expert", "professional", "CA", "CS"] },
  { title: "Careers", href: "/careers", category: "Pages", icon: Briefcase, keywords: ["jobs", "careers", "hiring", "work with us"] },
  { title: "FAQ", href: "/faq", category: "Pages", icon: HelpCircle, keywords: ["faq", "questions", "help", "support"] },
  { title: "Privacy Policy", href: "/privacy", category: "Policies", icon: Shield, keywords: ["privacy", "data", "DPDP"] },
  { title: "Refund Policy", href: "/refunds", category: "Policies", icon: Shield, keywords: ["refund", "cancellation", "return"] },
  { title: "Terms of Use", href: "/terms", category: "Policies", icon: Shield, keywords: ["terms", "conditions", "agreement"] },
  { title: "Grievance Redressal", href: "/grievance", category: "Policies", icon: Shield, keywords: ["grievance", "complaint", "redressal"] },

  // ─── STARTUP SERVICES ───
  { title: "Company Registration", href: "/services/company", category: "Startup", icon: Building2, keywords: ["pvt ltd", "private limited", "company registration", "incorporate"] },
  { title: "LLP Registration", href: "/services/startup/business-registration/llp", category: "Startup", icon: Building2, keywords: ["llp", "limited liability partnership"] },
  { title: "Public Limited Company", href: "/services/startup/business-registration/public-limited", category: "Startup", icon: Building2, keywords: ["public limited", "listed"] },
  { title: "One Person Company (OPC)", href: "/services/startup/business-registration/one-person", category: "Startup", icon: Building2, keywords: ["opc", "one person company", "solo"] },
  { title: "Partnership Firm", href: "/services/startup/business-registration/partnership", category: "Startup", icon: Building2, keywords: ["partnership", "firm", "partner"] },
  { title: "Sole Proprietorship", href: "/services/startup/business-registration/sole-proprietorship", category: "Startup", icon: Building2, keywords: ["sole proprietorship", "proprietor"] },
  { title: "Nidhi Company", href: "/services/startup/business-registration/nidhi", category: "Startup", icon: Building2, keywords: ["nidhi", "mutual benefit"] },
  { title: "Section 8 Company", href: "/services/startup/ngo-trust/section-8", category: "NGO/Trust", icon: Building2, keywords: ["section 8", "non profit", "charitable"] },
  { title: "NGO Registration", href: "/services/startup/ngo-trust/ngo-registration", category: "NGO/Trust", icon: Building2, keywords: ["ngo", "non government", "charitable"] },
  { title: "Trust Registration", href: "/services/startup/ngo-trust/trust", category: "NGO/Trust", icon: Building2, keywords: ["trust", "charitable trust"] },
  { title: "Society Registration", href: "/services/startup/ngo-trust/society", category: "NGO/Trust", icon: Building2, keywords: ["society", "cooperative"] },
  { title: "80G and 12A Registration", href: "/services/startup/ngo-trust/80g-12a", category: "NGO/Trust", icon: Building2, keywords: ["80g", "12a", "tax exemption", "donation"] },
  { title: "FCRA Registration", href: "/services/startup/ngo-trust/fcra", category: "NGO/Trust", icon: Building2, keywords: ["fcra", "foreign contribution"] },
  { title: "MSME Registration", href: "/services/startup/government-registration/msme-registration", category: "Startup", icon: Shield, keywords: ["msme", "udyam", "micro small medium"] },
  { title: "IEC Registration", href: "/services/startup/government-registration/iec-registration", category: "Startup", icon: Shield, keywords: ["iec", "import export code"] },
  { title: "FSSAI License", href: "/services/startup/government-licenses/fssai-license", category: "Startup", icon: Shield, keywords: ["fssai", "food", "food license"] },
  { title: "ISO Registration", href: "/services/startup/iso-registration", category: "ISO", icon: Shield, keywords: ["iso", "certification", "quality"] },
  { title: "ISO 9001", href: "/services/startup/iso-9001-2015", category: "ISO", icon: Shield, keywords: ["iso 9001", "quality management"] },
  { title: "ISO 27001 ISMS", href: "/services/startup/iso-27001", category: "ISO", icon: Shield, keywords: ["iso 27001", "information security"] },
  { title: "ISO 14001 EMS", href: "/services/startup/iso-14001", category: "ISO", icon: Shield, keywords: ["iso 14001", "environment"] },
  { title: "Shop & Establishment License", href: "/services/startup/government-licenses/shop-establishment-license", category: "Licenses", icon: Shield, keywords: ["shop", "establishment", "license"] },

  // ─── IP & TRADEMARK ───
  { title: "Trademark Registration", href: "/services/ipr/trademark/trademark-registration", category: "IP & Trademark", icon: FileText, keywords: ["trademark", "brand", "tm", "logo protection"] },
  { title: "Trademark Objection", href: "/services/ipr/trademark/trademark-objection", category: "IP & Trademark", icon: FileText, keywords: ["trademark objection", "reply"] },
  { title: "Trademark Renewal", href: "/services/ipr/trademark/trademark-renewal", category: "IP & Trademark", icon: FileText, keywords: ["trademark renewal", "renew"] },
  { title: "Copyright Registration", href: "/services/ipr/copyright/copyright-registration", category: "IP & Trademark", icon: FileText, keywords: ["copyright", "creative work", "original"] },
  { title: "Patent Registration", href: "/services/ipr/patent/patent-registration", category: "IP & Trademark", icon: FileText, keywords: ["patent", "invention", "innovation"] },
  { title: "Design Registration", href: "/services/ipr/trademark/design-registration", category: "IP & Trademark", icon: FileText, keywords: ["design", "industrial design"] },

  // ─── COMPLIANCE / TAX ───
  { title: "GST Registration", href: "/services/tax/tax-filing/gst-registration", category: "Compliance", icon: Briefcase, keywords: ["gst", "goods service tax", "gstin"] },
  { title: "GST Return Filing", href: "/services/tax/tax-filing/gst-return-filing", category: "Compliance", icon: Briefcase, keywords: ["gst return", "gstr", "filing"] },
  { title: "Income Tax Return Filing", href: "/services/tax/tax-filing/income-tax-return-filing", category: "Compliance", icon: Briefcase, keywords: ["itr", "income tax", "tax return"] },
  { title: "TDS Return Filing", href: "/services/tax/tax-filing/tds-return-filing", category: "Compliance", icon: Briefcase, keywords: ["tds", "tax deducted"] },
  { title: "Annual Compliance (Pvt Ltd)", href: "/services/secretarial/annual-compliance-pvt-ltd", category: "Compliance", icon: Briefcase, keywords: ["annual compliance", "roc filing", "annual return"] },
  { title: "Annual Filing for LLP", href: "/services/secretarial/annual-filing-llp", category: "Compliance", icon: Briefcase, keywords: ["llp filing", "annual", "form 8", "form 11"] },
  { title: "Winding Up Company", href: "/services/secretarial/winding-up-private-limited-company", category: "Compliance", icon: Briefcase, keywords: ["winding up", "close company", "strike off"] },
  { title: "Change in Directors", href: "/services/secretarial/appointment-resignation-directors", category: "Compliance", icon: Briefcase, keywords: ["director", "appointment", "resignation", "din"] },
];

// Quick access items (shown when search is empty)
const quickLinks: SearchItem[] = [
  { title: "Company Registration", href: "/services/company", category: "Popular", icon: Building2 },
  { title: "Trademark Registration", href: "/services/ipr/trademark/trademark-registration", category: "Popular", icon: FileText },
  { title: "GST Registration", href: "/services/tax/tax-filing/gst-registration", category: "Popular", icon: Briefcase },
  { title: "Income Tax Filing", href: "/services/tax/tax-filing/income-tax-return-filing", category: "Popular", icon: Briefcase },
  { title: "LLP Registration", href: "/services/startup/business-registration/llp", category: "Popular", icon: Building2 },
  { title: "MSME Registration", href: "/services/startup/government-registration/msme-registration", category: "Popular", icon: Shield },
];

interface UniversalSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UniversalSearch({ isOpen, onClose }: UniversalSearchProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Filter results
  const results = useMemo(() => {
    if (!query.trim()) return [];

    const q = query.toLowerCase().trim();
    return searchIndex
      .filter((item) => {
        const titleMatch = item.title.toLowerCase().includes(q);
        const categoryMatch = item.category.toLowerCase().includes(q);
        const keywordMatch = item.keywords?.some((kw) => kw.toLowerCase().includes(q));
        return titleMatch || categoryMatch || keywordMatch;
      })
      .slice(0, 12); // Max 12 results
  }, [query]);

  const displayItems = query.trim() ? results : quickLinks;

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, displayItems.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter" && displayItems[selectedIndex]) {
        e.preventDefault();
        window.location.href = displayItems[selectedIndex].href;
        onClose();
      } else if (e.key === "Escape") {
        onClose();
      }
    },
    [displayItems, selectedIndex, onClose]
  );

  // Scroll selected item into view
  useEffect(() => {
    const container = resultsRef.current;
    if (!container) return;
    const selected = container.children[selectedIndex] as HTMLElement;
    if (selected) {
      selected.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  // Reset selection when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-search-modal]")) return;
      onClose();
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Group results by category
  const groupedResults: Record<string, SearchItem[]> = {};
  displayItems.forEach((item) => {
    if (!groupedResults[item.category]) {
      groupedResults[item.category] = [];
    }
    groupedResults[item.category].push(item);
  });

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[12vh] animate-in fade-in-0 duration-200">
      <div
        data-search-modal
        className="w-full max-w-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-white/15 overflow-hidden animate-in slide-in-from-top-4 duration-300"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-5 h-5 text-purple-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search services, pages, blogs..."
            className="flex-1 bg-transparent text-white text-lg placeholder:text-white/40 outline-none"
            autoComplete="off"
          />
          <div className="flex items-center gap-2">
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-xs font-mono text-white/40 bg-white/5 rounded border border-white/10">
              ESC
            </kbd>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Results */}
        <div ref={resultsRef} className="max-h-[50vh] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
          {!query.trim() && (
            <div className="px-3 py-2 text-xs font-semibold text-white/40 uppercase tracking-wider">
              Popular Services
            </div>
          )}

          {query.trim() && results.length === 0 && (
            <div className="px-4 py-12 text-center">
              <Search className="w-10 h-10 text-white/20 mx-auto mb-3" />
              <p className="text-white/50 text-sm">No results found for &quot;{query}&quot;</p>
              <p className="text-white/30 text-xs mt-1">Try searching for services like &quot;GST&quot;, &quot;Trademark&quot;, or &quot;Company Registration&quot;</p>
            </div>
          )}

          {Object.entries(groupedResults).map(([category, items]) => (
            <div key={category}>
              {query.trim() && (
                <div className="px-3 py-2 text-xs font-semibold text-white/40 uppercase tracking-wider">
                  {category}
                </div>
              )}
              {items.map((item) => {
                const globalIndex = displayItems.indexOf(item);
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    onMouseEnter={() => setSelectedIndex(globalIndex)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-150 group ${
                      selectedIndex === globalIndex
                        ? "bg-gradient-to-r from-purple-600/25 to-blue-600/15 ring-1 ring-purple-400/25"
                        : "hover:bg-white/5"
                    }`}
                  >
                    <div
                      className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 transition-colors ${
                        selectedIndex === globalIndex
                          ? "bg-purple-500/20 text-purple-300"
                          : "bg-white/5 text-white/50 group-hover:text-white/70"
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          selectedIndex === globalIndex ? "text-white" : "text-white/80"
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-xs text-white/35 truncate">{item.category}</p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-all ${
                        selectedIndex === globalIndex
                          ? "text-purple-300 translate-x-0 opacity-100"
                          : "text-white/20 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-white/10 text-xs text-white/30">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white/5 rounded border border-white/10 font-mono">↑↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white/5 rounded border border-white/10 font-mono">↵</kbd>
              Open
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white/5 rounded border border-white/10 font-mono">Esc</kbd>
              Close
            </span>
          </div>
          <span className="text-purple-400/60">BlackPapers Search</span>
        </div>
      </div>
    </div>
  );
}

// Export the search trigger button component
export function SearchTrigger({ onClick, isTransparent = false }: { onClick: () => void, isTransparent?: boolean }) {
  const buttonClass = isTransparent
    ? "bg-white/5 hover:bg-white/10 ring-1 ring-white/10 hover:ring-white/20 text-white/90 hover:text-white"
    : "bg-foreground/5 hover:bg-foreground/10 ring-1 ring-foreground/10 hover:ring-foreground/20 text-foreground/70 hover:text-foreground";

  const kbdClass = isTransparent
    ? "text-white/50 bg-white/10 border-white/20"
    : "text-foreground/30 bg-foreground/5 border-foreground/10";

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-200 group ${buttonClass}`}
      aria-label="Search"
    >
      <Search className="w-4 h-4" />
      <span className="hidden lg:inline text-xs font-medium">Search</span>
      <kbd className={`hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono rounded border ml-1 ${kbdClass}`}>
        ⌘K
      </kbd>
    </button>
  );
}
