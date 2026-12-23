"use client";

import { cn } from "@/lib/utils";
import {
  CalendarDays,
  ExternalLink,
  FileText,
  Layers,
  LayoutDashboard,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import enMessages from "../../../messages/en.json";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/posts", label: "Blog & News", icon: FileText },
  {
    href: "/admin/events",
    label: enMessages.EventAdmin.navLabel,
    icon: CalendarDays,
  },
  { href: "/admin/pages", label: "Pages & sections", icon: Layers },
  { href: "/admin/settings", label: "Site settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="on-dark bg-forest text-on-emerald lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0">
      <div className="flex items-center gap-3 border-b border-on-emerald/15 p-5">
        <span className="grid size-10 place-items-center rounded-lg bg-accent font-display text-lg font-bold text-accent-foreground">
          I
        </span>
        <div>
          <p className="font-display font-bold">IRO Admin</p>
          <p className="text-xs text-on-emerald/70">Content management</p>
        </div>
      </div>
      <nav aria-label="Admin" className="p-3">
        <ul className="flex gap-1 overflow-x-auto lg:flex-col">
          {links.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/admin" ? pathname === href : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold whitespace-nowrap hover:bg-on-emerald/10",
                    active && "bg-on-emerald/15 text-accent",
                  )}
                >
                  <Icon aria-hidden className="size-4" />
                  {label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/en"
              target="_blank"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold whitespace-nowrap hover:bg-on-emerald/10"
            >
              <ExternalLink aria-hidden className="size-4" />
              View site
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
