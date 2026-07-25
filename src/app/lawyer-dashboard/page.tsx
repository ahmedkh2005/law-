"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { localDb, MockConsultation } from "@/lib/supabase";
import { Scale, FileText, Clock, CheckCircle, AlertCircle, XCircle, Send, ChevronDown, ChevronUp, Shield } from "lucide-react";

export default function LawyerDashboard() {
  const { user, loading, logout } = useAuth();
  const { lang, t } = useLanguage();
  const router = useRouter();

  const [consultations, setConsultations] = useState<MockConsultation[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
      return;
    }
    if (user && user.role !== "lawyer" && user.role !== "admin") {
      router.push("/client-dashboard");
      return;
    }
    if (user) {
      setConsultations(localDb.getConsultations());
    }
  }, [user, loading, router]);

  const handleResponseChange = (id: string, text: string) => {
    setResponses(prev => ({ ...prev, [id]: text }));
  };

  const submitResponse = (id: string, currentStatus: string) => {
    setSubmitting(id);
    setTimeout(() => {
      localDb.updateConsultation(id, {
        response_text: responses[id] || "",
        status: "Answered",
      });
      setConsultations(localDb.getConsultations());
      setSubmitting(null);
      setSuccessMsg(lang === "ar" ? "تم إرسال الرد بنجاح." : "Response submitted successfully.");
      setTimeout(() => setSuccessMsg(null), 3000);
    }, 1000);
  };

  const setPriority = (id: string, priority: "Low" | "Medium" | "High" | "Urgent") => {
    localDb.updateConsultation(id, { priority });
    setConsultations(localDb.getConsultations());
  };

  const setStatus = (id: string, status: "New" | "Under Review" | "Answered" | "Closed") => {
    localDb.updateConsultation(id, { status });
    setConsultations(localDb.getConsultations());
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[60vh]">
        <Scale className="w-10 h-10 text-gold animate-spin" />
      </div>
    );
  }

  const priorityColor = (p: string) => {
    if (p === "Urgent") return "text-red-400";
    if (p === "High") return "text-amber-400";
    if (p === "Medium") return "text-blue-400";
    return "text-gray-400";
  };

  const statusIcon = (status: string) => {
    if (status === "New") return <AlertCircle className="w-3.5 h-3.5 text-blue-400" />;
    if (status === "Under Review") return <Clock className="w-3.5 h-3.5 text-amber-400" />;
    if (status === "Answered") return <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />;
    return <XCircle className="w-3.5 h-3.5 text-gray-400" />;
  };

  const filtered = filterStatus === "all" ? consultations : consultations.filter(c => c.status === filterStatus);

  return (
    <div className="py-12 max-w-5xl mx-auto px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest">
          <Shield className="w-3.5 h-3.5" />
          <span>{lang === "ar" ? "منصة المحامي" : "Lawyer Console"}</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl text-luxury-black dark:text-luxury-cream font-medium">
          {lang === "ar" ? `د. ${user?.full_name}` : `Attorney ${user?.full_name}`}
        </h1>
        <p className="font-sans text-xs text-luxury-black/50 dark:text-luxury-cream/50">{user?.email}</p>
      </div>

      {/* Success Flash */}
      {successMsg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-sm text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle className="w-4 h-4" />
          {successMsg}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: lang === "ar" ? "إجمالي الملفات" : "Total Files", value: consultations.length, color: "text-gold" },
          { label: lang === "ar" ? "جديدة" : "New", value: consultations.filter(c => c.status === "New").length, color: "text-blue-400" },
          { label: lang === "ar" ? "قيد المراجعة" : "Under Review", value: consultations.filter(c => c.status === "Under Review").length, color: "text-amber-400" },
          { label: lang === "ar" ? "عاجلة" : "Urgent", value: consultations.filter(c => c.priority === "Urgent").length, color: "text-red-400" },
        ].map((stat, i) => (
          <div key={i} className="glass p-5 rounded-sm border border-gold/10 text-center">
            <div className={`font-serif text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="font-sans text-[10px] uppercase tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] uppercase tracking-wider text-luxury-black/50 dark:text-luxury-cream/50 font-bold">{lang === "ar" ? "تصفية:" : "Filter:"}</span>
        {["all", "New", "Under Review", "Answered", "Closed"].map((s) => (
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

      {/* Consultations */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="glass p-10 text-center text-luxury-black/40 dark:text-luxury-cream/40 text-sm font-sans border border-gold/10 rounded-sm">
            {lang === "ar" ? "لا توجد ملفات." : "No files found."}
          </div>
        ) : (
          filtered.map((c) => (
            <div key={c.id} className="glass rounded-sm border border-gold/10 hover:border-gold/30 transition-all duration-300 overflow-hidden">
              {/* Row Header */}
              <div
                className="p-5 cursor-pointer flex items-start justify-between gap-4 flex-wrap"
                onClick={() => setExpanded(expanded === c.id ? null : c.id)}
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {statusIcon(c.status)}
                    <span className="font-serif text-base font-medium text-luxury-black dark:text-luxury-cream">{c.subject}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${priorityColor(c.priority)}`}>● {c.priority}</span>
                  </div>
                  <div className="text-xs text-luxury-black/50 dark:text-luxury-cream/50 flex gap-3">
                    <span>{c.client_name}</span>
                    <span dir="ltr">{c.client_phone}</span>
                    <span className="font-mono text-gold text-[10px]">{c.request_number}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-luxury-black/40 dark:text-luxury-cream/40">
                    {new Date(c.created_at).toLocaleDateString(lang === "ar" ? "ar-AE" : "en-US")}
                  </span>
                  {expanded === c.id ? <ChevronUp className="w-4 h-4 text-gold" /> : <ChevronDown className="w-4 h-4 text-gold" />}
                </div>
              </div>

              {/* Expanded Panel */}
              {expanded === c.id && (
                <div className="px-5 pb-6 space-y-5 border-t border-gold/10">
                  <p className="font-sans text-xs text-luxury-black/70 dark:text-luxury-cream/70 leading-relaxed pt-4">{c.description}</p>

                  {/* Controls */}
                  <div className="flex flex-wrap gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-luxury-black/40 dark:text-luxury-cream/40">{lang === "ar" ? "الحالة" : "Status"}</label>
                      <select
                        value={c.status}
                        onChange={(e) => setStatus(c.id, e.target.value as any)}
                        className="px-3 py-1.5 bg-transparent border border-gold/20 text-xs text-luxury-black dark:text-luxury-cream rounded-sm focus:border-gold focus:outline-none"
                      >
                        {["New", "Under Review", "Answered", "Closed"].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider font-bold text-luxury-black/40 dark:text-luxury-cream/40">{lang === "ar" ? "الأولوية" : "Priority"}</label>
                      <select
                        value={c.priority}
                        onChange={(e) => setPriority(c.id, e.target.value as any)}
                        className="px-3 py-1.5 bg-transparent border border-gold/20 text-xs text-luxury-black dark:text-luxury-cream rounded-sm focus:border-gold focus:outline-none"
                      >
                        {["Low", "Medium", "High", "Urgent"].map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Response */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-luxury-black/40 dark:text-luxury-cream/40">
                      {lang === "ar" ? "إعداد الرد القانوني" : "Draft Legal Response"}
                    </label>
                    <textarea
                      rows={4}
                      value={responses[c.id] ?? (c.response_text || "")}
                      onChange={(e) => handleResponseChange(c.id, e.target.value)}
                      placeholder={lang === "ar" ? "اكتب ردك القانوني الرسمي هنا..." : "Draft your official legal response here..."}
                      className="w-full px-4 py-3 bg-transparent border border-gold/20 focus:border-gold focus:outline-none rounded-sm text-luxury-black dark:text-luxury-cream text-xs leading-relaxed"
                    />
                    <button
                      onClick={() => submitResponse(c.id, c.status)}
                      disabled={submitting === c.id || !responses[c.id]}
                      className="flex items-center gap-1.5 px-5 py-2.5 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300 disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {submitting === c.id ? (lang === "ar" ? "جاري الإرسال..." : "Sending...") : (lang === "ar" ? "إرسال الرد" : "Send Response")}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
