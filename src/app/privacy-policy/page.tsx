"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ShieldCheck, Lock, EyeOff } from "lucide-react";

export default function PrivacyPolicy() {
  const { lang } = useLanguage();

  return (
    <div className="py-16 max-w-4xl mx-auto px-6 lg:px-8 space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex p-3 bg-gold/5 border border-gold/20 rounded-full text-gold">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-4xl md:text-5xl text-luxury-black dark:text-luxury-cream font-medium">
          {lang === "ar" ? "سياسة الخصوصية وسرية المعلومات" : "Privacy Policy & Confidentiality Statement"}
        </h1>
        <p className="font-sans text-xs text-luxury-black/40 dark:text-luxury-cream/40 uppercase tracking-widest">
          {lang === "ar" ? "تاريخ التحديث: يوليو ٢٠٢٦" : "Last Updated: July 2026"}
        </p>
      </div>

      <div className="glass p-8 md:p-12 rounded-sm border border-gold/15 space-y-8 font-sans text-xs md:text-sm text-luxury-black/80 dark:text-luxury-cream/80 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-serif text-xl text-gold font-medium flex items-center space-x-2 space-x-reverse">
            <Lock className="w-5 h-5" />
            <span>{lang === "ar" ? "١. الالتزام بالسرية المطلقة" : "1. The Covenant of Strict Confidentiality"}</span>
          </h2>
          <p>
            {lang === "ar"
              ? "في آل دين وشركاؤه، نعتبر سرية الموكل والالتزام بحصانة الاتصالات القانونية من الركائز الأساسية لعملنا. يتم التعامل مع جميع الملفات والمستندات والبيانات التي يتم تحميلها عبر بوابتنا المشفرة بأعلى مستويات السرية."
              : "At Al-Deen & Partners, client confidentiality and the preservation of legal privilege are foundational pillars. All files, documents, and credentials uploaded via our encrypted client portal are held in strict legal confidence."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl text-gold font-medium flex items-center space-x-2 space-x-reverse">
            <EyeOff className="w-5 h-5" />
            <span>{lang === "ar" ? "٢. جمع البيانات واستخدامها" : "2. Information Collection and Storage Protocols"}</span>
          </h2>
          <p>
            {lang === "ar"
              ? "نقوم بجمع المعلومات المطلوبة فقط لتقديم تمثيل قانوني رفيع المستوى. ويشمل ذلك الاسم، وبيانات الاتصال، وموجز القضايا، والمستندات المرفقة (مثل اتفاقيات الاستحواذ وعقود العمل والإيجارات). لا يتم بيع أو مشاركة هذه البيانات مع أي جهات خارجية إلا بطلب رسمي معتمد."
              : "We restrict information gathering strictly to details essential for providing high-end representation. This includes names, contacts, case subjects, and uploads (e.g. SPAs, employment agreements, tenancy contracts). We never distribute, sell, or disclose information to third-party entities unless explicitly authorized or mandated by court decree."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl text-gold font-medium flex items-center space-x-2 space-x-reverse">
            <ShieldCheck className="w-5 h-5" />
            <span>{lang === "ar" ? "٣. أمان البيانات ونقل الملفات" : "3. Technical Data Safeguards & Encryption"}</span>
          </h2>
          <p>
            {lang === "ar"
              ? "يتم تشفير الملفات المرفوعة أثناء النقل والراحة. نستخدم تقنية أمان قواعد البيانات RLS من Supabase لضمان عدم وصول أي مستخدم آخر لملفاتك أو تفاصيل استشاراتك."
              : "Our portal implements secure file transmissions and encrypted resting storage. Using Supabase database RLS logic, access privileges are dynamically enforced, ensuring your consultation replies and files are accessible strictly to your account and assigned attorneys."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl text-gold font-medium flex items-center space-x-2 space-x-reverse">
            <ShieldCheck className="w-5 h-5" />
            <span>{lang === "ar" ? "٤. حقوقك والتحكم ببياناتك" : "4. Client Rights & Deletion Protocols"}</span>
          </h2>
          <p>
            {lang === "ar"
              ? "يمكن لجميع الموكلين طلب سحب ملفاتهم أو حذف حساباتهم نهائياً من قاعدة بياناتنا عبر إرسال بريد إلكتروني سري إلى مسؤول الحماية."
              : "Clients retain absolute ownership over their documents. You may request file withdrawal or complete profile deletion from our database at any time by contacting our confidential data administrator."}
          </p>
        </section>
      </div>
    </div>
  );
}
