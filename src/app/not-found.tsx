"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const { lang, t } = useLanguage();

  return (
    <div className="flex-grow flex flex-col items-center justify-center min-h-[70vh] px-6 text-center space-y-8 bg-radial from-luxury-brown/10 to-transparent">
      <Scale className="w-16 h-16 text-gold animate-bounce" />
      <div className="space-y-3">
        <h1 className="font-serif text-8xl text-gold font-bold tracking-widest">404</h1>
        <h2 className="font-serif text-2xl md:text-3xl text-luxury-black dark:text-luxury-cream font-medium">
          {lang === "ar" ? "الصفحة غير موجودة" : "Document Not Found"}
        </h2>
        <p className="font-sans text-xs md:text-sm text-luxury-black/60 dark:text-luxury-cream/60 max-w-md mx-auto leading-relaxed">
          {lang === "ar"
            ? "عذراً، الملف أو الصفحة التي تبحث عنها قد تم نقلها أو أرشفتها أو أنها غير موجودة في سجلاتنا."
            : "The page or record you are searching for might have been archived, renamed, or is unavailable in our registry."}
        </p>
      </div>
      <div>
        <Link
          href="/"
          className="inline-flex items-center space-x-2 space-x-reverse px-6 py-3 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300"
          id="notfound-home-btn"
        >
          <ArrowLeft className="w-4 h-4 rtl-flip" />
          <span>{t("nav.home")}</span>
        </Link>
      </div>
    </div>
  );
}
