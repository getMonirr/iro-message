import type { Metadata } from "next";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { fontVariables } from "@/lib/fonts";
import { requireAdmin } from "@/lib/adminAuth";
import "../../globals.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "IRO Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-secondary/50">
        <div className="flex min-h-screen flex-col lg:flex-row">
          <AdminSidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <p role="note" className="bg-accent px-6 py-2 text-sm font-bold text-accent-foreground">
              Mock mode: no login yet, and changes live in server memory and reset when the server restarts.
            </p>
            <main className="flex-1 p-6 lg:p-10">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
