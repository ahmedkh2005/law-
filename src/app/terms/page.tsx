"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, FileText, CheckCircle } from "lucide-react";

export default function TermsAndConditions() {
  const { lang } = useLanguage();

  return (
    <div className="py-16 max-w-4xl mx-auto px-6 lg:px-8 space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex p-3 bg-gold/5 border border-gold/20 rounded-full text-gold">
          <Scale className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-4xl md:text-5xl text-luxury-black dark:text-luxury-cream font-medium">
          {lang === "ar" ? "الشروط والأحكام العامة" : "Terms & Conditions of Service"}
        </h1>
        <p className="font-sans text-xs text-luxury-black/40 dark:text-luxury-cream/40 uppercase tracking-widest">
          {lang === "ar" ? "تاريخ التحديث: يوليو ٢٠٢٦" : "Last Updated: July 2026"}
        </p>
      </div>

      <div className="glass p-8 md:p-12 rounded-sm border border-gold/15 space-y-8 font-sans text-xs md:text-sm text-luxury-black/80 dark:text-luxury-cream/80 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-serif text-xl text-gold font-medium flex items-center space-x-2 space-x-reverse">
            <FileText className="w-5 h-5" />
            <span>{lang === "ar" ? "١. طبيعة الخدمات الاستشارية" : "1. Scope of Legal Consultation"}</span>
          </h2>
          <p>
            {lang === "ar"
              ? "إن الاستشارات والردود المقدمة عبر هذه البوابة الرقمية هي آراء قانونية صادرة عن مكتبنا بناءً على المستندات والملفات المرفوعة من قبل الموكل. لا تنشئ هذه الاستشارات تمثيلاً قضائياً رسمياً أمام المحاكم إلا بعد توقيع عقد توكيل رسمي ودفع الرسوم المتفق عليها."
              : "Responses and legal opinions compiled within this digital portal are based strictly on documents and summaries supplied by the client. Submitting a consultation does not constitute a formal court representation until a bilateral engagement agreement is signed and appropriate retainers are settled."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl text-gold font-medium flex items-center space-x-2 space-x-reverse">
            <CheckCircle className="w-5 h-5" />
            <span>{lang === "ar" ? "٢. سياسة حجز وإلغاء المواعيد" : "2. Appointment & Slot Cancellation Policies"}</span>
          </h2>
          <p>
            {lang === "ar"
              ? "يتعين على الموكلين اختيار أوقات وتواريخ دقيقة للمقابلات. يحتفظ مكتبنا بالحق في تعديل أو إعادة جدولة المواعيد (بالموافقة المتبادلة) وفقاً لجداول التزامات المستشارين وجلسات المحاكم. يرجى الإلغاء أو التعديل قبل ٢٤ ساعة على الأقل."
              : "Clients must select accurate dates and time slots. The firm reserves the right to modify or reschedule slots (by mutual communication) based on partner availability and urgent court appearances. Cancellations or slot updates should be submitted 24 hours in advance."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl text-gold font-medium flex items-center space-x-2 space-x-reverse">
            <Scale className="w-5 h-5" />
            <span>{lang === "ar" ? "٣. شروط رفع المستندات وحجمها" : "3. Document Upload Indemnification"}</span>
          </h2>
          <p>
            {lang === "ar"
              ? "يقر الموكل بأن جميع المستندات والملفات المرفوعة صحيحة وغير مزورة، ويتحمل المسؤولية الكاملة عن محتوى الملفات وحجمها (الذي يجب ألا يتجاوز ٢٠ ميجابايت لكل طلب استشارة)."
              : "Clients guarantee that all uploaded agreements, letters, and certificates are authentic and legally obtained. The client assumes sole liability for file contents, metadata accuracy, and sizing compliance (retaining a maximum boundary of 20MB per request)."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl text-gold font-medium flex items-center space-x-2 space-x-reverse">
            <FileText className="w-5 h-5" />
            <span>{lang === "ar" ? "٤. القوانين السارية ومكان النزاع" : "4. Governing Law & Jurisdiction"}</span>
          </h2>
          <p>
            {lang === "ar"
              ? "تخضع هذه الشروط والأحكام وتفسر وفقاً لقوانين دولة الإمارات العربية المتحدة. وتخضع أي نزاعات تنشأ عن استخدام البوابة للتحكيم أو المحاكم المختصة في دبي."
              : "These terms shall be governed by, and construed in accordance with, the laws of the United Arab Emirates. Any conflict arising from portal usage or digital counsel shall be settled in the courts of Dubai."}
          </p>
        </section>
      </div>
    </div>
  );
}
