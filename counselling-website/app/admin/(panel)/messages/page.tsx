import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "../../../lib/prisma";
import { requireAdmin } from "../../../lib/auth";
import Reveal from "../../Reveal";
import MessageList from "./MessageList";
import { linkFocus } from "../../lib/ui";
import type { MessageRow } from "../../lib/types";

export const metadata: Metadata = { title: "Messages" };
export const dynamic = "force-dynamic";

type SP = Promise<{ filter?: string }>;

export default async function MessagesPage({ searchParams }: { searchParams: SP }) {
  await requireAdmin();
  const { filter } = await searchParams;
  const unreadOnly = filter === "unread";

  const [all, unread, rows] = await Promise.all([
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.contactMessage.findMany({
      where: unreadOnly ? { isRead: false } : undefined,
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
  ]);

  const data: MessageRow[] = rows.map((m) => ({
    id: m.id,
    name: m.name,
    email: m.email,
    subject: m.subject,
    message: m.message,
    isRead: m.isRead,
    createdAt: m.createdAt.toISOString(),
  }));

  const tabs = [
    { label: "All", href: "/admin/messages", count: all, active: !unreadOnly },
    { label: "Unread", href: "/admin/messages?filter=unread", count: unread, active: unreadOnly },
  ];

  return (
    <div className="flex flex-col gap-6">
      <Reveal>
        <h1 className="text-3xl font-semibold text-balance">Messages</h1>
        <p className="mt-1 text-base text-white/60">Messages sent through the contact form. Opening a message marks it as read.</p>
      </Reveal>

      <Reveal delay={100}>
        <nav aria-label="Filter messages" className="flex gap-2">
          {tabs.map((t) => (
            <Link
              key={t.label}
              href={t.href}
              aria-current={t.active ? "page" : undefined}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${linkFocus} ${
                t.active ? "border-sage bg-sage/10 text-sage-light" : "border-white/10 bg-adm-card text-white/70 hover:bg-adm-raised hover:text-white"
              }`}
            >
              {t.label}
              <span className="tabular-nums text-white/60">{t.count}</span>
            </Link>
          ))}
        </nav>
      </Reveal>

      <Reveal delay={200}>
        <MessageList rows={data} unreadOnly={unreadOnly} />
      </Reveal>
    </div>
  );
}
