"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  ["/", "Overview"],
  ["/reports", "Reports"],
  ["/stories", "Stories"],
  ["/accounts", "Accounts"],
  ["/log", "Log"],
] as const;

/** Folder tabs along the top, or along the bottom of a phone. */
export function Nav({ reports }: { reports: number }) {
  const path = usePathname();
  return (
    <nav className="tabs" aria-label="Records room">
      {tabs.map(([href, label]) => (
        <Link
          key={href}
          href={href}
          aria-current={
            (href === "/" ? path === "/" : path.startsWith(href))
              ? "page"
              : undefined
          }
        >
          {label}
          {href === "/reports" && reports > 0 && (
            <b aria-label={reports + " open"}>
              {reports > 99 ? "99+" : reports}
            </b>
          )}
        </Link>
      ))}
    </nav>
  );
}
