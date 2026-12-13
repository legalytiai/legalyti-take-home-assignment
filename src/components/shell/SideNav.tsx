"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, FilePenLine, Home, Inbox, ReceiptText, UserPlus } from "lucide-react";
import { cn } from "@/lib/cn";
import { asset } from "@/lib/site";

const GROUPS = [
  { title: null, items: [{ href: "/", label: "Start here", icon: Home }] },
  {
    title: "Challenges",
    items: [
      { href: "/editor", label: "AI editor", icon: FilePenLine },
      { href: "/onboarding", label: "Onboarding", icon: UserPlus },
      { href: "/reports", label: "Reports", icon: BarChart3 },
      { href: "/leads", label: "Leads", icon: Inbox },
      { href: "/billing", label: "Retainers and receipts", icon: ReceiptText },
    ],
  },
];

export function SideNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="flex w-60 shrink-0 flex-col gap-4 border-r border-hairline bg-nav px-3 py-4"
    >
      <Link href="/" className="flex items-center gap-2 px-2">
        <Image src={asset("/logo_mark.svg")} alt="" width={24} height={24} />
        <span className="text-lg font-semibold">Legalyti Challenge</span>
      </Link>

      {GROUPS.map((group) => (
        <div key={group.title ?? "top"} className="flex flex-col gap-0.5">
          {group.title ? (
            <span className="px-2 pb-1 text-support text-secondary">{group.title}</span>
          ) : null}
          {group.items.map(({ href, label, icon: Icon }) => {
            const current = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "flex h-[34px] items-center gap-2 rounded-md px-2 text-base",
                  current ? "bg-card ring-1 ring-hairline" : "hover:bg-card/60",
                )}
              >
                <Icon size={16} aria-hidden />
                {label}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
