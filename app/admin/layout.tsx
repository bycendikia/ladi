import { cookies } from "next/headers";
import { verifyToken } from "@/app/lib/auth";
import { checkDbConnection } from "@/app/lib/mysql";
import { getOrders } from "@/app/lib/storage";
import AdminSidebarShell from "./AdminSidebarShell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("ladi_admin_token")?.value;
  const user = token
    ? verifyToken(token)
    : process.env.NODE_ENV !== "production"
    ? { username: "admin", role: "admin" as const, name: "Administrator" }
    : null;

  if (!user) {
    return <>{children}</>;
  }

  const [dbStatus, allOrders] = await Promise.all([
    checkDbConnection(),
    user.role === "editor" || user.role === "designer"
      ? Promise.resolve([])
      : getOrders().catch(() => []),
  ]);

  const waitingOrdersCount = allOrders.filter(
    (o) => o.payment_status === "waiting_verification"
  ).length;

  return (
    <AdminSidebarShell
      user={user}
      dbConnected={dbStatus.connected}
      waitingOrdersCount={waitingOrdersCount}
    >
      {children}
    </AdminSidebarShell>
  );
}
