"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, ShieldCheck, Award, Briefcase, Landmark, BookOpen, UserCheck, Heart, FileText, Home } from "lucide-react";

interface PracticeArea {
  slug: string;
  icon: React.ReactNode;
  key: string;
}

export default function Services() {
  const { t, lang } = useLanguage();

  const servicesList: PracticeArea[] = [
    { slug: "civil", icon: <Scale className="w-8 h-8 text-gold" />, key: "civil" },
    { slug: "criminal", icon: <ShieldCheck className="w-8 h-8 text-gold" />, key: "criminal" },
    { slug: "commercial", icon: <Briefcase className="w-8 h-8 text-gold" />, key: "commercial" },
    { slug: "corporate", icon: <Landmark className="w-8 h-8 text-gold" />, key: "corporate" },
    { slug: "contracts", icon: <FileText className="w-8 h-8 text-gold" />, key: "contracts" },
    { slug: "labor", icon: <UserCheck className="w-8 h-8 text-gold" />, key: "labor" },
    { slug: "family", icon: <Heart className="w-8 h-8 text-gold" />, key: "family" },
    { slug: "inheritance", icon: <BookOpen className="w-8 h-8 text-gold" />, key: "inheritance" },
    { slug: "realestate", icon: <Home className="w-8 h-8 text-gold" />, key: "realestate" },
    { slug: "arbitration", icon: <Award className="w-8 h-8 text-gold" />, key: "arbitration" }
  ];

  return (
    <div className="py-16 max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="font-serif text-4xl md:text-6xl text-luxury-black dark:text-luxury-cream font-medium">
          {t("services.title")}
        </h1>
        <p className="font-sans text-sm md:text-base text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed">
          {t("services.subtitle")}
        </p>
      </div>

      {/* Grid of all 10 services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesList.map((service) => (
          <Link href={`/services/${service.slug}`} key={service.slug} className="group" id={`service-link-${service.slug}`}>
            <div className="glass p-8 h-full rounded-sm border border-gold/15 hover:border-gold/50 transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between shadow-lg">
              <div>
                <div className="p-3 bg-gold/5 rounded-sm inline-block mb-6 border border-gold/10 group-hover:bg-gold/10 transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3 group-hover:text-gold transition-colors duration-300">
                  {t(`services.${service.key}`)}
                </h3>
                <p className="font-sans text-xs md:text-sm text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed">
                  {t(`services.${service.key}.desc`)}
                </p>
              </div>
              <div className="flex items-center space-x-1 space-x-reverse text-xs font-semibold text-gold group-hover:underline pt-6">
                <span>{lang === "ar" ? "تفاصيل الخدمة والخطوات" : "View Process & FAQ"}</span>
                <span className="rtl:rotate-180">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
