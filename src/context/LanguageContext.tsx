"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "ar" | "en";

interface LanguageContextType {
  lang: Language;
  dir: "rtl";
  t: (key: string) => string;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Practice Areas",
    "nav.lawyers": "Our Partners",
    "nav.blog": "Legal Blog",
    "nav.faq": "FAQ",
    "nav.testimonials": "Testimonials",
    "nav.contact": "Contact",
    "nav.book": "Book Appointment",
    "nav.consultation": "Request Consultation",
    "nav.clientPortal": "Client Portal",
    "nav.lawyerPortal": "Lawyers Portal",
    "nav.adminPortal": "Admin Dashboard",
    "nav.privacy": "Privacy Policy",
    "nav.terms": "Terms & Conditions",

    // General Buttons & Common
    "btn.submit": "Submit",
    "btn.loading": "Processing...",
    "btn.cancel": "Cancel",
    "btn.back": "Back",
    "btn.viewDetails": "View Details",
    "btn.bookNow": "Book Appointment",
    "btn.getStarted": "Get Started",
    "btn.requestConsultation": "Request Consultation",
    "btn.exploreServices": "Explore Practice Areas",
    "btn.readMore": "Read Article",
    "btn.readFull": "Read Full Article",
    "btn.logout": "Sign Out",
    "btn.login": "Sign In",
    "btn.register": "Create Account",
    "btn.darkMode": "Dark Mode",
    "btn.lightMode": "Light Mode",
    "btn.search": "Search",
    "btn.filter": "Filter",
    "btn.clearFilter": "Clear Filter",
    "btn.export": "Export",
    "btn.approve": "Approve",
    "btn.reject": "Reject",
    "btn.archive": "Archive",
    "btn.download": "Download",
    "btn.close": "Close",
    "btn.save": "Save",
    "btn.delete": "Delete",
    "btn.edit": "Edit",
    "btn.reply": "Reply",
    "btn.viewAll": "View All",
    "btn.backToList": "Back to List",
    "btn.sendResponse": "Send Response",
    "btn.attachFiles": "Attach Files",
    "btn.exportExcel": "Export Excel",
    "btn.exportPdf": "Export PDF",

    // Hero Section
    "hero.title": "Legal Representation",
    "hero.subtitle": "",
    "hero.description": "A dedicated legal counsel and consultant providing sophisticated representation, defending your interests, and drafting high-impact solutions.",
    "hero.experience": "Years of Excellence",
    "hero.success": "Success Rate",
    "hero.cases": "Cases Managed",
    "hero.offices": "Global Offices",
    "hero.cta.book": "Schedule Consultation",
    "hero.cta.consult": "Submit Case File",

    // Services Page & Categories
    "services.title": "Our Practice Areas",
    "services.subtitle": "Comprehensive expertise tailored for complex situations",
    "services.all": "All Services",
    "services.civil": "Civil Law",
    "services.civil.desc": "Resolving contract disputes, property damage, personal liability, and ownership claims with professional precision.",
    "services.criminal": "Criminal Law",
    "services.criminal.desc": "Sophisticated defense strategies for complex white-collar crimes, investigations, and high-profile trials.",
    "services.commercial": "Commercial Law",
    "services.commercial.desc": "Structuring alliances, licensing agreements, complex business transactions, and multi-party disputes.",
    "services.corporate": "Corporate Law",
    "services.corporate.desc": "M&A, governance compliance, startup structuring, venture capital, and board-level legal guidance.",
    "services.contracts": "Contracts & Drafts",
    "services.contracts.desc": "Aesthetic drafting, precise review, risk analysis, and bulletproof enforcement structures.",
    "services.labor": "Labor & Employment",
    "services.labor.desc": "Protecting corporate interests and employment relations, non-competes, and international labor standards.",
    "services.family": "Family Law",
    "services.family.desc": "Navigating divorce, child custody, asset distribution, and private wealth separation with absolute discretion.",
    "services.inheritance": "Inheritance & Estates",
    "services.inheritance.desc": "Asset protection, complex wills, estate litigation, tax optimization, and wealth transfers.",
    "services.realestate": "Real Estate Law",
    "services.realestate.desc": "Acquisitions, high-value developments, zoning compliance, commercial leasing, and land disputes.",
    "services.arbitration": "Arbitration & Mediation",
    "services.arbitration.desc": "Alternative dispute resolution (ADR) locally and internationally to avoid lengthy litigation.",
    "services.process": "Legal Process",
    "services.faq": "Frequently Asked Questions",
    "services.requestConsult": "Request a Consultation for This Service",

