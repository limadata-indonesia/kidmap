"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { Icon } from "./Icon";

const ITEMS = [
  { href: "/", label: "Home", icon: "Home" },
  { href: "/activities", label: "Activities", icon: "Sparkles" },
  { href: "/coach", label: "Coach", icon: "MessageSquareHeart", center: true },
  { href: "/milestones", label: "Growth", icon: "Award" },
  { href: "/journal", label: "Journal", icon: "BookOpen" },
];

export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-4">
      <div className="pointer-events-auto flex w-[min(92vw,440px)] items-end justify-between rounded-[1.75rem] border border-line bg-card/90 px-3 py-2.5 shadow-card backdrop-blur-xl">
        {ITEMS.map((it) => {
          const active = it.href === "/" ? path === "/" : path.startsWith(it.href);
          if (it.center) {
            return (
              <Link key={it.href} href={it.href} aria-label={it.label} className="-mt-8">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-white shadow-card transition-transform active:scale-95">
                  <Icon name={it.icon} className="h-6 w-6" strokeWidth={2} />
                </span>
              </Link>
            );
          }
          return (
            <Link key={it.href} href={it.href} className="flex flex-1 flex-col items-center gap-1 py-1">
              <Icon
                name={it.icon}
                className={clsx("h-[22px] w-[22px] transition-colors", active ? "text-primary" : "text-muted")}
                strokeWidth={active ? 2.4 : 1.9}
              />
              <span className={clsx("text-[10px] font-semibold", active ? "text-primary" : "text-muted")}>{it.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
