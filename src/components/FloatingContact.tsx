"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, Mail, Send, MapPin, X } from "lucide-react";

const contactOptions = [
  {
    icon: <MessageSquare className="w-5 h-5" />,
    color: "bg-[#25D366] hover:bg-[#20BC5C]",
    label: "WhatsApp",
    link: "https://wa.me/97145550192",
    id: "floating-whatsapp",
  },
  {
    icon: <Send className="w-5 h-5" />,
    color: "bg-[#0088cc] hover:bg-[#0077b3]",
    label: "Telegram",
    link: "https://t.me/aldeen_partners_bot",
    id: "floating-telegram",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    color: "bg-gold-dark hover:bg-gold",
    label: "اتصل بنا",
    link: "tel:+97145550192",
    id: "floating-phone",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    color: "bg-[#D44638] hover:bg-[#c43b2f]",
    label: "البريد الإلكتروني",
    link: "mailto:confidential@aldeen-partners.com",
    id: "floating-email",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    color: "bg-zinc-700 hover:bg-zinc-600",
    label: "الخريطة",
    link: "https://maps.google.com/?q=Dubai+Financial+Center",
    id: "floating-map",
  },
];

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="fixed bottom-6 ltr:right-6 rtl:left-6 z-40 flex flex-col-reverse items-center gap-3"
      role="complementary"
      aria-label="قائمة التواصل السريع"
    >
      {/* Main Toggle Button — uses MessageSquare icon, NOT "N" */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={[
          "w-14 h-14 rounded-full flex items-center justify-center",
          "shadow-2xl transition-all duration-500",
          "border-2 border-gold/50",
          isOpen
            ? "bg-gold text-luxury-black rotate-180 scale-110"
            : "bg-luxury-black dark:bg-luxury-charcoal text-gold hover:bg-gold hover:text-luxury-black hover:scale-110",
        ].join(" ")}
        aria-label={isOpen ? "إغلاق قائمة التواصل" : "فتح قائمة التواصل"}
        id="floating-contact-btn"
      >
        {isOpen ? (
          <X className="w-6 h-6 transition-transform duration-300" />
        ) : (
          <MessageSquare className="w-6 h-6 transition-transform duration-300" />
        )}
      </button>

      {/* Speed Dial Items */}
      <div
        className={[
          "flex flex-col-reverse items-center gap-3 transition-all duration-400",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none",
        ].join(" ")}
      >
        {contactOptions.map((option, idx) => (
          <a
            key={idx}
            href={option.link}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              "w-12 h-12 rounded-full flex items-center justify-center",
              "text-white shadow-xl hover:scale-110 transition-all duration-300",
              option.color,
            ].join(" ")}
            title={option.label}
            id={option.id}
            style={{ transitionDelay: isOpen ? `${idx * 50}ms` : "0ms" }}
          >
            {option.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
