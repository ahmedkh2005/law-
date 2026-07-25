"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Search, ChevronDown, ChevronUp, Scale, HelpCircle } from "lucide-react";

interface FaqItem {
  q_en: string;
  q_ar: string;
  a_en: string;
  a_ar: string;
  category: "general" | "services" | "booking" | "confidentiality";
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q_en: "What are your response times for submitted consultation requests?",
    q_ar: "ما هي مدة الاستجابة المتوقعة لطلبات الاستشارات المقدمة؟",
    a_en: "Once submitted, requests are assigned a unique tracking code. Our legal partners review files within 24 business hours, updating your status to 'Under Review' and compiling opinions instantly.",
    a_ar: "بمجرد التقديم، يتم تخصيص رمز تتبع فريد لطلبك. يقوم شركاؤنا القانونيون بمراجعة الملفات خلال ٢٤ ساعة عمل، وتحديث حالة الطلب إلى 'قيد المراجعة' وصياغة الرأي القانوني فوراً.",
    category: "general"
  },
  {
    q_en: "How do you guarantee client data privacy and file security?",
    q_ar: "كيف تضمنون خصوصية بيانات العميل وأمان الملفات المرفوعة؟",
    a_en: "All uploads (PDF, Word, ZIP, Images) are stored in secure buckets. Under lawyer-client privilege laws and database Row Level Security (RLS), files are restricted solely to the owner and the assigned senior counsel.",
    a_ar: "يتم تخزين جميع الملفات المرفوعة (PDF, Word, ZIP, الصور) في مستودعات مشفرة. وبموجب قوانين الحصانة والسرية بين المحامي وموكله وأمان قواعد البيانات RLS، يقتصر الوصول على صاحب الملف والمستشار المسؤول فقط.",
    category: "confidentiality"
  },
  {
    q_en: "Can I book a consultation online via video conference instead of coming to the office?",
    q_ar: "هل يمكنني حجز استشارة عبر الفيديو (أونلاين) بدلاً من الحضور للمكتب؟",
    a_en: "Yes, our booking page allows clients to choose between an Online (video conference) session or an In-person (Office) session. You will receive access instructions in the Client Portal.",
    a_ar: "نعم، تتيح صفحة الحجز لعملائنا اختيار نوع المقابلة: استشارة عبر الفيديو (أونلاين) أو حضور شخصي في أحد مكاتبنا. ستتلقى تفاصيل الانضمام والوصول في بوابة العميل.",
    category: "booking"
  },
  {
    q_en: "What is the maximum file size for document uploads?",
    q_ar: "ما هو الحد الأقصى لحجم الملفات المسموح بتحميلها؟",
    a_en: "We support attachments up to 20 MB per consultation. You can attach PDFs, Microsoft Word documents, images, or compressed ZIP folders.",
    a_ar: "ندعم المرفقات بحجم يصل إلى ٢٠ ميجابايت لكل طلب استشارة. يمكنك إرفاق مستندات PDF أو Word أو الصور أو الملفات المضغوطة ZIP.",
    category: "services"
  },
  {
    q_en: "Do you represent individual clients or only corporations?",
    q_ar: "هل تمثلون الأفراد أم الشركات والمؤسسات فقط؟",
    a_en: "Al-Deen & Partners represents multinational corporate entities, local businesses, and private individuals with complex civil, estate, and criminal defense requirements.",
    a_ar: "يمثل مكتب آل دين وشركاؤه الشركات متعددة الجنسيات، والشركات المحلية، بالإضافة إلى الأفراد الذين لديهم قضايا مدنية أو تركات أو متطلبات دفاع جنائي معقدة.",
    category: "general"
  }
];

