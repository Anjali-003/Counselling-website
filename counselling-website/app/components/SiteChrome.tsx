"use client";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import ChatWidget from "./chat/ChatWidget";
import { ChatProvider } from "./chat/ChatProvider";

export default function SiteChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return <>{children}</>;
  return (
    <MotionConfig reducedMotion="user">
      <ChatProvider>
        {header}
        <main id="main" tabIndex={-1} className="flex-1 pb-18 outline-none md:pb-24">
          {children}
        </main>
        {footer}
        <ChatWidget />
      </ChatProvider>
    </MotionConfig>
  );
}
