"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { IconBolt, IconChevronLeft, IconHome, IconUsers } from "../icons";

export default function Sidebar() {
  const user = useAppSelector((s) => s.app.user);
  const employees = useAppSelector((s) => s.app.employees);
  const gradeLevels = useAppSelector((s) => s.app.gradeLevels);
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sidebar-width",
      isCollapsed ? "4rem" : "16rem",
    );
  }, [isCollapsed]);

  useEffect(() => {
    const onToggle = () => setIsMobileOpen((v) => !v);
    const onClose = () => setIsMobileOpen(false);

    window.addEventListener("staffhub:sidebar-toggle", onToggle);
    window.addEventListener("staffhub:sidebar-close", onClose);
    return () => {
      window.removeEventListener("staffhub:sidebar-toggle", onToggle);
      window.removeEventListener("staffhub:sidebar-close", onClose);
    };
  }, []);

  if (!user || pathname === "/login") return null;

  const navItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: <IconHome className="w-5 h-5" />,
    },
    {
      href: "/employees",
      label: "Employees",
      icon: <IconUsers className="w-5 h-5" />,
      badge: employees.length,
    },
  ];

  const stats = [
    {
      label: "Total Staff",
      value: employees.length,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Grade Levels",
      value: gradeLevels.length,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      label: "Departments",
      value: Array.from(new Set(employees.map((e) => e.department))).length,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  const recentDepartments = Array.from(
    new Set(employees.map((e) => e.department)),
  ).slice(0, 5);

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-14 h-[calc(100vh-3.5rem)] bg-white backdrop-blur-xl border-r border-gray-200 transition-all duration-300 z-40 ${
          isCollapsed ? "w-16" : "w-64"
        } ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute -right-3 top-6 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors z-40"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <IconChevronLeft
              className={`w-3 h-3 text-gray-600 transition-transform ${
                isCollapsed ? "rotate-180" : ""
              }`}
            />
          </button>

          <nav className="flex-1 px-3 py-4 overflow-y-auto">
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                    title={isCollapsed ? item.label : ""}
                  >
                    <div className="flex items-center space-x-3">
                      <span
                        className={
                          isActive ? "text-indigo-600" : "text-gray-500"
                        }
                      >
                        {item.icon}
                      </span>
                      {!isCollapsed && <span>{item.label}</span>}
                    </div>
                    {!isCollapsed && item.badge !== undefined && (
                      <span className="px-2 py-0.5 text-[11px] font-semibold bg-indigo-100 text-indigo-700 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {!isCollapsed && (
              <>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Statistics
                  </h3>
                  <div className="space-y-2">
                    {stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="px-3 py-2 rounded-lg bg-gray-50"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-600">
                            {stat.label}
                          </span>
                          <span className={`text-base font-bold ${stat.color}`}>
                            {stat.value}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {recentDepartments.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                      Departments
                    </h3>
                    <div className="space-y-1">
                      {recentDepartments.map((dept) => (
                        <div
                          key={dept}
                          className="px-3 py-2 flex items-center justify-between text-xs text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer"
                        >
                          <span className="truncate">{dept}</span>
                          <span className="ml-2 px-1.5 py-0.5 bg-gray-200 text-gray-700 rounded text-xs font-medium">
                            {
                              employees.filter((e) => e.department === dept)
                                .length
                            }
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {gradeLevels.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                      Grade Levels
                    </h3>
                    <div className="space-y-1">
                      {gradeLevels.slice(0, 5).map((grade) => (
                        <div
                          key={grade.id}
                          className="px-3 py-2 flex items-center justify-between text-xs hover:bg-gray-50 rounded-lg cursor-pointer"
                        >
                          <span className="font-medium text-indigo-600 truncate">
                            {grade.name}
                          </span>
                          <span className="ml-2 px-1.5 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs font-medium">
                            {
                              employees.filter((e) => e.gradeLevel === grade.id)
                                .length
                            }
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </nav>

          {!isCollapsed && (
            <div className="p-4 border-t border-gray-200">
              <div className="px-3 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg text-white">
                <div className="flex items-center space-x-2 mb-1">
                  <IconBolt className="w-4 h-4" />
                  <span className="text-xs font-semibold">Quick Tip</span>
                </div>
                <p className="text-xs text-indigo-50">
                  Use the search bar to quickly find employees by name or role
                </p>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