    // Booking Page
    "book.title": "Schedule a Consultation",
    "book.subtitle": "Reserve a private session with our elite partners",
    "book.form.name": "Full Name",
    "book.form.email": "Email Address",
    "book.form.phone": "Phone Number",
    "book.form.date": "Preferred Date",
    "book.form.time": "Preferred Time Slot",
    "book.form.service": "Practice Area",
    "book.form.type": "Consultation Type",
    "book.form.type.online": "Video Conference (Online)",
    "book.form.type.office": "In-Person (Office)",
    "book.form.notes": "Additional Notes",
    "book.success": "Appointment requested successfully!",
    "book.success.desc": "Your booking code is {code}. An admin will review and approve your slot shortly.",
    "book.error.duplicate": "This time slot is already fully booked. Please select another date or time.",
    "book.error.generic": "An error occurred. Please try again.",

    // Consultation Upload Page
    "consult.title": "Submit a Case File",
    "consult.subtitle": "Upload documents securely for priority legal review",
    "consult.form.name": "Full Name",
    "consult.form.email": "Email Address",
    "consult.form.phone": "Phone Number",
    "consult.form.subject": "Case Subject",
    "consult.form.desc": "Case Details & Background Summary",
    "consult.form.files": "Attach Case Files (PDF, Word, Images, ZIP — Max 20MB each)",
    "consult.form.drag": "Drag & drop files here, or click to browse",
    "consult.form.dragActive": "Release to attach files",
    "consult.success": "Consultation submitted successfully!",
    "consult.success.desc": "Your request number is {reqNum}. You can track the status in the Client Portal.",
    "consult.fileError.size": "File \"{name}\" exceeds 20MB limit and was not attached.",
    "consult.fileError.type": "File type not allowed: {name}",
    "consult.status.new": "New",
    "consult.status.review": "Under Review",
    "consult.status.answered": "Answered",
    "consult.status.closed": "Closed",

    // Appointment Status
    "appt.status.pending": "Pending",
    "appt.status.approved": "Approved",
    "appt.status.rejected": "Rejected",

    // Priority
    "priority.low": "Low",
    "priority.medium": "Medium",
    "priority.high": "High",
    "priority.urgent": "Urgent",

    // Client Dashboard
    "client.title": "Client Portal",
    "client.subtitle": "Track your active consultations and appointments",
    "client.consultations": "My Consultations",
    "client.appointments": "My Appointments",
    "client.reqNum": "Request No.",
    "client.status": "Status",
    "client.date": "Submitted",
    "client.responses": "Responses",
    "client.download": "Download Attachments",
    "client.noConsultations": "No consultations submitted yet.",
    "client.noAppointments": "No appointments booked yet.",
    "client.subject": "Subject",
    "client.type": "Type",
    "client.location": "Location",
    "client.appointmentDate": "Appointment Date",
    "client.responseFrom": "Response from our legal team:",
    "client.trackingInfo": "You can track your request status below. We will update you via email.",

