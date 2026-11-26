import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { GuestBanner } from "@/components/guest/GuestBanner";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <GuestBanner />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
