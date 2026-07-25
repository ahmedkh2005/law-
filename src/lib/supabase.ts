import { createClient } from "@supabase/supabase-js";

// Check if environment variables are configured
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// ==========================================
// ROBUST LOCALSTORAGE DB MOCK SYSTEM
// ==========================================

export interface MockConsultation {
  id: string;
  request_number: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  subject: string;
  description: string;
  file_urls: string[];
  status: "New" | "Under Review" | "Answered" | "Closed";
  priority: "Low" | "Medium" | "High" | "Urgent";
  response_text?: string;
  response_files?: string[];
  created_at: string;
  updated_at: string;
}

export interface MockAppointment {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  appointment_date: string;
  appointment_time: string;
  consultation_type: string;
  location_type: "Online" | "Office";
  status: "Pending" | "Approved" | "Rejected";
  created_at: string;
}

export interface MockArticle {
  id: string;
  title_en: string;
  title_ar: string;
  slug: string;
  category_en: string;
  category_ar: string;
  content_en: string;
  content_ar: string;
  meta_title_en: string;
  meta_title_ar: string;
  meta_desc_en: string;
  meta_desc_ar: string;
  published: boolean;
  created_at: string;
}

// Pre-seeded articles for the legal blog
const SEED_ARTICLES: MockArticle[] = [
  {
    id: "art-1",
    title_en: "Understanding Mergers & Acquisitions in the UAE",
    title_ar: "فهم عمليات الاندماج والاستحواذ في دولة الإمارات العربية المتحدة",
    slug: "uae-mergers-acquisitions",
    category_en: "Corporate Law",
    category_ar: "قانون الشركات",
    content_en: "Mergers and acquisitions (M&A) are complex commercial transactions requiring thorough due diligence, corporate structuring, and rigorous regulatory compliance under UAE Federal Decree-Law No. 32 of 2021 on Commercial Companies...",
    content_ar: "تعد عمليات الاندماج والاستحواذ معاملات تجارية معقدة تتطلب تدقيقاً نافياً للجهالة، وهيكلة الشركات، وامتثالاً تنظيمياً صارماً بموجب المرسوم بقانون اتحادي رقم 32 لسنة 2021 بشأن الشركات التجارية...",
    meta_title_en: "Corporate Mergers & Acquisitions Guide UAE",
    meta_title_ar: "دليل عمليات الاندماج والاستحواذ في الإمارات",
    meta_desc_en: "Detailed insight into legal procedures, compliance, and drafting structures for M&A in the UAE.",
    meta_desc_ar: "نظرة تفصيلية على الإجراءات القانونية والامتثال وهياكل الصياغة لعمليات الاندماج والاستحواذ في الإمارات.",
    published: true,
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "art-2",
    title_en: "International Arbitration: Resolving Commercial Disputes Silently",
    title_ar: "التحكيم الدولي: تسوية النزاعات التجارية بصمت وسرية",
    slug: "international-commercial-arbitration",
    category_en: "Arbitration",
    category_ar: "التحكيم",
    content_en: "International arbitration has become the preferred dispute resolution method for cross-border contracts. It offers confidentiality, expert arbitrators, and international enforcement of awards under the New York Convention...",
    content_ar: "أصبح التحكيم الدولي هو الطريقة المفضلة لتسوية النزاعات في العقود العابرة للحدود. فهو يوفر السرية المطلقة، والمحكمين الخبراء، والإنفاذ الدولي لأحكام التحكيم بموجب اتفاقية نيويورك...",
    meta_title_en: "International Commercial Arbitration Guide",
    meta_title_ar: "دليل التحكيم التجاري الدولي",
    meta_desc_en: "Why global corporations opt for arbitration over standard litigation to preserve assets and brand reputation.",
    meta_desc_ar: "لماذا تختار الشركات العالمية التحكيم بدلاً من التقاضي العادي للحفاظ على الأصول وسمعة العلامة التجارية.",
    published: true,
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Pre-seeded consultations for demo
const SEED_CONSULTATIONS: MockConsultation[] = [
  {
    id: "c-1",
    request_number: "LAW-20260719-8802",
    client_name: "Sarah Jenkins",
    client_email: "sarah@example.com",
    client_phone: "+971 50 123 4567",
    subject: "Share Purchase Agreement (SPA) Dispute",
    description: "Seeking legal opinion on breach of representation and warranties clauses regarding software IP transfer during a technology acquisition.",
    file_urls: ["spa_agreement.pdf"],
    status: "Under Review",
    priority: "High",
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "c-2",
    request_number: "LAW-20260721-3921",
    client_name: "Ahmed Al-Mansoori",
    client_email: "ahmed.m@example.ae",
    client_phone: "+971 52 987 6543",
    subject: "Commercial Lease Eviction Defense",
    description: "Landlord sent an eviction notice citing redevelopment plans. We believe it violates the local municipal tenancy laws and demand legal defense.",
    file_urls: ["tenancy_contract.pdf", "eviction_notice.jpg"],
    status: "New",
    priority: "Medium",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

// Pre-seeded appointments for demo
const SEED_APPOINTMENTS: MockAppointment[] = [
  {
    id: "a-1",
    client_name: "Sarah Jenkins",
    client_email: "sarah@example.com",
    client_phone: "+971 50 123 4567",
    appointment_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0], // Tomorrow
    appointment_time: "10:00 AM",
    consultation_type: "Corporate Law",
    location_type: "Office",
    status: "Approved",
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "a-2",
    client_name: "Marcus Vance",
    client_email: "marcus@vancecorp.com",
    client_phone: "+1 650 555 0134",
    appointment_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    appointment_time: "02:30 PM",
    consultation_type: "Arbitration & Mediation",
    location_type: "Online",
    status: "Pending",
    created_at: new Date().toISOString(),
  }
];

class LocalDb {
  private get<T>(key: string, seed: T[]): T[] {
    if (typeof window === "undefined") return seed;
    const data = localStorage.getItem(key);
    if (!data) {
      localStorage.setItem(key, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(data);
  }

  private set<T>(key: string, data: T[]): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Consultations
  getConsultations(): MockConsultation[] {
    return this.get<MockConsultation>("mock_consultations", SEED_CONSULTATIONS);
  }

  saveConsultation(consultation: Omit<MockConsultation, "id" | "created_at" | "updated_at">): MockConsultation {
    const list = this.getConsultations();
    const newConsultation: MockConsultation = {
      ...consultation,
      id: "c-" + Math.random().toString(36).substring(2, 9),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    list.unshift(newConsultation);
    this.set("mock_consultations", list);
    return newConsultation;
  }

  updateConsultation(id: string, updates: Partial<MockConsultation>): MockConsultation | null {
    const list = this.getConsultations();
    const index = list.findIndex((item) => item.id === id);
    if (index === -1) return null;
    const updated = {
      ...list[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    list[index] = updated;
    this.set("mock_consultations", list);
    return updated;
  }

  // Appointments
  getAppointments(): MockAppointment[] {
    return this.get<MockAppointment>("mock_appointments", SEED_APPOINTMENTS);
  }

  saveAppointment(appointment: Omit<MockAppointment, "id" | "created_at">): MockAppointment | null {
    const list = this.getAppointments();
    
    // Prevent double booking check
    const isDoubleBooked = list.some(
      (a) =>
        a.appointment_date === appointment.appointment_date &&
        a.appointment_time === appointment.appointment_time &&
        a.status === "Approved"
    );
    if (isDoubleBooked) {
      return null;
    }

    const newAppointment: MockAppointment = {
      ...appointment,
      id: "a-" + Math.random().toString(36).substring(2, 9),
      created_at: new Date().toISOString(),
    };
    list.push(newAppointment);
    this.set("mock_appointments", list);
    return newAppointment;
  }

  updateAppointmentStatus(id: string, status: "Approved" | "Rejected"): MockAppointment | null {
    const list = this.getAppointments();
    const index = list.findIndex((item) => item.id === id);
    if (index === -1) return null;
    const updated = {
      ...list[index],
      status,
    };
    list[index] = updated;
    this.set("mock_appointments", list);
    return updated;
  }

  // Articles
  getArticles(): MockArticle[] {
    return this.get<MockArticle>("mock_articles", SEED_ARTICLES);
  }

  saveArticle(article: Omit<MockArticle, "id" | "created_at">): MockArticle {
    const list = this.getArticles();
    const newArticle: MockArticle = {
      ...article,
      id: "art-" + Math.random().toString(36).substring(2, 9),
      created_at: new Date().toISOString(),
    };
    list.unshift(newArticle);
    this.set("mock_articles", list);
    return newArticle;
  }
}

export const localDb = new LocalDb();