export default function FAQ() {
  const { t, lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const categories = [
    { value: "all", label_en: "All Questions", label_ar: "جميع الأسئلة" },
    { value: "general", label_en: "General Info", label_ar: "معلومات عامة" },
    { value: "services", label_en: "Services & Files", label_ar: "الاستشارات والملفات" },
    { value: "booking", label_en: "Bookings", label_ar: "المواعيد" },
    { value: "confidentiality", label_en: "Confidentiality", label_ar: "السرية والأمان" }
  ];

  const filteredItems = FAQ_ITEMS.filter((item) => {
    const qText = (lang === "ar" ? item.q_ar : item.q_en).toLowerCase();
    const aText = (lang === "ar" ? item.a_ar : item.a_en).toLowerCase();
    const matchesSearch = qText.includes(searchQuery.toLowerCase()) || aText.includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="py-16 max-w-5xl mx-auto px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl text-luxury-black dark:text-luxury-cream font-medium">
          {t("nav.faq")}
        </h1>
        <p className="font-sans text-xs md:text-sm text-luxury-black/60 dark:text-luxury-cream/60">
          {lang === "ar"
            ? "تصفح الأسئلة الأكثر شيوعاً أو استخدم محرك البحث للعثور على إجابات فورية لمتطلباتك."
            : "Browse frequently asked questions or use search queries to find instant resolutions to your inquiries."}
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-xl mx-auto">
        <input
          type="text"
          placeholder={t("blog.search")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-6 py-4 bg-luxury-cream dark:bg-luxury-charcoal border border-gold/20 focus:border-gold focus:outline-none rounded-sm pr-12 pl-6 font-sans text-sm tracking-wide shadow-lg text-luxury-black dark:text-luxury-cream"
          id="faq-search-input"
        />
        <Search className="w-5 h-5 text-gold absolute right-4 top-1/2 -translate-y-1/2 rtl:left-4 rtl:right-auto" />
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => {
              setActiveCategory(cat.value);
              setExpandedIndex(null);
            }}
            className={`px-4 py-2 border rounded-sm font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
              activeCategory === cat.value
                ? "bg-gold text-luxury-black border-transparent"
                : "bg-transparent border-gold/20 text-luxury-black/70 dark:text-luxury-cream/70 hover:border-gold/50"
            }`}
            id={`faq-tab-${cat.value}`}
          >
            {lang === "ar" ? cat.label_ar : cat.label_en}
          </button>
        ))}
      </div>

      {/* Accordion Questions */}
      <div className="space-y-4 max-w-3xl mx-auto">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={idx}
                className="glass rounded-sm border border-gold/15 transition-all duration-300 overflow-hidden shadow-sm"
              >
                {/* Header */}
                <button
                  onClick={() => toggleExpand(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left rtl:text-right font-serif text-lg text-luxury-black dark:text-luxury-cream font-medium focus:outline-none"
                  id={`faq-btn-${idx}`}
                >
                  <span className="pr-4">{lang === "ar" ? item.q_ar : item.q_en}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gold shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gold shrink-0" />
                  )}
                </button>

                {/* Content */}
                {isExpanded && (
                  <div className="px-6 pb-6 pt-1 border-t border-gold/10 font-sans text-xs md:text-sm text-luxury-black/70 dark:text-luxury-cream/70 leading-relaxed animate-fade-in">
                    {lang === "ar" ? item.a_ar : item.a_en}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 text-luxury-black/40 dark:text-luxury-cream/40 font-sans text-sm">
            {lang === "ar" ? "لا توجد أسئلة تطابق بحثك." : "No queries match your search term."}
          </div>
        )}
      </div>

      {/* Trust Signal Footer */}
      <div className="text-center py-8 max-w-md mx-auto">
        <div className="inline-flex p-3 bg-gold/5 border border-gold/20 rounded-full mb-3 text-gold">
          <Scale className="w-6 h-6" />
        </div>
        <h4 className="font-serif text-lg font-medium text-luxury-black dark:text-luxury-cream">
          {lang === "ar" ? "هل لديك سؤال مختلف؟" : "Still Need Assistance?"}
        </h4>
        <p className="font-sans text-xs text-luxury-black/50 dark:text-luxury-cream/50 mt-1 mb-4 leading-relaxed">
          {lang === "ar"
            ? "إذا لم تجد الإجابة التي تبحث عنها، يمكنك تقديم ملف قضيتك للحصول على مراجعة سرية فورية."
            : "Submit a case file or dial our confidential hotline directly to speak with an attorney."}
        </p>
      </div>
    </div>
  );
}
