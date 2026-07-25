"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { localDb, MockConsultation, MockAppointment } from "@/lib/supabase";
import Link from "next/link";
import { FileText, Calendar, Clock, CheckCircle, AlertCircle, XCircle, Download, ArrowRight, Scale, Shield } from "lucide-react";

export default function ClientDashboard() {
  const { user, loading, logout } = useAuth();
  const { lang, t } = useLanguage();
  const router = useRouter();

  const [consultations, setConsultations] = React.useState<MockConsultation[]>([]);
  const [appointments, setAppointments] = React.useState<MockAppointment[]>([]);
  const [activeTab, setActiveTab] = React.useState<"consultations" | "appointments">("consultations");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
      return;
    }
    if (user) {
      const allConsultations = localDb.getConsultations();
      const allAppointments = localDb.getAppointments();
      // Filter by user email
      setConsultations(allConsultations.filter(c => c.client_email === user.email));
      setAppointments(allAppointments.filter(a => a.client_email === user.email));
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <Scale className="w-12 h-12 text-gold mx-auto animate-spin" />
          <p className="font-sans text-sm text-luxury-black/60 dark:text-luxury-cream/60">
            {lang === "ar" ? "جاري التحقق من هويتك..." : "Verifying credentials..."}
          </p>
        </div>
      </div>
    );
  }

  const statusIcon = (status: string) => {
    if (status === "New") return <AlertCircle className="w-4 h-4 text-blue-400" />;
    if (status === "Under Review") return <Clock className="w-4 h-4 text-amber-400" />;
    if (status === "Answered") return <CheckCircle className="w-4 h-4 text-emerald-400" />;
    if (status === "Closed") return <XCircle className="w-4 h-4 text-gray-400" />;
    return null;
  };

  const apptStatusColor = (status: string) => {
    if (status === "Approved") return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
    if (status === "Rejected") return "text-red-400 bg-red-400/10 border-red-400/20";
    return "text-amber-400 bg-amber-400/10 border-amber-400/20";
  };

  return (
    <div className="py-12 max-w-5xl mx-auto px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest">
            <Shield className="w-3.5 h-3.5" />
            <span>{lang === "ar" ? "بوابة العميل المحمية" : "Secure Client Portal"}</span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-luxury-black dark:text-luxury-cream font-medium">
            {lang === "ar" ? `مرحباً، ${user?.full_name}` : `Welcome, ${user?.full_name}`}
          </h1>
          <p className="font-sans text-xs text-luxury-black/50 dark:text-luxury-cream/50">
            {user?.email}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/consultation"
            className="px-4 py-2 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300 flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            {lang === "ar" ? "طلب استشارة" : "New Consultation"}
          </Link>
          <Link
            href="/book"
            className="px-4 py-2 border border-gold/30 text-gold font-semibold text-xs tracking-wider uppercase rounded-sm hover:border-gold hover:bg-gold/10 transition-all duration-300 flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            {lang === "ar" ? "حجز موعد" : "Book Appointment"}
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: lang === "ar" ? "استشاراتي" : "My Consultations", value: consultations.length, color: "text-gold" },
          { label: lang === "ar" ? "قيد المراجعة" : "Under Review", value: consultations.filter(c => c.status === "Under Review").length, color: "text-amber-400" },
          { label: lang === "ar" ? "تمت الإجابة" : "Answered", value: consultations.filter(c => c.status === "Answered").length, color: "text-emerald-400" },
          { label: lang === "ar" ? "مواعيدي" : "My Appointments", value: appointments.length, color: "text-blue-400" },
        ].map((stat, i) => (
          <div key={i} className="glass p-5 rounded-sm border border-gold/10 text-center">
            <div className={`font-serif text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="font-sans text-[10px] uppercase tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="border-b border-gold/15 flex gap-6">
        {(["consultations", "appointments"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider transition-all duration-300 border-b-2 ${
              activeTab === tab
                ? "border-gold text-gold"
                : "border-transparent text-luxury-black/50 dark:text-luxury-cream/50 hover:text-luxury-black dark:hover:text-luxury-cream"
            }`}
          >
            {tab === "consultations"
              ? lang === "ar" ? "استشاراتي القانونية" : "My Consultations"
              : lang === "ar" ? "مواعيدي القادمة" : "My Appointments"}
          </button>
        ))}
      </div>

      {/* Consultations Tab */}
      {activeTab === "consultations" && (
        <div className="space-y-4">
          {consultations.length === 0 ? (
            <div className="glass p-12 rounded-sm border border-gold/10 text-center space-y-4">
              <FileText className="w-12 h-12 text-gold/40 mx-auto" />
              <p className="font-sans text-sm text-luxury-black/50 dark:text-luxury-cream/50">
                {lang === "ar" ? "لا توجد استشارات مقدمة بعد." : "No consultations submitted yet."}
              </p>
              <Link
                href="/consultation"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300"
              >
                {lang === "ar" ? "تقديم أول استشارة" : "Submit Your First Case"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            consultations.map((c) => (
              <div key={c.id} className="glass p-6 rounded-sm border border-gold/10 hover:border-gold/30 transition-all duration-300 space-y-4">
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {statusIcon(c.status)}
                      <span className="font-serif text-base font-medium text-luxury-black dark:text-luxury-cream">{c.subject}</span>
                    </div>
                    <div className="font-mono text-[11px] text-gold tracking-wider">{c.request_number}</div>
                  </div>
                  <div className="text-[10px] text-luxury-black/40 dark:text-luxury-cream/40 uppercase tracking-wider">
                    {new Date(c.created_at).toLocaleDateString(lang === "ar" ? "ar-AE" : "en-US")}
                  </div>
                </div>
                <p className="font-sans text-xs text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed line-clamp-2">{c.description}</p>
                {c.response_text && (
                  <div className="bg-gold/5 border border-gold/20 rounded-sm p-4 space-y-2">
                    <div className="text-[10px] uppercase tracking-wider font-bold text-gold">
                      {lang === "ar" ? "رد الفريق القانوني:" : "Legal Team Response:"}
                    </div>
                    <p className="font-sans text-xs text-luxury-black/75 dark:text-luxury-cream/75 leading-relaxed">{c.response_text}</p>
                  </div>
                )}
                {c.file_urls.length > 0 && (
                  <div className="flex items-center gap-2 text-[11px] text-luxury-black/50 dark:text-luxury-cream/50">
                    <Download className="w-3.5 h-3.5 text-gold" />
                    <span>{c.file_urls.length} {lang === "ar" ? "ملف مرفق" : "attached file(s)"}</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Appointments Tab */}
      {activeTab === "appointments" && (
        <div className="space-y-4">
          {appointments.length === 0 ? (
            <div className="glass p-12 rounded-sm border border-gold/10 text-center space-y-4">
              <Calendar className="w-12 h-12 text-gold/40 mx-auto" />
              <p className="font-sans text-sm text-luxury-black/50 dark:text-luxury-cream/50">
                {lang === "ar" ? "لا توجد مواعيد مجدولة بعد." : "No appointments scheduled yet."}
              </p>
              <Link
                href="/book"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300"
              >
                {lang === "ar" ? "حجز أول موعد" : "Book Your First Appointment"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            appointments.map((a) => (
              <div key={a.id} className="glass p-6 rounded-sm border border-gold/10 hover:border-gold/30 transition-all duration-300">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="space-y-1.5">
                    <div className="font-serif text-base font-medium text-luxury-black dark:text-luxury-cream">{a.consultation_type}</div>
                    <div className="flex items-center gap-3 text-xs text-luxury-black/60 dark:text-luxury-cream/60">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-gold" />{a.appointment_date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-gold" />{a.appointment_time}</span>
                      <span className="capitalize">{a.location_type}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${apptStatusColor(a.status)}`}>
                    {a.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