    // Lawyer Dashboard
    "lawyer.title": "Lawyer Console",
    "lawyer.subtitle": "Review assigned files and submit legally binding opinions",
    "lawyer.priority": "Set Priority",
    "lawyer.writeResponse": "Draft Legal Response",
    "lawyer.attach": "Attach Legal Files",
    "lawyer.archive": "Archive Case",
    "lawyer.allConsultations": "All Consultations",
    "lawyer.searchPlaceholder": "Search by name, subject, or request number...",
    "lawyer.filterByStatus": "Filter by Status",
    "lawyer.filterByPriority": "Filter by Priority",
    "lawyer.calendar": "Appointments Calendar",
    "lawyer.noResults": "No consultations match your filters.",
    "lawyer.responseText": "Legal Response",
    "lawyer.responsePlaceholder": "Draft your official legal response here...",
    "lawyer.updateSuccess": "Consultation updated successfully.",
    "lawyer.updateError": "Failed to update consultation.",

    // Admin Dashboard
    "admin.title": "Executive Command",
    "admin.subtitle": "Real-time metrics, appointment management, and performance insights",
    "admin.stat.today": "Today's Requests",
    "admin.stat.monthly": "Monthly Volume",
    "admin.stat.appointments": "Pending Approvals",
    "admin.stat.unread": "Unread Alerts",
    "admin.stat.total": "Total Consultations",
    "admin.stat.visitors": "Visitors",
    "admin.exportExcel": "Export Excel",
    "admin.exportPdf": "Export PDF",
    "admin.approve": "Approve",
    "admin.reject": "Reject",
    "admin.filter": "Filter Status",
    "admin.allConsultations": "All Consultations",
    "admin.allAppointments": "Appointments",
    "admin.recentActivity": "Recent Activity",
    "admin.charts": "Analytics Overview",
    "admin.darkMode": "Dark Mode",
    "admin.searchPlaceholder": "Search clients, requests...",
    "admin.notifications": "Notifications",
    "admin.markAllRead": "Mark All as Read",
    "admin.noNotifications": "No new notifications.",

    // Blog
    "blog.title": "The Golden Gavel",
    "blog.subtitle": "Expert legal insights, legislative analyses, and global updates",
    "blog.search": "Search articles...",
    "blog.nocat": "All Categories",
    "blog.readTime": "{n} min read",
    "blog.publishedOn": "Published",
    "blog.category": "Category",
    "blog.share": "Share Article",
    "blog.related": "Related Articles",
    "blog.noArticles": "No articles found.",
    "blog.backToBlog": "Back to Blog",
    "blog.byAuthor": "By {author}",

    // Lawyers Page
    "lawyers.title": "Our Legal Partners",
    "lawyers.subtitle": "Distinguished advocates with decades of combined expertise",
    "lawyers.expertise": "Areas of Expertise",
    "lawyers.experience": "Experience",
    "lawyers.cases": "Cases",
    "lawyers.bookWith": "Book with {name}",
    "lawyers.viewProfile": "View Profile",

    // Testimonials
    "testimonials.title": "Client Testimonials",
    "testimonials.subtitle": "Words from those we have had the privilege to represent",
    "testimonials.role": "Role",
    "testimonials.stars": "Star Rating",

    // FAQ
    "faq.title": "Frequently Asked Questions",
    "faq.subtitle": "Answers to the most common legal questions we receive",
    "faq.search": "Search questions...",
    "faq.noResults": "No questions match your search.",
    "faq.categories.all": "All Topics",
    "faq.categories.general": "General",
    "faq.categories.services": "Our Services",
    "faq.categories.process": "Legal Process",
    "faq.categories.fees": "Fees & Billing",

    // Contact
    "contact.title": "Connect With Our Offices",
    "contact.subtitle": "Absolute confidentiality. Immediate response.",
    "contact.location": "Office Address",
    "contact.hours": "Working Hours",
    "contact.socials": "Direct Channels",
    "contact.form.name": "Your Name",
    "contact.form.email": "Email Address",
    "contact.form.phone": "Phone Number",
    "contact.form.message": "Your Message",
    "contact.form.submit": "Send Message",
    "contact.form.success": "Your message has been sent. We will respond within 24 hours.",
    "contact.whatsapp": "WhatsApp",
    "contact.telegram": "Telegram",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.map": "Location Map",

