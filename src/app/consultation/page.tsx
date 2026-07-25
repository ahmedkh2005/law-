"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { useLanguage } from "@/context/LanguageContext";
import { localDb } from "@/lib/supabase";
import { sendSystemNotification } from "@/lib/notifications";
import { UploadCloud, FileText, X, CheckCircle, AlertCircle, Sparkles } from "lucide-react";

// Zod Validation Schema
const consultationSchema = zod.object({
  fullName: zod.string().min(3, "Name must be at least 3 characters"),
  email: zod.string().email("Invalid email address"),
  phone: zod.string().min(7, "Invalid phone number"),
  subject: zod.string().min(5, "Subject must be at least 5 characters"),
  description: zod.string().min(15, "Description must be at least 15 characters"),
});

type ConsultationInputs = zod.infer<typeof consultationSchema>;

export default function ConsultationPortal() {
  const { lang, t } = useLanguage();
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [successReqNum, setSuccessReqNum] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ConsultationInputs>({
    resolver: zodResolver(consultationSchema),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = (files: File[]) => {
    setFileError(null);
    const validFiles: File[] = [];
    const maxSizeBytes = 20 * 1024 * 1024; // 20 MB

    for (const file of files) {
      if (file.size > maxSizeBytes) {
        setFileError(
          lang === "ar"
            ? `الملف "${file.name}" يتجاوز الحد الأقصى للحجم (٢٠ ميجابايت).`
            : `File "${file.name}" exceeds the 20MB limit.`
        );
        return;
      }
      validFiles.push(file);
    }
    setAttachedFiles([...attachedFiles, ...validFiles]);
  };

  const removeFile = (idx: number) => {
    setAttachedFiles(attachedFiles.filter((_, i) => i !== idx));
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      processFiles(Array.from(e.dataTransfer.files));
    }
  };

  const onSubmit = async (data: ConsultationInputs) => {
    setLoading(true);
    setFileError(null);

    // Save metadata
    setTimeout(async () => {
      const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const randNum = Math.floor(1000 + Math.random() * 9000);
      const reqNum = `LAW-${todayStr}-${randNum}`;

      // Simulating file name storage
      const fileNames = attachedFiles.map((f) => f.name);

      localDb.saveConsultation({
        request_number: reqNum,
        client_name: data.fullName,
        client_email: data.email,
        client_phone: data.phone,
        subject: data.subject,
        description: data.description,
        file_urls: fileNames,
        status: "New",
        priority: "Medium",
      });

      // Send telegram alert instantly
      await sendSystemNotification({
        clientName: data.fullName,
        phone: data.phone,
        subject: data.subject,
        date: new Date().toLocaleDateString(),
        type: "consultation",
      });

      setSuccessReqNum(reqNum);
      setAttachedFiles([]);
      setLoading(false);
      reset();
    }, 1500);
  };

  return (
    <div className="py-16 max-w-4xl mx-auto px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl text-luxury-black dark:text-luxury-cream font-medium">
          {t("consult.title")}
        </h1>
        <p className="font-sans text-sm text-luxury-black/60 dark:text-luxury-cream/60">
          {t("consult.subtitle")}
        </p>
      </div>

      <div className="glass p-8 md:p-12 rounded-sm border border-gold/15 shadow-2xl relative">
        {successReqNum ? (
          <div className="text-center py-12 space-y-6 animate-fade-in font-sans">
            <div className="inline-flex p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-500">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-3xl text-luxury-black dark:text-luxury-cream font-medium">
              {t("consult.success")}
            </h3>
            <div className="bg-gold/5 border border-gold/25 p-4 rounded-sm max-w-sm mx-auto">
              <span className="text-xs text-luxury-black/50 dark:text-luxury-cream/50 uppercase tracking-widest font-semibold block">
                {lang === "ar" ? "رقم الطلب الفريد للتتبع" : "Your Unique Request Number"}
              </span>
              <span className="font-mono text-xl text-gold font-bold block mt-1 tracking-wider">{successReqNum}</span>
            </div>
            <p className="text-xs md:text-sm text-luxury-black/70 dark:text-luxury-cream/70 max-w-md mx-auto leading-relaxed">
              {t("consult.success.desc").replace("{reqNum}", successReqNum)}
            </p>
            <div className="flex justify-center space-x-4 space-x-reverse pt-4">
              <Link
                href="/auth"
                className="px-6 py-3 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300 flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === "ar" ? "تتبع الطلب الآن" : "Track Case Files"}</span>
              </Link>
              <button
                onClick={() => setSuccessReqNum(null)}
                className="px-6 py-3 bg-transparent border border-gold/40 text-gold font-semibold text-xs tracking-wider uppercase rounded-sm hover:border-gold hover:bg-gold/10 transition-all duration-300"
              >
                {lang === "ar" ? "تقديم طلب آخر" : "Submit Another Case"}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 font-sans text-sm">
            {/* Inputs Block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                  {t("book.form.name")}
                </label>
                <input
                  type="text"
                  {...register("fullName")}
                  className={`w-full px-4 py-3 bg-transparent border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.fullName ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="consult-name"
                />
                {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                  {t("book.form.email")}
                </label>
                <input
                  type="email"
                  {...register("email")}
                  className={`w-full px-4 py-3 bg-transparent border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.email ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="consult-email"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                  {t("book.form.phone")}
                </label>
                <input
                  type="tel"
                  {...register("phone")}
                  placeholder="+971 50 123 4567"
                  className={`w-full px-4 py-3 bg-transparent border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.phone ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="consult-phone"
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
              </div>

              {/* Case Subject */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                  {t("consult.form.subject")}
                </label>
                <input
                  type="text"
                  {...register("subject")}
                  placeholder="e.g. Share Purchase Agreement IP Dispute"
                  className={`w-full px-4 py-3 bg-transparent border rounded-sm text-luxury-black dark:text-luxury-cream text-xs ${
                    errors.subject ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                  }`}
                  id="consult-subject"
                />
                {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject.message}</p>}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                {t("consult.form.desc")}
              </label>
              <textarea
                rows={5}
                {...register("description")}
                placeholder={lang === "ar" ? "يرجى تقديم ملخص تفصيلي وخلفية القضية والأطراف المعنية..." : "Provide comprehensive case history, dates, other parties involved, and required legal resolutions..."}
                className={`w-full px-4 py-3 bg-transparent border rounded-sm text-luxury-black dark:text-luxury-cream text-xs leading-relaxed ${
                  errors.description ? "border-red-500" : "border-gold/25 focus:border-gold focus:outline-none"
                }`}
                id="consult-desc"
              />
              {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>}
            </div>

            {/* Drag and Drop Zone */}
            <div className="space-y-3">
              <label className="text-xs uppercase font-bold tracking-wider text-luxury-black/50 dark:text-luxury-cream/50">
                {t("consult.form.files")}
              </label>
              <div
                onDragOver={onDragOver}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-gold/30 hover:border-gold/60 bg-gold/5 hover:bg-gold/10 transition-all duration-300 py-10 px-6 rounded-sm text-center cursor-pointer flex flex-col items-center space-y-3"
              >
                <input
                  type="file"
                  multiple
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip"
                />
                <UploadCloud className="w-10 h-10 text-gold" />
                <div className="font-semibold text-xs text-luxury-black dark:text-luxury-cream">
                  {t("consult.form.drag")}
                </div>
                <div className="text-[10px] text-luxury-black/40 dark:text-luxury-cream/40">
                  {lang === "ar" ? "الملفات المدعومة: PDF, Word, PNG, JPG, ZIP (الحد الأقصى ٢٠ ميجابايت)" : "Supported formats: PDF, Word, Images, ZIP (Max size: 20MB)"}
                </div>
              </div>

              {fileError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-sm text-red-500 text-xs flex items-center space-x-2 space-x-reverse">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{fileError}</span>
                </div>
              )}

              {/* Display list of attached files */}
              {attachedFiles.length > 0 && (
                <div className="space-y-2 pt-2">
                  <div className="text-[10px] uppercase font-bold text-luxury-black/40 dark:text-luxury-cream/40 tracking-wider">
                    {lang === "ar" ? "الملفات المرفقة حالياً" : "Attached Documents"}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {attachedFiles.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 border border-gold/15 bg-luxury-cream dark:bg-luxury-black/40 rounded-sm text-xs font-medium"
                      >
                        <div className="flex items-center space-x-2 space-x-reverse truncate pr-4">
                          <FileText className="w-4 h-4 text-gold shrink-0" />
                          <span className="truncate">{file.name}</span>
                          <span className="text-[9px] text-luxury-black/40 dark:text-luxury-cream/40">
                            ({(file.size / 1024 / 1024).toFixed(2)} MB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(idx)}
                          className="text-red-500 dark:text-red-400 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300 disabled:opacity-50"
              id="consult-submit"
            >
              {loading ? t("btn.loading") : t("btn.submit")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
