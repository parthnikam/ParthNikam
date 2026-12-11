'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  const navItems = [
    { name: "about", href: "/" },
    { name: "work", href: "/work" },
    { name: "reading", href: "/reading" },
  ];

  return (
    <>
      <header className="sticky top-0 z-10 -mx-4 border-b border-border bg-background px-4 py-3 sm:-mx-6 sm:px-6 lg:hidden">
        <nav aria-label="Main navigation" className="flex items-center justify-between gap-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-foreground"
                    : "font-normal text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </header>

      <aside className={`hidden w-24 min-w-[5.5rem] shrink-0 flex-col px-1 lg:flex lg:w-32 ${className || ''}`}>
      <nav aria-label="Main navigation" className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`block text-sm transition-all ${
                isActive
                  ? "font-semibold text-foreground"
                  : "font-normal text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
      </aside>
    </>
  );
}