    // About
    "about.title": "A Legacy of Legal Mastery",
    "about.subtitle": "We do not merely advocate; we shape the legal landscape that protects your legacy.",
    "about.vision": "Our Strategic Vision",
    "about.timeline": "Our Journey",
    "about.values": "Our Core Values",
    "about.team": "Leadership Team",

    // Footer & SEO
    "footer.rights": "All rights reserved.",
    "footer.desc": "Sophisticated advocacy with a global perspective.",
    "footer.newsletter": "Stay Informed",
    "footer.newsletter.placeholder": "Your email address",
    "footer.newsletter.btn": "Subscribe",
    "footer.links": "Quick Links",
    "footer.legal": "Legal",

    // Auth
    "auth.title": "Access Your Portal",
    "auth.subtitle": "Sign in to your client, lawyer, or admin account",
    "auth.email": "Email Address",
    "auth.password": "Password",
    "auth.fullName": "Full Name",
    "auth.role": "Account Type",
    "auth.role.client": "Client",
    "auth.role.lawyer": "Lawyer",
    "auth.role.admin": "Administrator",
    "auth.signIn": "Sign In",
    "auth.signUp": "Create Account",
    "auth.noAccount": "Don't have an account?",
    "auth.haveAccount": "Already have an account?",
    "auth.demo": "Demo Credentials",

    // 404
    "notfound.title": "Page Not Found",
    "notfound.subtitle": "The page you are looking for has been moved or does not exist.",
    "notfound.cta": "Return to Home",

