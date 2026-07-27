"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, Award, ShieldCheck, Landmark, Globe } from "lucide-react";

export default function About() {
  const { t, lang } = useLanguage();



  const values = [
    { icon: <Landmark className="w-8 h-8 text-gold" />, title_en: "Strict Confidentiality", title_ar: "السرية المطلقة", desc_en: "We protect our clients' files and credentials behind strict security protocols and encrypted platforms.", desc_ar: "نحمي ملفات عملائنا وبياناتهم خلف بروتوكولات أمنية صارمة ومنصات مشفرة بالكامل." },
    { icon: <ShieldCheck className="w-8 h-8 text-gold" />, title_en: "Uncompromising Integrity", title_ar: "النزاهة الصارمة", desc_en: "Adhering to the highest ethics, we act with complete transparency and loyalty to your objectives.", desc_ar: "بالالتزام بأعلى الأخلاقيات، نعمل بشفافية تامة وولاء كامل لتحقيق أهداف عملائنا." },
    { icon: <Award className="w-8 h-8 text-gold" />, title_en: "Advocacy of Excellence", title_ar: "الدفاع المتميز", desc_en: "Every case file undergoes rigorous review, legal drafting, and pressure-testing by senior partners.", desc_ar: "يخضع كل ملف قضية لمراجعة دقيقة وصياغة قانونية واختبار قوة من قبل كبار الشركاء." },
    { icon: <Globe className="w-8 h-8 text-gold" />, title_en: "Global Perspective", title_ar: "منظور عالمي واسع", desc_en: "Our multilingual lawyers integrate regional tenancy/labor laws with global corporate compliance strategies.", desc_ar: "يدمج محامونا متعددو اللغات قوانين الإيجارات والعمل المحلية مع استراتيجيات الامتثال العالمية للشركات." }
  ];

  return (
    <div className="py-16 max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="font-serif text-4xl md:text-6xl text-luxury-black dark:text-luxury-cream font-medium">
          {lang === "ar" ? "إرث من التميز القانوني" : "A Legacy of Legal Mastery"}
        </h1>
        <p className="font-sans text-sm md:text-base text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed">
          {lang === "ar"
            ? "نحن لا نكتفي بالدفاع؛ بل نسعى جاهدين لصياغة مستقبل قانوني يحمي مصالحك وثرواتك. خريجة الجامعة الإسلامية في غزة، تلتزم المحامية فاطمة الخالدي بتقديم أقصى درجات النزاهة والاحترافية."
            : "We do not merely advocate; we strive to shape the legal landscape that protects your legacy and capital. A graduate of the Islamic University of Gaza, Attorney Fatema AL Khalidy is committed to the utmost integrity and professionalism."}
        </p>
      </div>



      {/* Core Values */}
      <div className="space-y-12">
        <h2 className="font-serif text-3xl text-center text-luxury-black dark:text-luxury-cream font-medium">
          {lang === "ar" ? "قيمنا الأساسية" : "Our Core Values"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((val, idx) => (
            <div key={idx} className="glass p-6 rounded-sm border border-gold/15 flex flex-col justify-between hover:border-gold/50 transition-all duration-300">
              <div className="mb-6">{val.icon}</div>
              <div>
                <h3 className="font-serif text-lg text-gold font-medium mb-2">
                  {lang === "ar" ? val.title_ar : val.title_en}
                </h3>
                <p className="font-sans text-xs text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed">
                  {lang === "ar" ? val.desc_ar : val.desc_en}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
}
