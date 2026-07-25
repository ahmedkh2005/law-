"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { localDb, MockConsultation, MockAppointment } from "@/lib/supabase";
import {
  Scale, Shield, BarChart2, Users, Calendar, FileText,
  CheckCircle, XCircle, Clock, AlertCircle, TrendingUp, Eye
} from "lucide-react";

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const { lang } = useLanguage();
  const router = useRouter();

  const [consultations, setConsultations] = useState<MockConsultation[]>([]);
  const [appointments, setAppointments] = useState<MockAppointment[]>([]);
  const [activeTab, setActiveTab] = useState<"consultations" | "appointments">("consultations");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
      return;
    }
    if (!loading && user && user.role !== "admin") {
      router.push(user.role === "lawyer" ? "/lawyer-dashboard" : "/client-dashboard");
      return;
    }
    if (user) {
      setConsultations(localDb.getConsultations());
      setAppointments(localDb.getAppointments());
    }
  }, [user, loading, router]);

  const handleApproveAppt = (id: string) => {
    localDb.updateAppointmentStatus(id, "Approved");
    setAppointments(localDb.getAppointments());
  };

  const handleRejectAppt = (id: string) => {
    localDb.updateAppointmentStatus(id, "Rejected");
    setAppointments(localDb.getAppointments());
  };

  const handleCloseConsultation = (id: string) => {
    localDb.updateConsultation(id, { status: "Closed" });
    setConsultations(localDb.getConsultations());
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[60vh]">
        <Scale className="w-10 h-10 text-gold animate-spin" />
      </div>
    );
  }

  const filteredConsultations = filterStatus === "all" ? consultations : consultations.filter(c => c.status === filterStatus);
  const filteredAppointments = filterStatus === "all" ? appointments : appointments.filter(a => a.status === filterStatus);

  const statusIcon = (status: string) => {
    if (status === "New" || status === "Pending") return <AlertCircle className="w-3.5 h-3.5 text-blue-400" />;
    if (status === "Under Review") return <Clock className="w-3.5 h-3.5 text-amber-400" />;
    if (status === "Answered" || status === "Approved") return <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />;
    return <XCircle className="w-3.5 h-3.5 text-gray-400" />;
  };

  const priorityColor = (p: string) => {
    if (p === "Urgent") return "bg-red-400/10 text-red-400 border-red-400/20";
    if (p === "High") return "bg-amber-400/10 text-amber-400 border-amber-400/20";
    if (p === "Medium") return "bg-blue-400/10 text-blue-400 border-blue-400/20";
    return "bg-gray-400/10 text-gray-400 border-gray-400/20";
  };

  return (
    <div className="py-12 max-w-6xl mx-auto px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest">
          <Shield className="w-3.5 h-3.5" />
          <span>{lang === "ar" ? "لوحة الإدارة التنفيذية" : "Executive Command Center"}</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl text-luxury-black dark:text-luxury-cream font-medium">
          {lang === "ar" ? `مرحباً، ${user?.full_name}` : `Welcome, ${user?.full_name}`}
        </h1>
        <p className="font-sans text-xs text-luxury-black/50 dark:text-luxury-cream/50">{user?.email}</p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: <FileText className="w-5 h-5 text-gold" />, label: lang === "ar" ? "إجمالي الاستشارات" : "Total Consultations", value: consultations.length, color: "text-gold" },
          { icon: <AlertCircle className="w-5 h-5 text-blue-400" />, label: lang === "ar" ? "استشارات جديدة" : "New Requests", value: consultations.filter(c => c.status === "New").length, color: "text-blue-400" },
          { icon: <Calendar className="w-5 h-5 text-amber-400" />, label: lang === "ar" ? "مواعيد معلقة" : "Pending Appointments", value: appointments.filter(a => a.status === "Pending").length, color: "text-amber-400" },
          { icon: <TrendingUp className="w-5 h-5 text-emerald-400" />, label: lang === "ar" ? "مواعيد مقبولة" : "Approved Slots", value: appointments.filter(a => a.status === "Approved").length, color: "text-emerald-400" },
        ].map((stat, i) => (
          <div key={i} className="glass p-5 rounded-sm border border-gold/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-gold/5 border border-gold/10 rounded-sm">{stat.icon}</div>
            </div>
            <div>
              <div className={`font-serif text-3xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="font-sans text-[10px] uppercase tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 mt-1">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="border-b border-gold/15 flex gap-6">
        {(["consultations", "appointments"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setFilterStatus("all"); }}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider transition-all duration-300 border-b-2 ${
              activeTab === tab
                ? "border-gold text-gold"
                : "border-transparent text-luxury-black/50 dark:text-luxury-cream/50 hover:text-luxury-black dark:hover:text-luxury-cream"
            }`}
          >
            {tab === "consultations"
              ? lang === "ar" ? `الاستشارات (${consultations.length})` : `Consultations (${consultations.length})`
              : lang === "ar" ? `المواعيد (${appointments.length})` : `Appointments (${appointments.length})`}
          </button>
        ))}
      </div>

      {/* Filter Buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] uppercase tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 font-bold">{lang === "ar" ? "تصفية:" : "Filter:"}</span>
        {(activeTab === "consultations"
          ? ["all", "New", "Under Review", "Answered", "Closed"]
          : ["all", "Pending", "Approved", "Rejected"]
        ).map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-sm border transition-all duration-200 ${
              filterStatus === s
                ? "bg-gold text-luxury-black border-transparent"
                : "bg-transparent border-gold/20 text-luxury-black/60 dark:text-luxury-cream/60 hover:border-gold/50"
            }`}
          >
            {s === "all" ? (lang === "ar" ? "الكل" : "All") : s}
          </button>
        ))}
      </div>

      {/* Consultations Table */}
      {activeTab === "consultations" && (
        <div className="space-y-3">
          {filteredConsultations.length === 0 ? (
            <div className="glass p-10 text-center border border-gold/10 rounded-sm text-sm text-luxury-black/40 dark:text-luxury-cream/40 font-sans">
              {lang === "ar" ? "لا توجد بيانات." : "No data found."}
            </div>
          ) : (
            filteredConsultations.map((c) => (
              <div key={c.id} className="glass p-5 rounded-sm border border-gold/10 hover:border-gold/30 transition-all duration-300">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      {statusIcon(c.status)}
                      <span className="font-serif text-sm font-medium text-luxury-black dark:text-luxury-cream">{c.subject}</span>
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${priorityColor(c.priority)}`}>{c.priority}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-luxury-black/50 dark:text-luxury-cream/50">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" />{c.client_name}</span>
                      <span>{c.client_email}</span>
                      <span className="font-mono text-gold">{c.request_number}</span>
                      <span>{new Date(c.created_at).toLocaleDateString(lang === "ar" ? "ar-AE" : "en-US")}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {c.status !== "Closed" && (
                      <button
                        onClick={() => handleCloseConsultation(c.id)}
                        className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider border border-red-400/30 text-red-400 rounded-sm hover:bg-red-400/10 transition-all duration-200"
                      >
                        {lang === "ar" ? "إغلاق" : "Close"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Appointments Table */}
      {activeTab === "appointments" && (
        <div className="space-y-3">
          {filteredAppointments.length === 0 ? (
            <div className="glass p-10 text-center border border-gold/10 rounded-sm text-sm text-luxury-black/40 dark:text-luxury-cream/40 font-sans">
              {lang === "ar" ? "لا توجد مواعيد." : "No appointments found."}
            </div>
          ) : (
            filteredAppointments.map((a) => (
              <div key={a.id} className="glass p-5 rounded-sm border border-gold/10 hover:border-gold/30 transition-all duration-300">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      {statusIcon(a.status)}
                      <span className="font-serif text-sm font-medium text-luxury-black dark:text-luxury-cream">{a.consultation_type}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-luxury-black/50 dark:text-luxury-cream/50 flex-wrap">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" />{a.client_name}</span>
                      <span>{a.client_email}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-gold" />{a.appointment_date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-gold" />{a.appointment_time}</span>
                      <span>{a.location_type}</span>
                    </div>
                  </div>
                  {a.status === "Pending" && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleApproveAppt(a.id)}
                        className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-400/20 text-[10px] font-bold uppercase tracking-wider rounded-sm hover:bg-emerald-400/20 transition-all duration-200"
                      >
                        {lang === "ar" ? "قبول" : "Approve"}
                      </button>
                      <button
                        onClick={() => handleRejectAppt(a.id)}
                        className="px-3 py-1.5 bg-red-400/10 text-red-400 border border-red-400/20 text-[10px] font-bold uppercase tracking-wider rounded-sm hover:bg-red-400/20 transition-all duration-200"
                      >
                        {lang === "ar" ? "رفض" : "Reject"}
                      </button>
                    </div>
                  )}
                  {a.status !== "Pending" && (
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-sm border ${
                      a.status === "Approved"
                        ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                        : "bg-red-400/10 text-red-400 border-red-400/20"
                    }`}>{a.status}</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
