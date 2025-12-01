"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { usePathname } from "next/navigation";

export interface BreadcrumbItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  showHome?: boolean;
  className?: string;
}

export default function Breadcrumbs({
  items,
  showHome = true,
  className = "",
}: BreadcrumbsProps) {
  const pathname = usePathname();

  // If no items provided, auto-generate from pathname
  const breadcrumbItems: BreadcrumbItem[] = items || [];

  // Auto-generate breadcrumbs from pathname if no items provided
  if (!items && pathname) {
    const pathSegments = pathname.split("/").filter(Boolean);

    breadcrumbItems.push(
      ...pathSegments.map((segment, index) => {
        const href = "/" + pathSegments.slice(0, index + 1).join("/");
        const label = segment
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
        return { label, href };
      })
    );
  }

  if (breadcrumbItems.length === 0 && !showHome) {
    return null;
  }

  return (
    <nav
      className={`flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 ${className}`}
      aria-label="Breadcrumb"
    >
      {showHome && (
        <>
          <Link
            href="/"
            className="flex items-center hover:text-scholarfrik-accent transition-colors duration-200"
          >
            <Home className="h-4 w-4" />
            <span className="sr-only">Home</span>
          </Link>
          {breadcrumbItems.length > 0 && (
            <ChevronRight className="h-4 w-4 text-gray-400 dark:text-gray-500" />
          )}
        </>
      )}

      {breadcrumbItems.map((item, index) => {
        const isLast = index === breadcrumbItems.length - 1;

        return (
          <div key={item.href} className="flex items-center space-x-2">
            {item.icon && (
              <span className="text-gray-500 dark:text-gray-400">
                {item.icon}
              </span>
            )}
            {isLast ? (
              <span className="font-medium text-gray-900" aria-current="page">
                {item.label}
              </span>
            ) : (
              <>
                <Link
                  href={item.href}
                  className="hover:text-scholarfrik-accent transition-colors duration-200"
                >
                  {item.label}
                </Link>
                <ChevronRight className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              </>
            )}
          </div>
        );
      })}
    </nav>
  );
}
