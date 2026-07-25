"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { localDb, MockArticle } from "@/lib/supabase";
import { BookOpen, Calendar, Clock, Tag, Search } from "lucide-react";

export default function Blog() {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState("");
  const articles = localDb.getArticles().filter((a) => a.published);

  const filtered = articles.filter((a) => {
    const title = lang === "ar" ? a.title_ar : a.title_en;
    const cat = lang === "ar" ? a.category_ar : a.category_en;
    const q = search.toLowerCase();
    return title.toLowerCase().includes(q) || cat.toLowerCase().includes(q);
  });

  return (
    <div className="py-16 max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="font-serif text-4xl md:text-6xl text-luxury-black dark:text-luxury-cream font-medium">
          {t("blog.title")}
        </h1>
        <p className="font-sans text-sm md:text-base text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed">
          {t("blog.subtitle")}
        </p>
      </div>

      {/* Search */}
      <div className="max-w-lg mx-auto relative">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("blog.search")}
          className="w-full px-5 py-3 pr-12 bg-transparent border border-gold/25 focus:border-gold focus:outline-none rounded-sm text-luxury-black dark:text-luxury-cream text-xs font-sans"
          id="blog-search"
        />
        <Search className="w-4 h-4 text-gold absolute right-4 top-1/2 -translate-y-1/2" />
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <BookOpen className="w-16 h-16 text-gold/30 mx-auto" />
          <p className="font-sans text-sm text-luxury-black/40 dark:text-luxury-cream/40">
            {t("blog.noArticles")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((article) => (
            <div
              key={article.id}
              className="glass rounded-sm border border-gold/15 hover:border-gold/50 transition-all duration-500 hover:-translate-y-1.5 shadow-lg overflow-hidden flex flex-col"
            >
              {/* Card Top */}
              <div className="p-6 flex-1 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-gold/10 border border-gold/20 text-gold text-[10px] font-semibold uppercase tracking-wider rounded-sm flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {lang === "ar" ? article.category_ar : article.category_en}
                  </span>
                </div>
                <h2 className="font-serif text-xl text-luxury-black dark:text-luxury-cream font-medium leading-snug hover:text-gold transition-colors duration-300">
                  {lang === "ar" ? article.title_ar : article.title_en}
                </h2>
                <p className="font-sans text-xs text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed line-clamp-3">
                  {lang === "ar" ? article.content_ar : article.content_en}
                </p>
              </div>

              {/* Card Footer */}
              <div className="px-6 pb-5 flex items-center justify-between border-t border-gold/10 pt-4">
                <div className="flex items-center gap-1.5 text-[10px] text-luxury-black/40 dark:text-luxury-cream/40">
                  <Calendar className="w-3 h-3 text-gold" />
                  <span>{new Date(article.created_at).toLocaleDateString(lang === "ar" ? "ar-AE" : "en-US")}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-luxury-black/40 dark:text-luxury-cream/40">
                  <Clock className="w-3 h-3 text-gold" />
                  <span>{lang === "ar" ? "٥ دقيقة قراءة" : "5 min read"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
