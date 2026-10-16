// "use client";
// import { usePathname } from "next/navigation";

// export default function SiteChrome({
//   header,
//   footer,
//   children,
// }: {
//   header: React.ReactNode;
//   footer: React.ReactNode;
//   children: React.ReactNode;
// }) {
//   const pathname = usePathname();
//   if (pathname?.startsWith("/admin")) return <>{children}</>;
//   return (
//     <>
//       {header}
//       <main style={{ flex: 1 }}>{children}</main>
//       {footer}
//     </>
//   );
// }








"use client";
import { usePathname } from "next/navigation";
import ChatWidget from "./chat/ChatWidget";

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
    <>
      {header}
      <main style={{ flex: 1 }}>{children}</main>
      {footer}
      <ChatWidget />
    </>
  );
}
