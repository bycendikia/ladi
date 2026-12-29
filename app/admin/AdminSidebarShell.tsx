"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  KanbanSquare,
  Package,
  Palette,
  Store,
  FileText,
  Calendar,
  Briefcase,
  Users,
  Shield,
  Database,
  ExternalLink,
  HardDrive,
  Mail,
  MessageCircle,
  Globe,
  Menu,
  X,
  FolderGit2,
  Triangle,
} from "lucide-react";
import LadiLogo from "@/app/components/LadiLogo";
import AdminLogoutButton from "@/app/components/AdminLogoutButton";
import { cn } from "@/app/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  external?: boolean;
  badge?: number;
}

interface AdminSidebarShellProps {
  children: React.ReactNode;
  user: {
    username: string;
    role: string;
    name?: string;
  };
  dbConnected: boolean;
  waitingOrdersCount?: number;
}

// shortcut: generic workspace URLs, replace with Ladi's specific Drive folder / repo / Vercel project URLs
const workspaceLinks: NavItem[] = [
  { label: "Google Drive", href: "https://drive.google.com", icon: HardDrive, external: true },
  { label: "Canva", href: "https://www.canva.com", icon: Palette, external: true },
  { label: "Gmail", href: "https://mail.google.com", icon: Mail, external: true },
  { label: "WhatsApp Web", href: "https://web.whatsapp.com", icon: MessageCircle, external: true },
  { label: "GitHub", href: "https://github.com/bycendikia/ladi", icon: FolderGit2, external: true },
  { label: "Vercel", href: "https://vercel.com/dashboard", icon: Triangle, external: true },
];

export default function AdminSidebarShell({
  children,
  user,
  dbConnected,
  waitingOrdersCount = 0,
}: AdminSidebarShellProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isEditor = user.role === "editor";
  const isSuperAdmin = user.role === "superadmin";

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const mainNav: NavItem[] = isEditor
    ? [{ label: "Ringkasan", href: "/admin", icon: LayoutDashboard }]
    : [
        { label: "Ringkasan", href: "/admin", icon: LayoutDashboard },
        {
          label: "Pesanan",
          href: "/admin/orders",
          icon: ShoppingBag,
          badge: waitingOrdersCount > 0 ? waitingOrdersCount : undefined,
        },
        ...(isSuperAdmin
          ? [{ label: "Kanban & Timer", href: "/admin/kanban", icon: KanbanSquare }]
          : []),
      ];

  const contentNav: NavItem[] = isEditor
    ? [{ label: "Artikel Blog", href: "/admin/blogs", icon: FileText }]
    : [
        { label: "Paket Layanan", href: "/admin/services", icon: Package },
        { label: "Template", href: "/admin/templates", icon: Palette },
        { label: "Web Siap Pakai", href: "/produk", icon: Store, external: true },
        { label: "Artikel Blog", href: "/admin/blogs", icon: FileText },
        { label: "Agenda Event", href: "/admin/events", icon: Calendar },
        { label: "Portofolio", href: "/admin/projects", icon: Briefcase },
        { label: "Tim Ladi", href: "/admin/team", icon: Users },
      ];

  const systemNav: NavItem[] = isEditor
    ? []
    : [
        ...(isSuperAdmin
          ? [{ label: "Kelola Admin", href: "/admin/users", icon: Shield }]
          : []),
        { label: "Database MySQL", href: "/admin/database", icon: Database },
      ];

  const roleLabel = isSuperAdmin
    ? "Super Admin"
    : isEditor
    ? "Penulis"
    : "Admin CMS";

  const renderGroup = (title: string, items: NavItem[]) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-1">
        <p className="px-2.5 text-[11px] font-medium text-zinc-500 uppercase tracking-wider mb-1.5">
          {title}
        </p>
        {items.map((item) => {
          const Icon = item.icon;
          const isActive =
            !item.external &&
            (item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href));

          const classes = cn(
            "flex items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
            isActive
              ? "bg-zinc-900 text-white"
              : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
          );

          const inner = (
            <>
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span
                  className={cn(
                    "px-1.5 py-0.5 rounded text-[10px] font-semibold leading-none",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-zinc-200 text-zinc-800"
                  )}
                >
                  {item.badge}
                </span>
              )}
              {item.external && (
                <ExternalLink
                  className="w-3 h-3 text-zinc-400 shrink-0"
                  aria-hidden="true"
                />
              )}
            </>
          );

          if (item.external) {
            return (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
              >
                {inner}
              </a>
            );
          }

          return (
            <Link key={item.href} href={item.href} className={classes}>
              {inner}
            </Link>
          );
        })}
      </div>
    );
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white">
      <div className="h-14 px-4 border-b border-zinc-200 flex items-center justify-between shrink-0">
        <Link href="/admin" className="flex items-center gap-2 min-w-0">
          <LadiLogo height={26} showTagline={false} />
          <span className="text-xs font-semibold text-zinc-500 border-l border-zinc-200 pl-2">
            Kantor
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-md text-zinc-500 hover:bg-zinc-100"
          aria-label="Tutup menu"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Navigasi Kantor Admin"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-6"
      >
        {renderGroup("Utama", mainNav)}
        {renderGroup("Katalog & Konten", contentNav)}
        {renderGroup("Akses Kantor", workspaceLinks)}
        {renderGroup("Sistem", systemNav)}
      </nav>

      <div className="p-3 border-t border-zinc-200 shrink-0">
        <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-md bg-zinc-50 border border-zinc-200/80">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-zinc-900 truncate">
              {user.name || user.username}
            </p>
            <p className="text-[11px] text-zinc-500 truncate">{roleLabel}</p>
          </div>
          <span
            title={dbConnected ? "MySQL Hostinger Aktif" : "Database Lokal"}
            className={cn(
              "w-2 h-2 rounded-full shrink-0",
              dbConnected ? "bg-emerald-500" : "bg-amber-500"
            )}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-60 shrink-0 border-r border-zinc-200 bg-white sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] h-full border-r border-zinc-200 bg-white shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-zinc-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <h1 className="text-sm font-semibold text-zinc-900 truncate">
                Dashboard Kantor Ladi
              </h1>
              <span
                className={cn(
                  "hidden sm:inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium",
                  dbConnected
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-amber-200 bg-amber-50 text-amber-800"
                )}
              >
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    dbConnected ? "bg-emerald-500" : "bg-amber-500"
                  )}
                />
                {dbConnected ? "MySQL Aktif" : "Mode Lokal"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-zinc-200 bg-white hover:bg-zinc-50 text-xs font-medium text-zinc-700 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Lihat Web</span>
            </Link>
            <AdminLogoutButton />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
