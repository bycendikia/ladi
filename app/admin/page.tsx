import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ShoppingBag,
  Wallet,
  FileText,
  Layers,
  Plus,
  ExternalLink,
  HardDrive,
  Palette,
  Mail,
  MessageCircle,
  FolderGit2,
  Triangle,
  ArrowUpRight,
} from "lucide-react";
import {
  getBlogs,
  getEvents,
  getProjects,
  getTeamMembers,
  getServicePackages,
  getOrders,
  getTemplates,
} from "@/app/lib/storage";
import { checkDbConnection } from "@/app/lib/mysql";
import { verifyToken } from "@/app/lib/auth";
import LadiLogo from "../components/LadiLogo";
import AdminLogoutButton from "@/app/components/AdminLogoutButton";
import SecurityLockoutWidget from "@/app/components/SecurityLockoutWidget";
import DesignerDashboard from "./DesignerDashboard";
import AdminSidebarShell from "./AdminSidebarShell";
import { getKanbanCards, getWorkTimerLogs, getActiveTimers } from "@/app/lib/kanban";
import { cn } from "@/app/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard | Ladi (Layanan Digital)",
};

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

const paymentBadgeStyles: Record<string, { label: string; className: string }> = {
  paid: {
    label: "Lunas",
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  waiting_verification: {
    label: "Cek Bukti",
    className: "border-amber-200 bg-amber-50 text-amber-800",
  },
  unpaid: {
    label: "Belum Bayar",
    className: "border-zinc-200 bg-zinc-50 text-zinc-700",
  },
  cancelled: {
    label: "Dibatalkan",
    className: "border-red-200 bg-red-50 text-red-700",
  },
  refunded: {
    label: "Refund",
    className: "border-zinc-200 bg-zinc-100 text-zinc-600",
  },
};

// shortcut: generic tool links, update to Ladi's specific Drive/Canva/Vercel links when shared
const officeApps = [
  { name: "Google Drive", desc: "Aset, kontrak & dokumen klien", href: "https://drive.google.com", icon: HardDrive },
  { name: "Canva", desc: "Desain konten & mockup", href: "https://www.canva.com", icon: Palette },
  { name: "WhatsApp Web", desc: "Chat klien & laporan bulanan", href: "https://web.whatsapp.com", icon: MessageCircle },
  { name: "Gmail", desc: "Email resmi & invoice", href: "https://mail.google.com", icon: Mail },
  { name: "GitHub", desc: "Kode sumber Ladi", href: "https://github.com/bycendikia/ladi", icon: FolderGit2 },
  { name: "Vercel", desc: "Status deploy & domain", href: "https://vercel.com/dashboard", icon: Triangle },
];

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("ladi_admin_token")?.value;
  const user = token
    ? verifyToken(token)
    : process.env.NODE_ENV !== "production"
    ? { username: "admin", role: "admin" as const, name: "Administrator" }
    : null;

  if (!user) {
    redirect("/admin/login?reason=unauthorized");
  }

  const isEditor = user.role === "editor";
  const isSuperAdmin = user.role === "superadmin";
  const isDesigner = user.role === "designer";

  // Dedicated Designer Workspace
  if (isDesigner) {
    const [kanbanCards, timerLogs, activeTimers] = await Promise.all([
      getKanbanCards(),
      getWorkTimerLogs(50),
      getActiveTimers(),
    ]);

    return (
      <div className="min-h-screen bg-zinc-50 text-zinc-950">
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-zinc-200 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LadiLogo height={26} showTagline={false} />
            <span className="hidden sm:inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
              Portal Desainer
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="hidden md:inline text-zinc-600">
              {user.name || user.username}
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 h-8 px-3 rounded-md border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 font-medium"
            >
              <span>Lihat Web</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </Link>
            <AdminLogoutButton />
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
          <DesignerDashboard
            initialCards={kanbanCards}
            initialTimerLogs={timerLogs}
            initialActiveTimers={activeTimers}
            currentUser={user}
          />
        </main>
      </div>
    );
  }

  const [
    allBlogs,
    allEvents,
    allProjects,
    allTeam,
    allPackages,
    allOrders,
    dbStatus,
    allTemplates,
  ] = await Promise.all([
    getBlogs(10, true),
    getEvents(5, true),
    getProjects(5, true),
    getTeamMembers(true),
    getServicePackages(true),
    getOrders(),
    checkDbConnection(),
    getTemplates(),
  ]);

  const publishedCount = allBlogs.filter((b) => b.status === "published").length;
  const draftCount = allBlogs.filter((b) => b.status === "draft").length;
  const activeEventsCount = allEvents.filter((e) => e.status === "active").length;
  const publishedProjectsCount = allProjects.filter((p) => p.status === "published").length;
  const waitingOrdersCount = allOrders.filter(
    (o) => o.payment_status === "waiting_verification"
  ).length;
  const paidOrders = allOrders.filter((o) => o.payment_status === "paid");
  const paidRevenue = paidOrders.reduce(
    (sum, o) => sum + (Number(o.package_price) || 0),
    0
  );

  return (
    <AdminSidebarShell
      user={user}
      dbConnected={dbStatus.connected}
      waitingOrdersCount={waitingOrdersCount}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950">
              {isEditor ? "Artikel & Konten" : "Ringkasan Operasional"}
            </h2>
            <p className="text-sm text-zinc-500 mt-0.5">
              {isEditor
                ? "Kelola tulisan, draft, dan publikasi artikel blog Ladi."
                : "Pantau pesanan, pendapatan terbayar, konten, dan akses kerja tim dari satu tempat."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/blogs/new"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium transition-colors"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tulis Artikel</span>
            </Link>
            {!isEditor && (
              <Link
                href="/admin/orders"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-800 text-xs font-medium transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kelola Pesanan</span>
              </Link>
            )}
          </div>
        </div>

        {/* Security widget for admins */}
        {!isEditor && <SecurityLockoutWidget />}

        {/* Editor-only View */}
        {isEditor ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <p className="text-xs font-medium text-zinc-500">Artikel Tayang</p>
                <p className="text-2xl font-bold tracking-tight mt-2">{publishedCount}</p>
                <p className="text-xs text-zinc-500 mt-1">Live di halaman blog</p>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <p className="text-xs font-medium text-zinc-500">Draft</p>
                <p className="text-2xl font-bold tracking-tight mt-2">{draftCount}</p>
                <p className="text-xs text-zinc-500 mt-1">Menunggu publikasi</p>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <p className="text-xs font-medium text-zinc-500">Total Artikel</p>
                <p className="text-2xl font-bold tracking-tight mt-2">{allBlogs.length}</p>
                <p className="text-xs text-zinc-500 mt-1">Semua tulisan tersimpan</p>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-zinc-200 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-zinc-900">Daftar Artikel</h3>
                <Link href="/admin/blogs" className="text-xs font-medium text-zinc-600 hover:text-zinc-900">
                  Lihat semua
                </Link>
              </div>
              <div className="divide-y divide-zinc-100">
                {allBlogs.length === 0 ? (
                  <p className="p-8 text-center text-sm text-zinc-500">
                    Belum ada artikel. Klik &quot;Tulis Artikel&quot; untuk mulai.
                  </p>
                ) : (
                  allBlogs.map((b) => (
                    <div
                      key={b.id}
                      className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-zinc-50"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                              b.status === "published"
                                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                : "border-amber-200 bg-amber-50 text-amber-800"
                            )}
                          >
                            {b.status === "published" ? "Tayang" : "Draft"}
                          </span>
                          <span className="text-xs text-zinc-500">
                            {b.date} · {b.category}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-zinc-900 truncate mt-1">
                          {b.title}
                        </p>
                      </div>
                      <Link
                        href={`/admin/blogs/edit/${b.id}`}
                        className="h-8 px-3 inline-flex items-center rounded-md border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-zinc-100 shrink-0"
                      >
                        Edit
                      </Link>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Full Admin / Super Admin Overview */
          <div className="space-y-6">
            {/* 4 Real KPI Cards (shadcn dashboard-01 style) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-zinc-500">Total Pendapatan Lunas</p>
                  <Wallet className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                </div>
                <p className="text-2xl font-bold tracking-tight text-zinc-950 mt-2">
                  {formatRupiah(paidRevenue)}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  Dari {paidOrders.length} pesanan terbayar
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-zinc-500">Pesanan Masuk</p>
                  <ShoppingBag className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                </div>
                <p className="text-2xl font-bold tracking-tight text-zinc-950 mt-2">
                  {allOrders.length}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  {waitingOrdersCount > 0 ? (
                    <Link href="/admin/orders" className="text-amber-700 font-medium hover:underline">
                      {waitingOrdersCount} menunggu cek bukti
                    </Link>
                  ) : (
                    "Tidak ada antrean verifikasi"
                  )}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-zinc-500">Artikel Tayang</p>
                  <FileText className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                </div>
                <p className="text-2xl font-bold tracking-tight text-zinc-950 mt-2">
                  {publishedCount}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  {draftCount} draft · {allBlogs.length} total
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-zinc-500">Katalog &amp; Proyek</p>
                  <Layers className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                </div>
                <p className="text-2xl font-bold tracking-tight text-zinc-950 mt-2">
                  {allPackages.length + allTemplates.length}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  {publishedProjectsCount} portofolio · {activeEventsCount} event aktif
                </p>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-zinc-200 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">Pesanan Terbaru</h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Ringkasan 5 pesanan terakhir dari database.
                  </p>
                </div>
                <Link
                  href="/admin/orders"
                  className="text-xs font-medium text-zinc-700 hover:text-zinc-950 inline-flex items-center gap-1"
                >
                  <span>Semua Pesanan</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              {allOrders.length === 0 ? (
                <p className="p-8 text-center text-sm text-zinc-500">
                  Belum ada pesanan masuk.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-zinc-50 border-b border-zinc-200 text-xs font-medium text-zinc-500">
                        <th className="py-2.5 px-5">No. Order</th>
                        <th className="py-2.5 px-5">Pelanggan</th>
                        <th className="py-2.5 px-5">Paket</th>
                        <th className="py-2.5 px-5">Nilai</th>
                        <th className="py-2.5 px-5">Pembayaran</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                      {allOrders.slice(0, 5).map((order) => {
                        const badge =
                          paymentBadgeStyles[order.payment_status] ||
                          paymentBadgeStyles.unpaid;
                        return (
                          <tr key={order.id} className="hover:bg-zinc-50/70">
                            <td className="py-3 px-5 font-mono text-xs font-medium text-zinc-900 whitespace-nowrap">
                              {order.order_number}
                            </td>
                            <td className="py-3 px-5">
                              <div className="font-medium text-zinc-900 text-sm">
                                {order.customer_name}
                              </div>
                              <div className="text-xs text-zinc-500">
                                {order.business_name}
                              </div>
                            </td>
                            <td className="py-3 px-5 text-zinc-700 whitespace-nowrap">
                              {order.package_name}
                            </td>
                            <td className="py-3 px-5 font-medium text-zinc-900 whitespace-nowrap">
                              {formatRupiah(Number(order.package_price) || 0)}
                            </td>
                            <td className="py-3 px-5 whitespace-nowrap">
                              <span
                                className={cn(
                                  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
                                  badge.className
                                )}
                              >
                                {badge.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Kantor Workspace Shortcuts */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-zinc-900">Akses Kantor</h3>
                <span className="text-xs text-zinc-500">Tautan cepat alat kerja tim</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {officeApps.map((app) => {
                  const Icon = app.icon;
                  return (
                    <a
                      key={app.name}
                      href={app.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-zinc-200 bg-white p-4 hover:border-zinc-400 transition-colors flex flex-col justify-between gap-3 group"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="w-4 h-4 text-zinc-700" aria-hidden="true" />
                        <ExternalLink
                          className="w-3 h-3 text-zinc-300 group-hover:text-zinc-600 transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-900">{app.name}</p>
                        <p className="text-[11px] text-zinc-500 mt-0.5 line-clamp-1">
                          {app.desc}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Content Management Grid (3 clean cards) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Team */}
              <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="px-5 py-3.5 border-b border-zinc-100 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-zinc-900">Tim Ladi</h3>
                    <Link href="/admin/team" className="text-xs font-medium text-zinc-600 hover:text-zinc-900">
                      Kelola ({allTeam.length})
                    </Link>
                  </div>
                  <div className="divide-y divide-zinc-100">
                    {allTeam.slice(0, 3).map((m) => (
                      <div key={m.id} className="px-5 py-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-zinc-100 border border-zinc-200 shrink-0">
                            <Image
                              src={m.image || "/images/team/team1.jpg"}
                              alt={m.name}
                              fill
                              className="object-cover"
                              sizes="32px"
                              unoptimized={m.image?.startsWith("data:") || m.image?.startsWith("http")}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-zinc-900 truncate">{m.name}</p>
                            <p className="text-[11px] text-zinc-500 truncate">{m.role}</p>
                          </div>
                        </div>
                        <Link
                          href={`/admin/team/edit/${m.id}`}
                          className="text-xs font-medium text-zinc-600 hover:text-zinc-950 shrink-0"
                        >
                          Edit
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="px-5 py-2.5 bg-zinc-50 border-t border-zinc-100">
                  <Link href="/admin/team/new" className="text-xs font-medium text-zinc-700 hover:text-zinc-950">
                    + Tambah Anggota
                  </Link>
                </div>
              </div>

              {/* Articles */}
              <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="px-5 py-3.5 border-b border-zinc-100 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-zinc-900">Artikel Terbaru</h3>
                    <Link href="/admin/blogs" className="text-xs font-medium text-zinc-600 hover:text-zinc-900">
                      Kelola ({allBlogs.length})
                    </Link>
                  </div>
                  <div className="divide-y divide-zinc-100">
                    {allBlogs.slice(0, 3).map((b) => (
                      <div key={b.id} className="px-5 py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-zinc-900 truncate">{b.title}</p>
                          <p className="text-[11px] text-zinc-500 mt-0.5">
                            {b.date} · {b.category}
                          </p>
                        </div>
                        <Link
                          href={`/admin/blogs/edit/${b.id}`}
                          className="text-xs font-medium text-zinc-600 hover:text-zinc-950 shrink-0"
                        >
                          Edit
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="px-5 py-2.5 bg-zinc-50 border-t border-zinc-100">
                  <Link href="/admin/blogs/new" className="text-xs font-medium text-zinc-700 hover:text-zinc-950">
                    + Tambah Artikel
                  </Link>
                </div>
              </div>

              {/* Events & Portfolio */}
              <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="px-5 py-3.5 border-b border-zinc-100 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-zinc-900">Event &amp; Portofolio</h3>
                    <Link href="/admin/events" className="text-xs font-medium text-zinc-600 hover:text-zinc-900">
                      Semua ({allEvents.length + allProjects.length})
                    </Link>
                  </div>
                  <div className="divide-y divide-zinc-100">
                    {allEvents.slice(0, 2).map((e) => (
                      <div key={e.id} className="px-5 py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] font-medium text-zinc-500 uppercase">Event</span>
                          <p className="text-xs font-semibold text-zinc-900 truncate">{e.title}</p>
                        </div>
                        <Link
                          href={`/admin/events/edit/${e.id}`}
                          className="text-xs font-medium text-zinc-600 hover:text-zinc-950 shrink-0"
                        >
                          Edit
                        </Link>
                      </div>
                    ))}
                    {allProjects.slice(0, 2).map((p) => (
                      <div key={p.id} className="px-5 py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] font-medium text-zinc-500 uppercase">Portofolio</span>
                          <p className="text-xs font-semibold text-zinc-900 truncate">{p.title}</p>
                        </div>
                        <Link
                          href={`/admin/projects/edit/${p.id}`}
                          className="text-xs font-medium text-zinc-600 hover:text-zinc-950 shrink-0"
                        >
                          Edit
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="px-5 py-2.5 bg-zinc-50 border-t border-zinc-100 flex items-center gap-4 text-xs font-medium">
                  <Link href="/admin/events/new" className="text-zinc-700 hover:text-zinc-950">
                    + Event
                  </Link>
                  <Link href="/admin/projects/new" className="text-zinc-700 hover:text-zinc-950">
                    + Portofolio
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminSidebarShell>
  );
}
