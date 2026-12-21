"use client"
import "@/app/admin/admin.css";
import AdminHeader from "../components/admin/AdminHeader";
import AdminSidebar from "../components/admin/AdminSidebar";
import ChatMessenger from "../components/admin/ChatMessenger";

import {NotificationProvider} from "@/contexts/NotificationContext";
import { Theme } from "@radix-ui/themes";
import { SessionProvider, useSession } from "next-auth/react";
import localFont from "next/font/local";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ChatProvider } from "@/contexts/ChatContext";

const outfit = localFont({
  src: [
    { path: "../fonts/outfit-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../fonts/outfit-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/outfit-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/outfit-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/outfit-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/outfit-latin-800-normal.woff2", weight: "800", style: "normal" },
    { path: "../fonts/outfit-latin-900-normal.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-outfit",
  display: "swap",
});

// Admin Layout Content Component
function AdminLayoutContent({
  children,
  onMenuToggle,
  isMobileSidebarOpen,
  isSidebarCollapsed,
  isDesktopView,
  closeSidebar
}: {
  children: React.ReactNode;
  onMenuToggle: () => void;
  isMobileSidebarOpen: boolean;
  isSidebarCollapsed: boolean;
  isDesktopView: boolean;
  closeSidebar: () => void;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // If we're not on the login page and the session is not loading
    if (pathname !== '/admin/login' && status !== 'loading') {
      // If no session, redirect to login
      if (!session) {
        router.push('/admin/login');
        return;
      }

      // If session exists but no role, or invalid role, redirect to login
      if (!session.user?.role || !['Admin', 'Editor', 'Author'].includes(session.user.role)) {
        router.push('/admin/login');
        return;
      }
    }
  }, [session, status, pathname, router]);

  // Show loading while checking authentication
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If no session and not on login page, don't render content
  if (!session && pathname !== '/admin/login') {
    return null;
  }

  return (
    <div
      className={`min-h-screen bg-gray-50 flex ${outfit.variable} font-outfit`}
      data-admin-layout
      data-sidebar-collapsed={isSidebarCollapsed}
      style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
    >
      {/* Part 1: Sidebar */}
      {pathname !== '/admin/login' && (
        <aside className="flex-shrink-0">
          <AdminSidebar
            isMobileOpen={isMobileSidebarOpen}
            isCollapsed={isSidebarCollapsed}
            isDesktopView={isDesktopView}
            onClose={closeSidebar}
            onToggleCollapse={onMenuToggle}
          />
        </aside>
      )}

      {/* Part 2: Header and Main Content Section */}
      <section className="flex-1 flex flex-col min-w-0 h-dvh transition-all duration-300">
        {pathname !== '/admin/login' && (
          <AdminHeader
            onMenuToggle={onMenuToggle}
            isMobileSidebarOpen={isMobileSidebarOpen}
            isSidebarCollapsed={isSidebarCollapsed}
            isDesktopView={isDesktopView}
          />
        )}

        <main className={`
          flex-1  p-3
          transition-all duration-300 ease-in-out
          overflow-y-auto

        `}>
          <div className="max-w-full mx-2">
            {children}
          </div>
        </main>
      </section>
    </div>
  );
}
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isDesktopView, setIsDesktopView] = useState(false);

  useEffect(() => {
    // Add admin-page class to body
    document.body.classList.add('admin-page');
    return () => {
      document.body.classList.remove('admin-page');
    };
  }, []);

  // Handle responsive behavior
  useEffect(() => {
    const checkScreenSize = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktopView(desktop);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Ensure sidebar behaves correctly per breakpoint
  useEffect(() => {
    if (!isDesktopView) {
      setIsSidebarCollapsed(false);
      setIsMobileSidebarOpen(false);
    }
  }, [isDesktopView]);

  const toggleSidebar = () => {
    if (isDesktopView) {
      setIsSidebarCollapsed((prev) => !prev);
    } else {
      setIsMobileSidebarOpen((prev) => !prev);
    }
  };

  const closeSidebar = () => {
    if (!isDesktopView) {
      setIsMobileSidebarOpen(false);
    }
  };
  return (
    <SessionProvider>
      <Theme>
        <NotificationProvider>
          <ChatProvider>
            <AdminLayoutContent
              onMenuToggle={toggleSidebar}
              isMobileSidebarOpen={isMobileSidebarOpen}
              isSidebarCollapsed={isSidebarCollapsed}
              isDesktopView={isDesktopView}
              closeSidebar={closeSidebar}
            >
              {children}
            </AdminLayoutContent>
            <ChatMessenger />
          </ChatProvider>
        </NotificationProvider>
      </Theme>
    </SessionProvider>
  );
}
