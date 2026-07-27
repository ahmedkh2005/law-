"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { useLanguage } from "@/context/LanguageContext";
import { localDb } from "@/lib/supabase";
import { sendSystemNotification } from "@/lib/notifications";
import { Calendar, Clock, MapPin, Briefcase, User, Mail, Phone, CheckCircle, AlertTriangle, Search, ChevronDown, ChevronUp, Scale, HelpCircle } from "lucide-react";

// 1. Zod Validation Schema
const bookingSchema = zod.object({
  fullName: zod.string().min(3, "Name must be at least 3 characters"),
  email: zod.string().email("Invalid email address"),
  phone: zod.string().min(7, "Invalid phone number"),
  date: zod.string().min(1, "Please choose a date"),
  timeSlot: zod.string().min(1, "Please choose a time slot"),
  practiceArea: zod.string().min(1, "Please select a practice area"),
  locationType: zod.enum(["Online", "Office"]),
});

type BookingFormInputs = zod.infer<typeof bookingSchema>;

export default function BookAppointment() {
  const { lang, t } = useLanguage();
  const [successCode, setSuccessCode] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const timeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

  const practiceAreas = [
    "Civil Law",
    "Criminal Law",
    "Commercial Law",
    "Corporate Law",
    "Contracts",
    "Labor Law",
    "Family Law",
    "Inheritance",
    "Real Estate",
    "Arbitration"
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormInputs>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormInputs) => {
    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("https://formsubmit.co/ajax/ahmedkhaldi557@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          "الاسم Full Name": data.fullName,
          "البريد الإلكتروني Email": data.email,
          "رقم الهاتف Phone": data.phone,
          "الخدمة المطلوبة Service": data.practiceArea,
          "التاريخ Date": data.date,
          "الوقت Time": data.timeSlot,
          "نوع الاستشارة Consultation Type": data.locationType,
          _subject: "طلب استشارة قانونية جديد - مكتب فاطمة الخالدي",
          _template: "table"
        })
      });

      if (response.ok) {
        const code = "APT-" + Math.floor(1000 + Math.random() * 9000);
        setSuccessCode(code);
        reset();
      } else {
        setErrorMessage(lang === "ar" ? "حدث خطأ أثناء الإرسال. الرجاء التأكد من تفعيل بريدك الإلكتروني (FormSubmit)." : "Error sending request. Please ensure email activation.");
      }
    } catch (error) {
      setErrorMessage(lang === "ar" ? "تعذر الاتصال بالخادم. تأكد من اتصالك بالإنترنت." : "Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 max-w-4xl mx-auto px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl text-luxury-black dark:text-luxury-cream font-medium">
          {t("book.title")}
        </h1>
        <p className="font-sans text-sm text-luxury-black/60 dark:text-luxury-cream/60">
          {t("book.subtitle")}
        </p>
      </div>

      <div className="glass p-8 md:p-12 rounded-sm border border-gold/15 shadow-2xl relative">
        {successCode ? (
          <div className="text-center py-12 space-y-6 animate-fade-in font-sans">
            <div className="inline-flex p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-500">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-3xl text-luxury-black dark:text-luxury-cream font-medium">
              {t("book.success")}
            </h3>
            <p className="text-sm text-luxury-black/70 dark:text-luxury-cream/70 max-w-md mx-auto leading-relaxed">
              {t("book.success.desc").replace("{code}", successCode)}
            </p>
            <button
              onClick={() => setSuccessCode(null)}
              className="px-6 py-3 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300"
            >
              {lang === "ar" ? "حجز موعد آخر" : "Book Another Slot"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 font-sans text-sm">
            {errorMessage && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-sm text-red-500 flex items-center space-x-2 space-x-reverse text-xs">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Inputs Block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-gold" />
                  <span>{t("book.form.name")}</span>
                </label>
                <input
                  type="text"
                  {...register("fullName")}
                  className={`w-full px-4 py-3 bg-transparent border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.fullName ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="book-name"
                />
                {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-gold" />
                  <span>{t("book.form.email")}</span>
                </label>
                <input
                  type="email"
                  {...register("email")}
                  className={`w-full px-4 py-3 bg-transparent border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.email ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="book-email"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>{t("book.form.phone")}</span>
                </label>
                <input
                  type="tel"
                  {...register("phone")}
                  placeholder="+971 50 123 4567"
                  className={`w-full px-4 py-3 bg-transparent border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.phone ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="book-phone"
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
              </div>

              {/* Practice Area */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-gold" />
                  <span>{t("book.form.service")}</span>
                </label>
                <select
                  {...register("practiceArea")}
                  className={`w-full px-4 py-3 bg-luxury-cream dark:bg-luxury-black border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.practiceArea ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="book-service"
                >
                  <option value="">{lang === "ar" ? "-- اختر مجالاً قانونياً --" : "-- Select Area --"}</option>
                  {practiceAreas.map((area, idx) => (
                    <option key={idx} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
                {errors.practiceArea && <p className="text-xs text-red-500 mt-1">{errors.practiceArea.message}</p>}
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  <span>{t("book.form.date")}</span>
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  {...register("date")}
                  className={`w-full px-4 py-3 bg-transparent border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.date ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="book-date"
                />
                {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date.message}</p>}
              </div>

              {/* Time Slots */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold" />
                  <span>{t("book.form.time")}</span>
                </label>
                <select
                  {...register("timeSlot")}
                  className={`w-full px-4 py-3 bg-luxury-cream dark:bg-luxury-black border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.timeSlot ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="book-time"
                >
                  <option value="">{lang === "ar" ? "-- اختر موعداً --" : "-- Select Slot --"}</option>
                  {timeSlots.map((slot, idx) => (
                    <option key={idx} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.timeSlot && <p className="text-xs text-red-500 mt-1">{errors.timeSlot.message}</p>}
              </div>
            </div>

            {/* Location Type / Online vs Office */}
            <div className="space-y-3">
              <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                <span>{t("book.form.type")}</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex items-center space-x-3 space-x-reverse p-4 bg-gold/5 border border-gold/20 hover:border-gold/50 rounded-sm cursor-pointer transition-colors duration-300">
                  <input
                    type="radio"
                    value="Online"
                    {...register("locationType")}
                    className="accent-gold w-4 h-4"
                  />
                  <div>
                    <div className="font-semibold text-xs text-luxury-black dark:text-luxury-cream">{t("book.form.type.online")}</div>
                    <div className="text-[10px] text-luxury-black/50 dark:text-luxury-cream/50 mt-0.5">
                      {lang === "ar" ? "مكالمة فيديو آمنة ومشفرة بالكامل" : "Fully secure end-to-end encrypted call"}
                    </div>
                  </div>
                </label>

                <label className="flex items-center space-x-3 space-x-reverse p-4 bg-gold/5 border border-gold/20 hover:border-gold/50 rounded-sm cursor-pointer transition-colors duration-300">
                  <input
                    type="radio"
                    value="Office"
                    {...register("locationType")}
                    className="accent-gold w-4 h-4"
                  />
                  <div>
                    <div className="font-semibold text-xs text-luxury-black dark:text-luxury-cream">{t("book.form.type.office")}</div>
                    <div className="text-[10px] text-luxury-black/50 dark:text-luxury-cream/50 mt-0.5">
                      {lang === "ar" ? "اجتماع مغلق في مقر مكاتبنا الرئيسي" : "Conducted in our executive meeting suites"}
                    </div>
                  </div>
                </label>
              </div>
              {errors.locationType && <p className="text-xs text-red-500 mt-1">{errors.locationType.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300 disabled:opacity-50"
              id="book-submit"
            >
              {loading ? t("btn.loading") : t("nav.book")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
