import { prisma } from "../../lib/prisma";
import { requireAdmin } from "../../lib/auth";
import AdminNav from "../AdminNav";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  const [pending, unread] = await Promise.all([
    prisma.appointment.count({ where: { status: "PENDING" } }),
    prisma.contactMessage.count({ where: { isRead: false } }),
  ]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-sage px-3 py-2 text-base font-semibold text-adm-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <div className="mx-auto grid max-w-[1400px] gap-6 px-4 pb-16 lg:grid-cols-[256px_minmax(0,1fr)] lg:py-4">
        <AdminNav email={session.email} pending={pending} unread={unread} />
        <main id="main" className="min-w-0 pt-6 lg:pt-4">
          {children}
        </main>
      </div>
    </>
  );
}
