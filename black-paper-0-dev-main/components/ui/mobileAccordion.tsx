"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

/** -------- Types -------- */
export type NavLeaf = {
  label: string;
  href: string;
};

export type NavNode = {
  label: string;
  href?: string; // non-leaf nodes typically won’t have href in your setup
  children?: Array<NavNode | NavLeaf>;
};

type MobileAccordionProps = {
  items: NavNode[];
  onNavigate?: () => void; // called when a leaf link is clicked
  className?: string;
};

/** -------- Root Component -------- */
export function MobileAccordion({
  items,
  onNavigate,
  className,
}: MobileAccordionProps) {
  return (
    <div className={className ?? "space-y-1"}>
      {items.map((item) => (
        <MobileAccordionItem
          key={item.label}
          item={item}
          level={0}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  );
}

/** -------- Item Component (recursive) -------- */
function MobileAccordionItem({
  item,
  level,
  onNavigate,
}: {
  item: NavNode | NavLeaf;
  level: number;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const isLeaf =
    !("children" in item) || !item.children || item.children.length === 0;
  const indentPx = level * 14; // adjust indentation per nesting level

  // Leaf item -> simple link that triggers onNavigate
  if (isLeaf) {
    const leaf = item as NavLeaf;
    return (
      <Link
        href={leaf.href || "#"}
        className="block px-3 py-2 rounded-md text-foreground hover:text-accent hover:bg-foreground/5 transition-colors"
        style={{ paddingLeft: `${indentPx + 12}px` }}
        onClick={onNavigate}
      >
        {leaf.label}
      </Link>
    );
  }

  // Node with children -> collapsible
  const node = item as NavNode;
  const sectionId = `section-${node.label
    .replace(/\s+/g, "-")
    .toLowerCase()}-${uid}`;

  const toggle = () => setOpen((v) => !v);
  const onKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div className="w-full">
      {/* Toggle row */}
      <button
        type="button"
        className="w-full flex items-center justify-between px-3 py-2 rounded-md text-left text-foreground hover:text-accent hover:bg-foreground/5 transition-colors"
        style={{ paddingLeft: `${indentPx + 12}px` }}
        onClick={toggle}
        onKeyDown={onKeyDown}
        aria-expanded={open}
        aria-controls={sectionId}
      >
        <span className="font-medium">{node.label}</span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Children */}
      <div
        id={sectionId}
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          open ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="py-1">
          {node.children?.map((child) => (
            <MobileAccordionItem
              key={child.label}
              item={child as NavNode | NavLeaf}
              level={level + 1}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MobileAccordion;
