"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, Globe } from "lucide-react";

export default function Contact() {
  const { lang, t } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/ahmedkhaldi557@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          "الاسم Full Name": formData.name,
          "البريد الإلكتروني Email": formData.email,
          "رقم الهاتف Phone": formData.phone,
          "الرسالة Message": formData.message,
          _subject: "رسالة جديدة من صفحة اتصل بنا - مكتب فاطمة الخالدي",
          _template: "table"
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="py-16 max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl text-luxury-black dark:text-luxury-cream font-medium">
          {t("contact.title")}
        </h1>
        <p className="font-sans text-sm text-luxury-black/60 dark:text-luxury-cream/60">
          {t("contact.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Info and Details */}
        <div className="space-y-8 font-sans">
          <div className="glass p-8 rounded-sm border border-gold/15 space-y-6 shadow-lg">
            <h3 className="font-serif text-2xl text-gold font-medium mb-4">
              {lang === "ar" ? "قنوات الاتصال المباشرة" : "Confidential Channels"}
            </h3>

            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="p-2.5 bg-gold/5 border border-gold/20 rounded-full text-gold shrink-0 mt-1">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">{t("contact.location")}</div>
                <div className="text-xs text-luxury-black/70 dark:text-luxury-cream/70 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? "غزة، حي الرمال"
                    : "Gaza, Al-Rimal Neighborhood"}
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="p-2.5 bg-gold/5 border border-gold/20 rounded-full text-gold shrink-0 mt-1">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">{lang === "ar" ? "الهاتف المباشر" : "Direct Lines"}</div>
                <div className="text-xs text-luxury-black/70 dark:text-luxury-cream/70 mt-1" dir="ltr">
                  +972567684858 <br />
                  +972567684858 (WhatsApp)
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="p-2.5 bg-gold/5 border border-gold/20 rounded-full text-gold shrink-0 mt-1">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">{lang === "ar" ? "البريد الإلكتروني السري" : "Confidential Emails"}</div>
                <div className="text-xs text-luxury-black/70 dark:text-luxury-cream/70 mt-1">
                  ahmedkhaldi557@gmail.com
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="p-2.5 bg-gold/5 border border-gold/20 rounded-full text-gold shrink-0 mt-1">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">{t("contact.hours")}</div>
                <div className="text-xs text-luxury-black/70 dark:text-luxury-cream/70 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? "الاثنين - الجمعة: 9:00 صباحاً - 6:00 مساءً"
                    : "Monday - Friday: 9:00 AM - 6:00 PM"} <br />
                  {lang === "ar" ? "الدعم العاجل متاح للعملاء على مدار الساعة" : "Urgent client support available 24/7."}
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="w-full h-64 rounded-sm border border-gold/15 overflow-hidden relative bg-luxury-charcoal/20">
            {/* Elegant luxury placeholder overlaying map */}
            <div className="absolute inset-0 bg-cover bg-center opacity-60 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600')]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 to-luxury-black/40 flex flex-col justify-end p-6 text-luxury-cream">
              <h4 className="font-serif text-lg font-medium text-gold mb-1">📍 {lang === "ar" ? "موقع المكتب الرئيسي" : "Main Office Location"}</h4>
              <p className="text-[11px] text-luxury-cream/80 max-w-sm mb-3">
                {lang === "ar" ? "غزة، حي الرمال" : "Gaza, Al-Rimal Neighborhood"}
              </p>
              <a
                href="https://maps.google.com/?q=Gaza+Al-Rimal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 space-x-reverse text-xs text-gold font-bold hover:underline"
              >
                <span>{lang === "ar" ? "عرض الخريطة التفاعلية" : "Open in Google Maps"}</span>
                <Globe className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass p-8 md:p-10 rounded-sm border border-gold/15 shadow-xl">
          <h3 className="font-serif text-2xl text-gold font-medium mb-6">
            {lang === "ar" ? "أرسل رسالة سرية" : "Send Confidential Message"}
          </h3>

          {submitted ? (
            <div className="text-center py-12 space-y-4 animate-fade-in">
              <div className="inline-flex p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-500">
                <Send className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-2xl text-luxury-black dark:text-luxury-cream font-medium">
                {lang === "ar" ? "تم إرسال رسالتك بنجاح" : "Confidential Dispatch Complete"}
              </h4>
              <p className="font-sans text-xs text-luxury-black/60 dark:text-luxury-cream/60 max-w-sm mx-auto leading-relaxed">
                {lang === "ar"
                  ? "شكراً لتواصلك. تم توجيه رسالتك إلى مكتب كبار الشركاء، وسنقوم بالرد عليك في غضون ساعتين عمل."
                  : "Thank you. Your inquiry has been forwarded to the partner intake desk. A coordinator will respond within two business hours."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 font-sans text-sm">
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                  {lang === "ar" ? "الاسم الكامل" : "Full Name"}
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-transparent border border-gold/25 focus:border-gold focus:outline-none rounded-sm text-luxury-black dark:text-luxury-cream text-xs"
                  id="contact-name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                    {lang === "ar" ? "البريد الإلكتروني" : "Email Address"}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-gold/25 focus:border-gold focus:outline-none rounded-sm text-luxury-black dark:text-luxury-cream text-xs"
                    id="contact-email"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                    {lang === "ar" ? "رقم الهاتف" : "Phone Number"}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-gold/25 focus:border-gold focus:outline-none rounded-sm text-luxury-black dark:text-luxury-cream text-xs"
                    id="contact-phone"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                  {lang === "ar" ? "نص الرسالة والاستفسار" : "Message details"}
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-transparent border border-gold/25 focus:border-gold focus:outline-none rounded-sm text-luxury-black dark:text-luxury-cream text-xs leading-relaxed"
                  id="contact-message"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300 disabled:opacity-50"
                id="contact-submit"
              >
                {loading ? t("btn.loading") : t("btn.submit")}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
