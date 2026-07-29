"use client";

import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/ui/Logo";
import { NavLink } from "@/components/ui/NavLink";
import type { NavItem } from "@/content/site";
import { usePathname } from "next/navigation";

type SiteHeaderProps = {
  brandName: string;
  navigation: NavItem[];
};

/** Static hosts may serve trailing-slash URLs; normalize for comparison. */
function normalizePathname(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function HeaderNavList({
  items,
  activePath,
  className,
}: {
  items: NavItem[];
  activePath: string;
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.id}>
          <NavLink
            href={item.href}
            variant="header"
            active={item.href === activePath}
            className="text-small"
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader({ brandName, navigation }: SiteHeaderProps) {
  const activePath = normalizePathname(usePathname() ?? "/");

  return (
    <header
      data-site-header
      className="sticky top-0 z-50 border-b border-border/70 bg-background-elevated/95 backdrop-blur-sm"
    >
      <Container className="flex h-16 items-center justify-center gap-4 sm:h-17 md:justify-between">
        <Link
          href="/"
          aria-label={`${brandName} — home`}
          className="inline-flex items-center focus-visible:rounded-sm"
        >
          <Logo className="h-8 w-auto" />
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <HeaderNavList
            items={navigation}
            activePath={activePath}
            className="flex items-center gap-8"
          />
        </nav>
      </Container>
    </header>
  );
}
