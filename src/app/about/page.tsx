"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, Award, ShieldCheck, Landmark, Globe } from "lucide-react";

export default function About() {
  const { t, lang } = useLanguage();

  const milestones = [
    { year: "2001", title_en: "Foundation", title_ar: "التأسيس", desc_en: "Al-Deen & Partners established in Dubai with three senior legal practitioners.", desc_ar: "تأسيس مكتب آل دين وشركاؤه في دبي بثلاثة ممارسين قانونيين كبار." },
    { year: "2008", title_en: "International Expansion", title_ar: "التوسع الدولي", desc_en: "Opened administrative offices in London and Riyadh, broadening cross-border M&A capabilities.", desc_ar: "افتتاح مكاتب إدارية في لندن والرياض، وتوسيع القدرات في عمليات الاندماج والاستحواذ العابرة للحدود." },
    { year: "2015", title_en: "Global Arbitration Leadership", title_ar: "ريادة التحكيم الدولي", desc_en: "Recognized as a leading boutique arbitration team for major trade and maritime disputes.", desc_ar: "تصنيف الفريق كأحد فرق التحكيم الرائدة في النزاعات التجارية والبحرية الكبرى." },
    { year: "2022", title_en: "Digital Transformation", title_ar: "التحول الرقمي الشامل", desc_en: "Launched encrypted document portals and introduced case analytics dashboard for elite international corporate clients.", desc_ar: "إطلاق بوابات المستندات المشفرة وإدخال لوحات تحليلات القضايا لعملاء النخبة من الشركات الدولية." }
  ];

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
            ? "نحن لا نكتفي بالدفاع؛ بل نسعى جاهدين لصياغة مستقبل قانوني يحمي مصالحك وثرواتك."
            : "We do not merely advocate; we strive to shape the legal landscape that protects your legacy and capital."}
        </p>
      </div>

      {/* Philosophy Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-luxury-bg-light dark:bg-luxury-charcoal p-8 md:p-12 rounded-sm border border-gold/10">
        <div className="space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl text-gold font-medium">
            {lang === "ar" ? "رؤيتنا الاستراتيجية" : "Our Strategic Vision"}
          </h2>
          <p className="font-sans text-sm md:text-base text-luxury-black/75 dark:text-luxury-cream/75 leading-relaxed">
            {lang === "ar"
              ? "مهمتنا هي تبسيط التعقيدات القانونية الدولية. نوجه عملائنا في صياغة العقود المعقدة، والتحكيم بين الأطراف المتنازعة، وتمثيلهم أمام المحاكم الجنائية والمدنية بأعلى مستويات الاحترافية."
              : "Our mission is to simplify cross-border legal complexities. We guide clients through high-risk contracts, multi-jurisdiction arbitration, and high-profile criminal or civil defense with elite execution."}
          </p>
          <p className="font-sans text-sm md:text-base text-luxury-black/75 dark:text-luxury-cream/75 leading-relaxed">
            {lang === "ar"
              ? "من خلال دمج التكنولوجيا المشفرة المتقدمة مع عقود من الممارسة القانونية الموثوقة، نضمن بقاء مصالحك آمنة وسرية دائماً."
              : "By merging modern encrypted tech with decades of trusted legal custom, we ensure your interest remains secure and confidential at all stages."}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="glass p-6 rounded-sm text-center">
            <div className="font-serif text-3xl md:text-4xl text-gold font-bold">25+</div>
            <div className="text-xs text-luxury-black/60 dark:text-luxury-cream/60 mt-1">{lang === "ar" ? "عاماً من الخبرة" : "Years of Experience"}</div>
          </div>
          <div className="glass p-6 rounded-sm text-center">
            <div className="font-serif text-3xl md:text-4xl text-gold font-bold">98%</div>
            <div className="text-xs text-luxury-black/60 dark:text-luxury-cream/60 mt-1">{lang === "ar" ? "نسبة النجاح" : "Success Rate"}</div>
          </div>
          <div className="glass p-6 rounded-sm text-center">
            <div className="font-serif text-3xl md:text-4xl text-gold font-bold">100+</div>
            <div className="text-xs text-luxury-black/60 dark:text-luxury-cream/60 mt-1">{lang === "ar" ? "نزاعات تجارية كبرى" : "Major Arbitrations"}</div>
          </div>
          <div className="glass p-6 rounded-sm text-center">
            <div className="font-serif text-3xl md:text-4xl text-gold font-bold">24/7</div>
            <div className="text-xs text-luxury-black/60 dark:text-luxury-cream/60 mt-1">{lang === "ar" ? "بوابة مشفرة آمنة" : "Client File Vault"}</div>
          </div>
        </div>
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

      {/* Historical Timeline */}
      <div className="space-y-12">
        <h2 className="font-serif text-3xl text-center text-luxury-black dark:text-luxury-cream font-medium">
          {lang === "ar" ? "مسيرة التميز" : "Our Historical Journey"}
        </h2>
        <div className="relative border-l border-gold/25 ltr:ml-4 rtl:mr-4 rtl:border-l-0 rtl:border-r rtl:border-gold/25 space-y-10 py-4 pl-8 rtl:pr-8">
          {milestones.map((mile, idx) => (
            <div key={idx} className="relative group">
              {/* Dot */}
              <div className="absolute -left-10 rtl:-right-10 top-1.5 w-4.5 h-4.5 rounded-full bg-luxury-black dark:bg-luxury-cream border-2 border-gold group-hover:bg-gold transition-colors duration-300"></div>
              <div className="space-y-1">
                <span className="font-serif text-sm font-semibold text-gold tracking-wider">{mile.year}</span>
                <h3 className="font-serif text-xl text-luxury-black dark:text-luxury-cream font-medium">
                  {lang === "ar" ? mile.title_ar : mile.title_en}
                </h3>
                <p className="font-sans text-xs md:text-sm text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed max-w-2xl">
                  {lang === "ar" ? mile.desc_ar : mile.desc_en}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
