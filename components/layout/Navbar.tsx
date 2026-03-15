"use client";

import React from "react";

import { usePathname, useRouter } from "next/navigation";

import Button from "@/components/ui/Button";
import { IconMenu } from "@/components/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout } from "@/store/appSlice";

export default function Navbar() {
  const user = useAppSelector((s) => s.app.user);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  if (!user || pathname === "/login") return null;

  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-50">
      {" "}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {" "}
        <div className="flex justify-between items-center h-12">
          {" "}
          <div className="flex items-center gap-3">
            {" "}
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gray-100 text-gray-700"
              onClick={() =>
                window.dispatchEvent(new Event("staffhub:sidebar-toggle"))
              }
              aria-label="Toggle sidebar"
            >
              {" "}
              <IconMenu className="w-5 h-5" />{" "}
            </button>{" "}
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2"
              aria-label="Go to dashboard"
            >
              {" "}
              <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.12)]" />{" "}
              <span className="text-base font-semibold text-gray-900 tracking-tight">
                {" "}
                StaffHub{" "}
              </span>{" "}
            </button>{" "}
          </div>{" "}
          <div className="flex items-center gap-3">
            {" "}
            <span className="text-[11px] text-gray-600 hidden sm:block">
              {" "}
              {user.name}
            </span>{" "}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-[11px]"
            >
              {" "}
              Logout{" "}
            </Button>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </nav>
  );
}
