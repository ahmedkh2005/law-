"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, UserRole } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, User, Lock, ArrowRight, Shield } from "lucide-react";

export default function AuthPortal() {
  const router = useRouter();
  const { login } = useAuth();
  const { lang, t } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<UserRole>("client");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const emailVal = email || `${role}@aldeen-partners.com`;
    const nameVal = fullName || `${role.charAt(0).toUpperCase() + role.slice(1)} Member`;

    if (role === "admin") {
      if (emailVal !== "ahmedkhaldi557@gmail.com") {
        setErrorMsg(lang === "ar" ? "هذا الإيميل غير مصرح له بالدخول كمدير" : "Email not authorized for admin access");
        setLoading(false);
        return;
      }
      if (password !== "Ahmedqp8899####") {
        setErrorMsg(lang === "ar" ? "كلمة السر غير صحيحة" : "Incorrect password");
        setLoading(false);
        return;
      }
    }

    await login(emailVal, role, nameVal);
    
    // Redirect according to role
    if (role === "admin") {
      router.push("/admin");
    } else if (role === "lawyer") {
      router.push("/lawyer-dashboard");
    } else {
      router.push("/client-dashboard");
    }
    setLoading(false);
  };

  return (
    <div className="flex-grow flex items-center justify-center min-h-[80vh] px-6 py-12 bg-radial from-luxury-brown/10 to-transparent">
      <div className="glass p-8 md:p-10 rounded-sm border border-gold/15 shadow-2xl w-full max-w-md space-y-8 font-sans">
        {/* Brand Icon */}
        <div className="text-center space-y-3">
          <Scale className="w-12 h-12 text-gold mx-auto" />
          <h2 className="font-serif text-3xl font-semibold tracking-wider text-luxury-black dark:text-luxury-cream">
            {lang === "ar" ? "بوابة الخدمات الرقمية" : "Secure Client Console"}
          </h2>
          <p className="text-xs text-luxury-black/50 dark:text-luxury-cream/50">
            {lang === "ar" ? "تسجيل دخول آمن للعملاء والشركاء والمشرفين" : "Login access for clients, attorneys, and administration"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6 text-sm">
          {errorMsg && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-sm text-red-500 text-xs text-center font-bold">
              {errorMsg}
            </div>
          )}
          {/* Role selector */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
              {lang === "ar" ? "صلاحية الوصول / الدور" : "Select Portal Access"}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["client", "lawyer", "admin"] as UserRole[]).map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setRole(r)}
                  className={`py-2 px-3 border rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                    role === r
                      ? "bg-gold text-luxury-black border-transparent shadow-lg"
                      : "bg-transparent border-gold/20 text-luxury-black/75 dark:text-luxury-cream/75 hover:border-gold/50"
                  }`}
                  id={`auth-role-${r}`}
                >
                  {r === "client" ? t("nav.clientPortal").split(" ")[0] : r === "lawyer" ? t("nav.lawyerPortal").split(" ")[0] : "Admin"}
                </button>
              ))}
            </div>
          </div>

          {/* Full Name - Hidden for Admin */}
          {role !== "admin" && (
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                {lang === "ar" ? "الاسم الكامل" : "Display Name"}
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={role === "client" ? "e.g. Sarah Jenkins" : "e.g. Dr. Tariq Al-Deen"}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 bg-transparent border border-gold/25 focus:border-gold focus:outline-none rounded-sm text-luxury-black dark:text-luxury-cream text-xs pr-10 pl-4"
                  id="auth-name"
                />
                <User className="w-4 h-4 text-gold absolute right-3 top-1/2 -translate-y-1/2 rtl:left-3 rtl:right-auto" />
              </div>
            </div>
          )}

          {/* Email */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
              {lang === "ar" ? "البريد الإلكتروني" : "Email Address"}
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder={`${role}@aldeen-partners.com`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-transparent border border-gold/25 focus:border-gold focus:outline-none rounded-sm text-luxury-black dark:text-luxury-cream text-xs pr-10 pl-4"
                id="auth-email"
              />
              <User className="w-4 h-4 text-gold absolute right-3 top-1/2 -translate-y-1/2 rtl:left-3 rtl:right-auto" />
            </div>
          </div>

          {/* Password (for everyone or just admin, let's show it for all) */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
              {lang === "ar" ? "كلمة المرور" : "Password"}
            </label>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-transparent border border-gold/25 focus:border-gold focus:outline-none rounded-sm text-luxury-black dark:text-luxury-cream text-xs pr-10 pl-4"
                id="auth-password"
              />
              <Lock className="w-4 h-4 text-gold absolute right-3 top-1/2 -translate-y-1/2 rtl:left-3 rtl:right-auto" />
            </div>
          </div>

          {/* Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300 flex items-center justify-center space-x-2 space-x-reverse disabled:opacity-50"
            id="auth-submit"
          >
            <span>{loading ? t("btn.loading") : t("btn.login")}</span>
            <ArrowRight className="w-4 h-4 rtl-flip" />
          </button>
        </form>

        {/* Security Warning badge */}
        <div className="pt-4 border-t border-gold/10 text-center flex items-center justify-center space-x-2 space-x-reverse text-[10px] text-luxury-black/40 dark:text-luxury-cream/40 uppercase tracking-widest font-semibold">
          <Shield className="w-3.5 h-3.5 text-gold" />
          <span>{lang === "ar" ? "بوابة مشفرة معتمدة من Supabase" : "Supabase Authenticated Portal"}</span>
        </div>
      </div>
    </div>
  );
}
