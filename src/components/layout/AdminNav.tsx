"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login") return null;

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const links = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/guests", label: "Guests" },
  ];

  return (
    <header className="border-b border-sage-200 bg-cream-50">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <p className="font-display text-lg text-sage-800">Wedding Admin</p>
        <nav className="flex items-center gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm ${pathname === l.href ? "font-medium text-sage-800" : "text-sage-600 hover:text-sage-800"}`}
            >
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer text-sm text-sage-600 hover:text-terracotta"
          >
            Log out
          </button>
        </nav>
      </div>
    </header>
  );
}
