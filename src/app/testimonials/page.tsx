"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, Quote, Star, Award } from "lucide-react";

interface Testimonial {
  author: string;
  role_en: string;
  role_ar: string;
  text_en: string;
  text_ar: string;
  rating: number;
}

const TESTIMONIALS_LIST: Testimonial[] = [
  {
    author: "Jean-Louis Dupont",
    role_en: "Chief Operating Officer, EuroTech Ltd",
    role_ar: "الرئيس التنفيذي للعمليات، يوروتيك المحدودة",
    text_en: "The legal minds at Al-Deen & Partners navigated our multi-jurisdictional IP dispute with strategic mastery. Their execution in international mediation was absolute, yielding a complete victory.",
    text_ar: "قاد فريق آل دين وشركاؤه عملية التحكيم الدولي لشركتنا في نزاع تجاري معقد عابر للحدود. كانت خبرتهم الاستراتيجية وسرعتهم حاسمة في تحقيق فوز ساحق بنسبة 100%.",
    rating: 5,
  },
  {
    author: "Mariam Al-Hashemi",
    role_en: "Founder, Al-Hashemi Real Estate Group",
    role_ar: "مؤسس مجموعة الهاشمي العقارية",
    text_en: "We retain Al-Deen & Partners for all corporate acquisitions. Their due diligence reports are highly detailed, shielding us from municipal zoning and tenancy conflicts. Highly recommended.",
    text_ar: "نحن نتعامل مع مكتب آل دين وشركاؤه في جميع عمليات الاستحواذ العقاري. تقارير التقصي النافي للجهالة التي يقدمونها مفصلة للغاية وتدعمنا في حماية أصولنا من النزاعات الإيجارية والتنظيمية.",
    rating: 5,
  },
  {
    author: "Richard Vance",
    role_en: "General Counsel, Global Financial Ventures",
    role_ar: "المستشار القانوني العام، للمشاريع المالية العالمية",
    text_en: "Dr. Tariq provided board-level advisory during a complex cross-border merger. His contract draft was non-breachable, ensuring full compliance and frictionless government approvals.",
    text_ar: "قدم الدكتور طارق استشارات قانونية رفيعة المستوى لمجلس الإدارة أثناء عملية اندماج معقدة عابرة للحدود. كانت مسودات العقود غير قابلة للاختراق، مما ضمن امتثالاً كاملاً وموافقات حكومية سلسة.",
    rating: 5,
  }
];

export default function Testimonials() {
  const { lang, t } = useLanguage();

  return (
    <div className="py-16 max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl text-luxury-black dark:text-luxury-cream font-medium">
          {lang === "ar" ? "آراء عملائنا وشركاء النجاح" : "Client Success Stories"}
        </h1>
        <p className="font-sans text-sm md:text-base text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed">
          {lang === "ar"
            ? "نحن نعتز بالثقة التي يوليها لنا كبار رجال الأعمال والشركات العالمية في تمثيلهم وحماية مصالحهم."
            : "We are proud of the trust placed in us by leading entrepreneurs and international corporations to advocate for their interests."}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TESTIMONIALS_LIST.map((test, idx) => (
          <div key={idx} className="glass p-8 rounded-sm border border-gold/15 flex flex-col justify-between hover:border-gold/50 transition-all duration-300 shadow-lg relative">
            <Quote className="w-10 h-10 text-gold/20 absolute top-4 ltr:right-4 rtl:left-4" />
            
            <div>
              {/* Rating stars */}
              <div className="flex items-center space-x-1 space-x-reverse mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              
              <p className="font-serif text-base italic leading-relaxed text-luxury-black/80 dark:text-luxury-cream/80 mb-8">
                “{lang === "ar" ? test.text_ar : test.text_en}”
              </p>
            </div>

            <div className="font-sans border-t border-gold/10 pt-4 flex items-center justify-between">
              <div>
                <h4 className="font-serif text-lg text-gold font-semibold">{test.author}</h4>
                <p className="text-xs text-luxury-black/50 dark:text-luxury-cream/50 mt-0.5">
                  {lang === "ar" ? test.role_ar : test.role_en}
                </p>
              </div>
              <div className="text-gold p-1 bg-gold/5 border border-gold/20 rounded-full shrink-0 ml-3 rtl:mr-3 rtl:ml-0">
                <Scale className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
