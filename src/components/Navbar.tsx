"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { useDarkMode } from "@/context/DarkModeContext";
import { User, Menu, Moon, Sun, X, Scale, LogOut, Home, Info, Briefcase, Users, FileText, HelpCircle, PhoneCall } from "lucide-react";

export default function Navbar() {
  const { lang, t } = useLanguage();
  const { user, logout } = useAuth();
  const { isDark, toggleDark, mounted } = useDarkMode();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleMouseMove = (e: MouseEvent) => setIsHovered(e.clientY < 90);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, []);

  const navLinks = [
    { name: t("nav.home"), path: "/", icon: <Home size={18} /> },
    { name: t("nav.about"), path: "/about", icon: <Info size={18} /> },
    { name: t("nav.services"), path: "/services", icon: <Briefcase size={18} /> },
    { name: t("nav.lawyers"), path: "/lawyers", icon: <Users size={18} /> },
    { name: t("nav.blog"), path: "/blog", icon: <FileText size={18} /> },
    { name: t("nav.faq"), path: "/faq", icon: <HelpCircle size={18} /> },
    { name: t("nav.contact"), path: "/contact", icon: <PhoneCall size={18} /> },
  ];

  const portalHref = user
    ? user.role === "admin"
      ? "/admin"
      : user.role === "lawyer"
        ? "/lawyer-dashboard"
        : "/client-dashboard"
    : "/auth";

  const portalLabel = user
    ? user.role === "admin"
      ? t("nav.adminPortal")
      : user.role === "lawyer"
        ? t("nav.lawyerPortal")
        : t("nav.clientPortal")
    : t("nav.clientPortal");

  // Navbar visibility logic
  const navbarVisible = !scrolled || isHovered || mobileOpen;

  return (
    <>
      {/* Main Navbar */}
      <nav
        className={[
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          !scrolled
            ? "bg-transparent"
            : navbarVisible
              ? "bg-white/90 dark:bg-luxury-black/95 backdrop-blur-xl border-b border-gold/15 shadow-lg shadow-luxury-black/5"
              : "-translate-y-full bg-white/90 dark:bg-luxury-black/95 backdrop-blur-xl border-b border-gold/15",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Brand */}
            <Link href="/" className="flex flex-col items-center justify-center leading-none group no-underline" style={{ textDecoration: "none", borderBottom: "none", boxShadow: "none" }} id="navbar-brand">
              <span className="font-serif text-xl font-semibold text-gold group-hover:opacity-80 transition-opacity" style={{ textDecoration: "none", border: "none" }}>
                المحامية / فاطمة الخالدي
              </span>
              <span className="font-sans text-gold/70 uppercase tracking-[0.12em] mt-0.5 text-center" style={{ fontSize: "0.6rem", textDecoration: "none", border: "none" }}>
                Fatema AL Khalidy
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="font-sans text-xs font-medium uppercase tracking-wider px-3 py-2 text-gold hover:text-gold rounded-sm hover:bg-gold/5 transition-all duration-200 no-underline"
                  id={`nav-${link.path.replace("/", "") || "home"}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDark}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-gold/25 text-gold hover:bg-gold/10 hover:border-gold/50 transition-all duration-300"
                aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                id="dark-mode-toggle-desktop"
              >
                {mounted && (isDark ? <Sun size={16} className="transition-transform duration-300 rotate-0" /> : <Moon size={16} className="transition-transform duration-300" />)}
              </button>

              {/* Portal Link */}
              <Link
                href={portalHref}
                className="flex items-center gap-1.5 px-4 py-2 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-gold hover:text-luxury-black hover:border-gold transition-all duration-300 no-underline"
                id="nav-portal-btn"
              >
                <User size={14} />
                <span>{portalLabel}</span>
              </Link>

              {/* Logout */}
              {user && (
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-400/80 hover:text-red-400 uppercase tracking-wider transition-colors duration-200"
                  id="nav-logout-btn"
                >
                  <LogOut size={14} />
                </button>
              )}
            </div>

            {/* Mobile: Dark Toggle + Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={toggleDark}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-gold/25 text-gold hover:bg-gold/10 transition-all duration-300"
                aria-label="Toggle theme"
                id="dark-mode-toggle-mobile"
              >
                {mounted && (isDark ? <Sun size={16} /> : <Moon size={16} />)}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="w-9 h-9 flex items-center justify-center rounded-sm text-gold hover:bg-gold/10 transition-all duration-200"
                aria-label="Toggle mobile menu"
                id="mobile-menu-toggle"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-luxury-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={[
          "fixed top-0 z-50 h-full w-72 bg-luxury-black border-l border-gold/20 shadow-2xl transition-all duration-400 lg:hidden flex flex-col",
          lang === "ar" ? "left-0" : "right-0",
          mobileOpen ? "translate-x-0" : lang === "ar" ? "-translate-x-full" : "translate-x-full",
        ].join(" ")}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-5 border-b border-gold/15">
          <div className="flex flex-col items-center">
            <span className="font-serif text-lg font-semibold text-gold" style={{ textDecoration: "none", border: "none" }}>المحامية / فاطمة الخالدي</span>
            <span className="font-sans text-gold/60 uppercase tracking-widest mt-0.5 text-center" style={{ fontSize: "0.55rem", textDecoration: "none", border: "none" }}>
              Fatema AL Khalidy
            </span>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="w-8 h-8 flex items-center justify-center text-gold/60 hover:text-gold rounded-full hover:bg-gold/10 transition-all duration-200"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto py-4">
          {navLinks.map((link, idx) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setMobileOpen(false)}
              className="flex items-center px-5 py-3.5 text-sm font-medium text-gold hover:text-gold hover:bg-gold/5 transition-all duration-200 no-underline border-b border-gold/5"
              style={{ animationDelay: `${idx * 30}ms` }}
              id={`mobile-nav-${link.path.replace("/", "") || "home"}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Drawer Footer Actions */}
        <div className="p-5 border-t border-gold/15 space-y-3">
          <Link
            href={portalHref}
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 bg-gold text-luxury-black font-semibold text-xs uppercase tracking-wider rounded-sm hover:bg-gold-light transition-all duration-300 no-underline"
            id="mobile-portal-btn"
          >
            <User size={14} />
            <span>{portalLabel}</span>
          </Link>
          {user && (
            <button
              onClick={() => { setMobileOpen(false); logout(); }}
              className="flex items-center justify-center gap-2 w-full py-3 border border-red-500/30 text-red-400 font-semibold text-xs uppercase tracking-wider rounded-sm hover:bg-red-500/10 transition-all duration-300"
            >
              <LogOut size={14} />
              <span>{t("btn.logout")}</span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}