    // Privacy & Terms
    "privacy.title": "Privacy Policy",
    "privacy.subtitle": "How we collect, use, and protect your information",
    "terms.title": "Terms & Conditions",
    "terms.subtitle": "The terms governing your use of our services",
  },
  ar: {
    // Nav
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.services": "مجالات الممارسة",
    "nav.lawyers": "شركاؤنا",
    "nav.blog": "المدونة القانونية",
    "nav.faq": "الأسئلة الشائعة",
    "nav.testimonials": "شهادات العملاء",
    "nav.contact": "اتصل بنا",
    "nav.book": "حجز موعد",
    "nav.consultation": "طلب استشارة",
    "nav.clientPortal": "بوابة العملاء",
    "nav.lawyerPortal": "بوابة المحامين",
    "nav.adminPortal": "لوحة المدير",
    "nav.privacy": "سياسة الخصوصية",
    "nav.terms": "الشروط والأحكام",

    // General Buttons & Common
    "btn.submit": "إرسال",
    "btn.loading": "جاري المعالجة...",
    "btn.cancel": "إلغاء",
    "btn.back": "رجوع",
    "btn.viewDetails": "عرض التفاصيل",
    "btn.bookNow": "احجز موعداً الآن",
    "btn.getStarted": "ابدأ الآن",
    "btn.requestConsultation": "طلب استشارة قانونية",
    "btn.exploreServices": "تصفح مجالاتنا القانونية",
    "btn.readMore": "اقرأ المقال",
    "btn.readFull": "قراءة المقال كاملاً",
    "btn.logout": "تسجيل الخروج",
    "btn.login": "تسجيل الدخول",
    "btn.register": "إنشاء حساب",
    "btn.darkMode": "الوضع الداكن",
    "btn.lightMode": "الوضع الفاتح",
    "btn.search": "بحث",
    "btn.filter": "تصفية",
    "btn.clearFilter": "إلغاء التصفية",
    "btn.export": "تصدير",
    "btn.approve": "موافقة",
    "btn.reject": "رفض",
    "btn.archive": "أرشفة",
    "btn.download": "تحميل",
    "btn.close": "إغلاق",
    "btn.save": "حفظ",
    "btn.delete": "حذف",
    "btn.edit": "تعديل",
    "btn.reply": "رد",
    "btn.viewAll": "عرض الكل",
    "btn.backToList": "العودة للقائمة",
    "btn.sendResponse": "إرسال الرد",
    "btn.attachFiles": "إرفاق ملفات",
    "btn.exportExcel": "تصدير Excel",
    "btn.exportPdf": "تصدير PDF",

    // Hero Section
    "hero.title": "تمثيل قانوني",
    "hero.subtitle": "",
    "hero.description": "محامية واستشارية قانونية مكرسة لتقديم استشارات قانونية رفيعة المستوى، والدفاع عن مصالحك، وصياغة حلول عالية الأثر.",
    "hero.experience": "سنوات من التميز",
    "hero.success": "نسبة النجاح",
    "hero.cases": "القضايا المنجزة",
    "hero.offices": "مكاتب عالمية",
    "hero.cta.book": "حجز استشارة",
    "hero.cta.consult": "تقديم ملف قضية",

    // Services Page & Categories
    "services.title": "مجالات الممارسة القانونية",
    "services.subtitle": "خبرة شاملة مصممة خصيصاً للظروف المعقدة",
    "services.all": "جميع الخدمات",
    "services.civil": "القانون المدني",
    "services.civil.desc": "حل النزاعات التعاقدية، الأضرار العقارية، المسؤولية الشخصية، والمطالبات الملكية بدقة مهنية.",
    "services.criminal": "القانون الجنائي",
    "services.criminal.desc": "استراتيجيات دفاع متطورة لجرائم الأموال العامة المعقدة، والتحقيقات، والمحاكمات رفيعة المستوى.",
    "services.commercial": "القانون التجاري",
    "services.commercial.desc": "هيكلة التحالفات، اتفاقيات الترخيص، المعاملات التجارية المعقدة، وحل النزاعات متعددة الأطراف.",
    "services.corporate": "قانون الشركات",
    "services.corporate.desc": "عمليات الاستحواذ والاندماج، الامتثال للحوكمة، هيكلة الشركات الناشئة، ورأس المال الجريء.",
    "services.contracts": "العقود والاتفاقيات",
    "services.contracts.desc": "صياغة فنية متميزة، مراجعة دقيقة، تحليل المخاطر، وهياكل إنفاذ قوية غير قابلة للاختراق.",
    "services.labor": "قانون العمل",
    "services.labor.desc": "حماية مصالح الشركات وعلاقات التنفيذيين، شروط عدم المنافسة، ومعايير العمل الدولية.",
    "services.family": "قانون الأسرة",
    "services.family.desc": "توجيه قضايا الطلاق، حضانة الأطفال، تقسيم الأصول، وفصل الثروات الخاصة بسرية مطلقة.",
    "services.inheritance": "المواريث والتركات",
    "services.inheritance.desc": "حماية الأصول، الوصايا المعقدة، نزاعات التركات، تحسين الضرائب، ونقل الثروات العائلية.",
    "services.realestate": "القانون العقاري",
    "services.realestate.desc": "الاستحواذ، التطوير العقاري ذو القيمة العالية، امتثال التخطيط، التأجير التجاري، ونزاعات الأراضي.",
    "services.arbitration": "التحكيم والوساطة",
    "services.arbitration.desc": "البدائل الودية لتسوية النزاعات محلياً ودولياً لتفادي التقاضي الطويل والمكلف.",
    "services.process": "الإجراءات القانونية",
    "services.faq": "الأسئلة الشائعة",
    "services.requestConsult": "طلب استشارة لهذه الخدمة",

    // Booking Page
    "book.title": "حجز استشارة خاصة",
    "book.subtitle": "احجز جلستك المغلقة مع شركائنا النخبة",
    "book.form.name": "الاسم الكامل",
    "book.form.email": "البريد الإلكتروني",
    "book.form.phone": "رقم الهاتف",
    "book.form.date": "التاريخ المفضل",
    "book.form.time": "الوقت المفضل",
    "book.form.service": "التخصص القانوني",
    "book.form.type": "نوع المقابلة",
    "book.form.type.online": "عبر الفيديو (أونلاين)",
    "book.form.type.office": "حضور شخصي (في المكتب)",
    "book.form.notes": "ملاحظات إضافية",
    "book.success": "تم تقديم طلب الموعد بنجاح!",
    "book.success.desc": "رمز الحجز الخاص بك هو {code}. سيقوم مدير النظام بمراجعة طلبك والموافقة عليه قريباً.",
    "book.error.duplicate": "هذه الفترة الزمنية محجوزة بالكامل. يرجى اختيار تاريخ أو وقت آخر.",
    "book.error.generic": "حدث خطأ. يرجى المحاولة مرة أخرى.",

    // Consultation Upload Page
    "consult.title": "تقديم ملف استشارة",
    "consult.subtitle": "قم بتحميل مستنداتك بشكل آمن لمراجعة قانونية ذات أولوية",
    "consult.form.name": "الاسم الكامل",
    "consult.form.email": "البريد الإلكتروني",
    "consult.form.phone": "رقم الهاتف",
    "consult.form.subject": "موضوع القضية",
    "consult.form.desc": "تفاصيل القضية وملخص الخلفية",
    "consult.form.files": "أرفق ملفات القضية (PDF, Word, Images, ZIP — بحد أقصى 20 ميجابايت)",
    "consult.form.drag": "اسحب الملفات وأفلتها هنا، أو انقر للتصفح",
    "consult.form.dragActive": "أفلت الملفات هنا",
    "consult.success": "تم تقديم طلب الاستشارة بنجاح!",
    "consult.success.desc": "رقم الطلب الخاص بك هو {reqNum}. يمكنك متابعة حالة الطلب عبر بوابة العملاء.",
    "consult.fileError.size": "الملف \"{name}\" يتجاوز الحد الأقصى 20 ميجابايت.",
    "consult.fileError.type": "نوع الملف غير مسموح به: {name}",
    "consult.status.new": "جديد",
    "consult.status.review": "قيد المراجعة",
    "consult.status.answered": "تمت الإجابة",
    "consult.status.closed": "مغلق",

    // Appointment Status
    "appt.status.pending": "معلق",
    "appt.status.approved": "مقبول",
    "appt.status.rejected": "مرفوض",

    // Priority
    "priority.low": "منخفض",
    "priority.medium": "متوسط",
    "priority.high": "عالٍ",
    "priority.urgent": "عاجل",

    // Client Dashboard
    "client.title": "بوابة العميل",
    "client.subtitle": "تتبع استشاراتك النشطة ومواعيدك",
    "client.consultations": "استشاراتي القانونية",
    "client.appointments": "مواعيدي القادمة",
    "client.reqNum": "رقم الطلب",
    "client.status": "الحالة",
    "client.date": "تاريخ التقديم",
    "client.responses": "الردود القانونية",
    "client.download": "تحميل المرفقات",
    "client.noConsultations": "لم يتم تقديم أي استشارات بعد.",
    "client.noAppointments": "لم يتم حجز أي مواعيد بعد.",
    "client.subject": "الموضوع",
    "client.type": "النوع",
    "client.location": "المكان",
    "client.appointmentDate": "تاريخ الموعد",
    "client.responseFrom": "رد من فريقنا القانوني:",
    "client.trackingInfo": "يمكنك متابعة حالة طلبك أدناه. سنقوم بتحديثك عبر البريد الإلكتروني.",

    // Lawyer Dashboard
    "lawyer.title": "منصة المحامي",
    "lawyer.subtitle": "مراجعة الملفات المسندة وإرسال الآراء القانونية الملزمة",
    "lawyer.priority": "تحديد الأولوية",
    "lawyer.writeResponse": "إعداد رد قانوني",
    "lawyer.attach": "إرفاق مستندات الرد",
    "lawyer.archive": "أرشفة القضية",
    "lawyer.allConsultations": "جميع الاستشارات",
    "lawyer.searchPlaceholder": "بحث بالاسم أو الموضوع أو رقم الطلب...",
    "lawyer.filterByStatus": "تصفية بالحالة",
    "lawyer.filterByPriority": "تصفية بالأولوية",
    "lawyer.calendar": "تقويم المواعيد",
    "lawyer.noResults": "لا توجد استشارات تطابق معاييرك.",
    "lawyer.responseText": "الرد القانوني",
    "lawyer.responsePlaceholder": "اكتب ردك القانوني الرسمي هنا...",
    "lawyer.updateSuccess": "تم تحديث الاستشارة بنجاح.",
    "lawyer.updateError": "فشل تحديث الاستشارة.",

    // Admin Dashboard
    "admin.title": "الإدارة العليا",
    "admin.subtitle": "المقاييس الفورية، إدارة الحجوزات، وتحليلات الأداء",
    "admin.stat.today": "طلبات اليوم",
    "admin.stat.monthly": "حجم المعاملات الشهري",
    "admin.stat.appointments": "المواعيد المعلقة",
    "admin.stat.unread": "الإشعارات غير المقروءة",
    "admin.stat.total": "إجمالي الاستشارات",
    "admin.stat.visitors": "الزوار",
    "admin.exportExcel": "تصدير Excel",
    "admin.exportPdf": "تصدير PDF",
    "admin.approve": "موافقة",
    "admin.reject": "رفض",
    "admin.filter": "تصفية الحالة",
    "admin.allConsultations": "جميع الاستشارات",
    "admin.allAppointments": "المواعيد",
    "admin.recentActivity": "النشاط الأخير",
    "admin.charts": "نظرة عامة على التحليلات",
    "admin.darkMode": "الوضع الداكن",
    "admin.searchPlaceholder": "بحث عن عملاء أو طلبات...",
    "admin.notifications": "الإشعارات",
    "admin.markAllRead": "تعليم الكل كمقروء",
    "admin.noNotifications": "لا توجد إشعارات جديدة.",

    // Blog
    "blog.title": "المطرقة الذهبية",
    "blog.subtitle": "آراء قانونية متصفة، تحليلات تشريعية، ومستجدات عالمية",
    "blog.search": "البحث عن مقالات...",
    "blog.nocat": "جميع الفئات",
    "blog.readTime": "{n} دقيقة قراءة",
    "blog.publishedOn": "نُشر في",
    "blog.category": "الفئة",
    "blog.share": "مشاركة المقال",
    "blog.related": "مقالات ذات صلة",
    "blog.noArticles": "لا توجد مقالات.",
    "blog.backToBlog": "العودة للمدونة",
    "blog.byAuthor": "بقلم {author}",

    // Lawyers Page
    "lawyers.title": "شركاؤنا القانونيون",
    "lawyers.subtitle": "محامون متميزون بعقود من الخبرة المشتركة",
    "lawyers.expertise": "مجالات التخصص",
    "lawyers.experience": "سنوات الخبرة",
    "lawyers.cases": "القضايا",
    "lawyers.bookWith": "حجز مع {name}",
    "lawyers.viewProfile": "عرض الملف",

    // Testimonials
    "testimonials.title": "شهادات العملاء",
    "testimonials.subtitle": "كلمات من نخبة العملاء الذين أتشرفنا بتمثيلهم",
    "testimonials.role": "المنصب",
    "testimonials.stars": "التقييم",

    // FAQ
    "faq.title": "الأسئلة الشائعة",
    "faq.subtitle": "إجابات على أكثر الأسئلة القانونية شيوعاً",
    "faq.search": "بحث في الأسئلة...",
    "faq.noResults": "لا توجد أسئلة تطابق بحثك.",
    "faq.categories.all": "جميع المواضيع",
    "faq.categories.general": "عام",
    "faq.categories.services": "خدماتنا",
    "faq.categories.process": "الإجراءات القانونية",
    "faq.categories.fees": "الرسوم والفواتير",

    // Contact
    "contact.title": "تواصل مع مكاتبنا",
    "contact.subtitle": "سرية مطلقة. استجابة فورية.",
    "contact.location": "عنوان المكتب",
    "contact.hours": "ساعات العمل",
    "contact.socials": "قنوات الاتصال المباشرة",
    "contact.form.name": "اسمك",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.phone": "رقم الهاتف",
    "contact.form.message": "رسالتك",
    "contact.form.submit": "إرسال الرسالة",
    "contact.form.success": "تم إرسال رسالتك. سنرد خلال 24 ساعة.",
    "contact.whatsapp": "واتساب",
    "contact.telegram": "تيليجرام",
    "contact.phone": "الهاتف",
    "contact.email": "البريد الإلكتروني",
    "contact.map": "خريطة الموقع",

    // About
    "about.title": "إرث من التميز القانوني",
    "about.subtitle": "نحن لا نكتفي بالدفاع؛ بل نسعى لصياغة مستقبل قانوني يحمي مصالحك.",
    "about.vision": "رؤيتنا الاستراتيجية",
    "about.timeline": "مسيرتنا",
    "about.values": "قيمنا الجوهرية",
    "about.team": "فريق القيادة",

    // Footer & SEO
    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.desc": "دفاع راقٍ برؤية عالمية.",
    "footer.newsletter": "ابقَ على اطلاع",
    "footer.newsletter.placeholder": "بريدك الإلكتروني",
    "footer.newsletter.btn": "اشترك",
    "footer.links": "روابط سريعة",
    "footer.legal": "قانوني",

    // Auth
    "auth.title": "الوصول إلى بوابتك",
    "auth.subtitle": "سجل الدخول إلى حساب العميل أو المحامي أو المدير",
    "auth.email": "البريد الإلكتروني",
    "auth.password": "كلمة المرور",
    "auth.fullName": "الاسم الكامل",
    "auth.role": "نوع الحساب",
    "auth.role.client": "عميل",
    "auth.role.lawyer": "محامٍ",
    "auth.role.admin": "مدير",
    "auth.signIn": "تسجيل الدخول",
    "auth.signUp": "إنشاء حساب",
    "auth.noAccount": "ليس لديك حساب؟",
    "auth.haveAccount": "لديك حساب بالفعل؟",
    "auth.demo": "بيانات تجريبية",

    // 404
    "notfound.title": "الصفحة غير موجودة",
    "notfound.subtitle": "الصفحة التي تبحث عنها قد تم نقلها أو لا وجود لها.",
    "notfound.cta": "العودة إلى الرئيسية",

    // Privacy & Terms
    "privacy.title": "سياسة الخصوصية",
    "privacy.subtitle": "كيف نجمع معلوماتك ونستخدمها ونحميها",
    "terms.title": "الشروط والأحكام",
    "terms.subtitle": "الشروط التي تحكم استخدامك لخدماتنا",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lang: Language = "ar";
  const dir = "rtl";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    localStorage.setItem("lang", "ar");
    setMounted(true);
  }, []);

  const setLanguage = (newLang: Language) => {
    // Locked to Arabic
  };

  const toggleLanguage = () => {
    // Locked to Arabic
  };

  useEffect(() => {
    if (mounted) {
      document.documentElement.dir = dir;
      document.documentElement.lang = lang;
    }
  }, [lang, dir, mounted]);

  const t = (key: string): string => {
    return translations[lang]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, dir, t, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
