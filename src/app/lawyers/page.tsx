"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, Mail, Link2, Globe } from "lucide-react";
import Image from "next/image";

interface LawyerProfile {
  name_en: string;
  name_ar: string;
  role_en: string;
  role_ar: string;
  exp_en: string;
  exp_ar: string;
  email: string;
  linkedin: string;
  practice_en: string[];
  practice_ar: string[];
  avatar: string;
}

const PARTNER_LAWYERS: LawyerProfile[] = [
  {
    name_en: "Dr. Tariq Al-Deen",
    name_ar: "د. طارق آل دين",
    role_en: "Founding Partner & Senior Counsel",
    role_ar: "الشريك المؤسس والمستشار الأقدم",
    exp_en: "25+ Years Experience (Harvard Law School alumni)",
    exp_ar: "خبرة ٢٥+ عاماً (خريج كلية هارفارد للحقوق)",
    email: "t.aldeen@aldeen-partners.com",
    linkedin: "https://linkedin.com",
    practice_en: ["Corporate Law", "M&A Transactions", "International Arbitration"],
    practice_ar: ["قانون الشركات", "عمليات الاستحواذ والاندماج", "التحكيم الدولي"],
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
  },
  {
    name_en: "Helena Vance",
    name_ar: "هيلينا فانس",
    role_en: "Managing Partner",
    role_ar: "الشريك المدير",
    exp_en: "18+ Years Experience (Oxford University alumni)",
    exp_ar: "خبرة ١٨+ عاماً (خريجة جامعة أكسفورد)",
    email: "h.vance@aldeen-partners.com",
    linkedin: "https://linkedin.com",
    practice_en: ["Commercial Contracts", "IP Litigation", "Employment Law"],
    practice_ar: ["العقود التجارية", "نزاعات الملكية الفكرية", "قانون العمل"],
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400",
  },
  {
    name_en: "Faisal Al-Mansoori",
    name_ar: "فيصل المنصوري",
    role_en: "Senior litigation Partner",
    role_ar: "شريك أول قضايا وتقاضي",
    exp_en: "15+ Years Experience (Sorbonne University alumni)",
    exp_ar: "خبرة ١٥+ عاماً (خريج جامعة السوربون)",
    email: "f.mansoori@aldeen-partners.com",
    linkedin: "https://linkedin.com",
    practice_en: ["Criminal Defense", "Real Estate Disputes", "Civil Liability"],
    practice_ar: ["الدفاع الجنائي", "نزاعات العقارات والأراضي", "المسؤولية المدنية"],
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400",
  }
];

export default function Lawyers() {
  const { t, lang } = useLanguage();

  return (
    <div className="py-16 max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="font-serif text-4xl md:text-6xl text-luxury-black dark:text-luxury-cream font-medium">
          {t("nav.lawyers")}
        </h1>
        <p className="font-sans text-sm md:text-base text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed">
          {lang === "ar"
            ? "التقِ بالشركاء القانونيين النخبة الذين يقودون قضايا معقدة ويصيغون الآراء القانونية الملزمة لعملائنا."
            : "Meet the elite legal partners driving complex cases and drafting binding opinions for our clients."}
        </p>
      </div>

      {/* Lawyers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PARTNER_LAWYERS.map((lawyer, idx) => (
          <div key={idx} className="glass rounded-sm border border-gold/15 hover:border-gold/50 transition-all duration-500 overflow-hidden flex flex-col group shadow-xl">
            {/* Image Placeholder Frame */}
            <div className="relative h-80 bg-luxury-charcoal/30 overflow-hidden flex items-center justify-center border-b border-gold/10">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700 opacity-80" style={{ backgroundImage: `url(${lawyer.avatar})` }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-80"></div>
              
              {/* Overlay Badge */}
              <div className="absolute bottom-4 ltr:left-4 rtl:right-4 bg-gold/10 border border-gold/30 backdrop-blur-md px-3 py-1 text-[10px] uppercase font-bold tracking-widest text-gold">
                {lang === "ar" ? lawyer.role_ar : lawyer.role_en}
              </div>
            </div>

            {/* Profile Info */}
            <div className="p-8 flex-grow flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-semibold mb-1 group-hover:text-gold transition-colors duration-300">
                  {lang === "ar" ? lawyer.name_ar : lawyer.name_en}
                </h3>
                <p className="font-sans text-xs text-gold/80 font-medium mb-4">
                  {lang === "ar" ? lawyer.exp_ar : lawyer.exp_en}
                </p>

                {/* Practice Areas */}
                <div className="space-y-2">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-luxury-black/40 dark:text-luxury-cream/40">
                    {lang === "ar" ? "مجالات التخصص" : "Practice Focus"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(lang === "ar" ? lawyer.practice_ar : lawyer.practice_en).map((p, i) => (
                      <span key={i} className="px-2 py-0.5 bg-gold/5 border border-gold/15 text-[10px] rounded-sm text-luxury-black/70 dark:text-luxury-cream/70 font-medium">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="flex items-center space-x-3 space-x-reverse pt-4 border-t border-gold/10">
                <a
                  href={`mailto:${lawyer.email}`}
                  className="p-2 rounded-full border border-gold/10 hover:border-gold hover:bg-gold/10 text-gold transition-all duration-300"
                  title="Confidential Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={lawyer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border border-gold/10 hover:border-gold hover:bg-gold/10 text-gold transition-all duration-300"
                  title="LinkedIn Profile"
                >
                  <Link2 className="w-4 h-4" />
                </a>
                <span className="text-[10px] text-luxury-black/30 dark:text-luxury-cream/30 uppercase tracking-widest font-semibold ml-auto rtl:mr-auto rtl:ml-0 flex items-center space-x-1 space-x-reverse">
                  <Scale className="w-3 h-3 text-gold" />
                  <span>{lang === "ar" ? "محامٍ معتمد" : "Certified Counsel"}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
