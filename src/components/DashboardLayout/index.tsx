"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  Menu, 
  X,
  Database
} from "lucide-react";
import clsx from "clsx";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: <LayoutDashboard size={20} /> },
  { label: "Estudiantes", href: "/students", icon: <Users size={20} /> },
  { label: "Analytics", href: "/analytics", icon: <BarChart3 size={20} /> },
  { label: "Configuración", href: "/settings", icon: <Settings size={20} /> },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50">
      <aside 
        className={clsx(
          "fixed left-0 top-0 h-full w-64 bg-slate-800 text-white transition-all duration-300 z-30",
          !sidebarOpen && "-translate-x-full"
        )}
      >
        <div className="flex items-center h-16 px-6 border-b border-slate-700">
          <Database size={24} className="mr-3" />
          <span className="text-lg font-semibold">BD Masivas</span>
        </div>

        <nav className="mt-6 px-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center px-4 py-3 mb-1 rounded-lg transition-colors",
                pathname === item.href
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              )}
            >
              {item.icon}
              <span className="ml-3">{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <div className={clsx("transition-all duration-300", sidebarOpen ? "ml-64" : "ml-0")}>
        <header className="fixed top-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-20"
          style={{ left: sidebarOpen ? "256px" : "0" }}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Bases de Datos Masivas</span>
          </div>
        </header>

        <main className="pt-16 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}