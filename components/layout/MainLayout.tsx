"use client";

import React, { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/store/hooks";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const user = useAppSelector((s) => s.app.user);
  const pathname = usePathname();

  const showSidebar = user && pathname !== "/login";

  return (
    <main
      className={`transition-all duration-300 ${
        showSidebar ? "lg:ml-[var(--sidebar-width)]" : "ml-0"
      }`}
    >
      {children}
    </main>
  );
}
