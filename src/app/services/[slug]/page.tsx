"use client";

import React, { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, ArrowLeft, MessageSquare, ChevronDown, ChevronUp, CheckCircle } from "lucide-react";

interface ProcessStep {
  title_en: string;
  title_ar: string;
  desc_en: string;
  desc_ar: string;
}

interface ServiceDetail {
  title_en: string;
  title_ar: string;
  desc_en: string;
  desc_ar: string;
  process: ProcessStep[];
  faqs: {
    q_en: string;
    q_ar: string;
    a_en: string;
    a_ar: string;
  }[];
}

const SERVICES_DATA: Record<string, ServiceDetail> = {
  civil: {
    title_en: "Civil Law",
    title_ar: "القانون المدني",
    desc_en: "Our Civil Law practice guides clients through complex contract breaches, tort claims, real estate ownership disputes, and liability enforcement. We defend your rights in tribunals and state courts under regional civil codes.",
    desc_ar: "يوجه مكتبنا العملاء في قضايا الإخلال بالعقود، المطالبات بالتعويض، نزاعات الملكية العقارية، وإنفاذ المسؤولية القانونية. ندافع عن حقوقك أمام الهيئات القضائية والمحاكم الوطنية.",
    process: [
      { title_en: "Initial Case Review", title_ar: "المراجعة الأولية للملف", desc_en: "Analyzing documents, contract terms, or evidence to evaluate liability and exposure.", desc_ar: "تحليل المستندات وشروط العقود أو الأدلة لتقييم المسؤولية والموقف القانوني." },
      { title_en: "Pre-Litigation Mediation", title_ar: "الوساطة قبل التقاضي", desc_en: "Attempting out-of-court settlement via structured legal demands and negotiation.", desc_ar: "محاولة تسوية النزاع ودياً عبر المطالبات القانونية المنظمة والمفاوضات." },
      { title_en: "Filing and Representation", title_ar: "رفع الدعوى والتمثيل القضائي", desc_en: "Drafting bulletproof claims and advocating on your behalf throughout court hearings.", desc_ar: "صياغة لوائح الادعاء القوية والدفاع عنك طوال جلسات المحاكمة." }
    ],
    faqs: [
      { q_en: "What is the statute of limitations for civil contracts?", q_ar: "ما هي فترة التقادم للنزاعات التعاقدية المدنية؟", a_en: "Generally, commercial and civil claim rights vary, but basic contract claims are capped around 5 to 15 years depending on the country or state jurisdiction.", a_ar: "بشكل عام، تختلف فترات التقادم، ولكن تسقط المطالبات التعاقدية الأساسية بمرور ٥ إلى ١٥ سنة حسب الولاية أو الاختصاص القضائي." }
    ]
  },
  criminal: {
    title_en: "Criminal Law",
    title_ar: "القانون الجنائي",
    desc_en: "Sophisticated white-collar crime defense, representing corporate executives and individuals in complex financial investigations, asset freeze mandates, and high-profile state court proceedings.",
    desc_ar: "دفاع جنائي متطور لجرائم الأموال العامة والوظيفة، لتمثيل التنفيذيين والأفراد في تحقيقات الأموال، تجميد الأصول، وجلسات المحاكم رفيعة المستوى.",
    process: [
      { title_en: "Investigation Audit", title_ar: "تدقيق ملف التحقيقات", desc_en: "Reviewing police reports, prosecution files, and financial audit statements.", desc_ar: "مراجعة تقارير الشرطة وملفات النيابة العامة وتقارير التدقيق المالي." },
      { title_en: "Defense Strategy Formulation", title_ar: "صياغة استراتيجية الدفاع", desc_en: "Drafting responsive pleadings and identifying procedural violations or gaps.", desc_ar: "إعداد لوائح الدفاع وتحديد المخالفات الإجرائية أو الثغرات في ملف القضية." },
      { title_en: "Court Defense", title_ar: "المرافعة أمام المحكمة", desc_en: "Advocating before judges, disputing evidence audits, and presenting witness reports.", desc_ar: "المرافعة أمام القضاة، ومناقشة تقارير الأدلة، وتقديم شهود النفي." }
    ],
    faqs: [
      { q_en: "Can a conviction record be appealed?", q_ar: "هل يمكن استئناف الأحكام الجنائية الصادرة؟", a_en: "Yes, criminal laws provide strict appeal windows (typically 15 to 30 days) to submit appeals to higher courts.", a_ar: "نعم، يوفر القانون الجنائي فترات استئناف صارمة (تتراوح عادة بين ١٥ إلى ٣٠ يوماً) لتقديم طلبات الاستئناف أمام المحاكم الأعلى." }
    ]
  },
  commercial: {
    title_en: "Commercial Law",
    title_ar: "القانون التجاري",
    desc_en: "Structuring joint ventures, distribution frameworks, multi-party alliances, and resolving large-scale commercial trade conflicts to maximize operational continuity.",
    desc_ar: "هيكلة المشاريع المشتركة، أطر التوزيع، التحالفات متعددة الأطراف، وحل النزاعات التجارية الكبرى لضمان استمرار الأعمال.",
    process: [
      { title_en: "Transaction Due Diligence", title_ar: "التقصي والتدقيق النافي للجهالة", desc_en: "Assessing risk indicators in proposed partnership profiles and licensing terms.", desc_ar: "تقييم مؤشرات المخاطر في ملفات الشراكات المقترحة وشروط التراخيص." },
      { title_en: "Drafting & Risk Minimization", title_ar: "الصياغة والحد من المخاطر", desc_en: "Formulating solid structures for liabilities, force majeure, and exit clauses.", desc_ar: "صياغة هياكل متينة للمسؤوليات، القوة القاهرة، وشروط التصفية أو الخروج." },
      { title_en: "Regulatory Compliance Integration", title_ar: "دمج الامتثال التنظيمي", desc_en: "Aligning operations with corporate registers, ministries, and free zone regulations.", desc_ar: "مواءمة العمليات مع سجلات الشركات، الوزارات، ولوائح المناطق الحرة." }
    ],
    faqs: [
      { q_en: "What elements are critical in commercial agreements?", q_ar: "ما هي العناصر الحاسمة في الاتفاقيات التجارية؟", a_en: "Clear definitions of deliverables, default terms, dispute resolution channels (e.g. arbitration), and liability limits.", a_ar: "التعريفات الواضحة للمخرجات، شروط الإخلال بالالتزامات، قنوات تسوية النزاعات (كالتحكيم)، وحدود المسؤولية." }
    ]
  },
  corporate: {
    title_en: "Corporate Law",
    title_ar: "قانون الشركات",
    desc_en: "Advising boards and executives on mergers, acquisitions, regulatory compliance, capital structuring, venture investments, and shareholder conflicts.",
    desc_ar: "تقديم الاستشارات لمجالس الإدارة والتنفيذيين بشأن عمليات الاندماج، الاستحواذ، الامتثال التنظيمي، هيكلة رأس المال، النزاعات بين المساهمين.",
    process: [
      { title_en: "M&A Structuring", title_ar: "هيكلة الاندماج والاستحواذ", desc_en: "Structuring asset sales, equity transfers, and evaluating target assets.", desc_ar: "هيكلة مبيعات الأصول، تحويل الأسهم، وتقييم أصول الجهة المستهدفة." },
      { title_en: "Governance Formulation", title_ar: "صياغة هياكل الحوكمة", desc_en: "Drafting Articles of Association, shareholder covenants, and corporate charters.", desc_ar: "صياغة عقد التأسيس، اتفاقيات المساهمين، ولوائح العمل الداخلية." },
      { title_en: "Closing and Compliance Filing", title_ar: "إغلاق المعاملة وتسجيل الامتثال", desc_en: "Obtaining ministry clearances, commercial registry updates, and transfer records.", desc_ar: "الحصول على موافقات الوزارات، تحديثات السجل التجاري، وسجلات التحويل." }
    ],
    faqs: [
      { q_en: "How long does a standard corporate audit take?", q_ar: "كم تستغرق عملية التدقيق القانوني القياسي للشركات؟", a_en: "A thorough legal due diligence audit takes 2 to 4 weeks depending on the complexity of target assets and histories.", a_ar: "تستغرق عملية التقصي القانوني النافي للجهالة من أسبوعين إلى ٤ أسابيع حسب تعقيد أصول وتاريخ الشركة المستهدفة." }
    ]
  },
  contracts: {
    title_en: "Contracts & Drafts",
    title_ar: "العقود والاتفاقيات",
    desc_en: "Elite drafting, review, and optimization of bilateral covenants to insulate companies and partners from civil litigation and risk exposure.",
    desc_ar: "صياغة فنية متميزة، مراجعة، وتحسين الاتفاقيات الثنائية لحماية الشركات والشركاء من التقاضي المدني ومخاطر المسؤولية.",
    process: [
      { title_en: "Intent Gathering", title_ar: "تحديد الغرض والأهداف", desc_en: "Understanding corporate intentions, transaction specs, and key responsibilities.", desc_ar: "فهم أهداف الشركة، تفاصيل المعاملة، والمسؤوليات الرئيسية." },
      { title_en: "Custom Drafting", title_ar: "الصياغة المخصصة", desc_en: "Writing customized clauses in local and international languages with absolute clarity.", desc_ar: "كتابة شروط مخصصة باللغتين العربية والإنجليزية بوضوح تام لمنع التأويل." },
      { title_en: "Iterative Optimization", title_ar: "المراجعة والتحسين المتكرر", desc_en: "Refining language with counter-parties and adding protective indemnifications.", desc_ar: "تنقيح الصياغة مع الأطراف الأخرى وإضافة بنود التعويض والحماية." }
    ],
    faqs: [
      { q_en: "Can a contract be validated electronically?", q_ar: "هل يمكن اعتماد وتصديق العقود إلكترونياً؟", a_en: "Yes, under regional digital signature laws, electronic execution is fully binding when authenticated correctly.", a_ar: "نعم، بموجب قوانين التوقيع الرقمي المحلية، فإن الاعتماد الإلكتروني ملزم بالكامل عند توثيقه بشكل صحيح." }
    ]
  },
  labor: {
    title_en: "Labor & Employment",
    title_ar: "قانون العمل",
    desc_en: "Drafting global executive contracts, establishing non-compete terms, and resolving complex corporate-labor disputes under modern statutory codes.",
    desc_ar: "صياغة عقود العمل للتنفيذيين، وضع شروط عدم المنافسة، وحل نزاعات العمل المعقدة بموجب القوانين التشريعية الحديثة.",
    process: [
      { title_en: "Contract Structuring", title_ar: "هيكلة عقود العمل", desc_en: "Drafting employment structures, benefits, and restrictive covenants.", desc_ar: "صياغة عقود التوظيف والمزايا والشروط المقيدة للمنافسة." },
      { title_en: "Policy Review", title_ar: "مراجعة السياسات واللوائح", desc_en: "Ensuring internal company manuals conform to standard labor ministry decrees.", desc_ar: "التأكد من مطابقة أدلة سياسات الشركة الداخلية للمراسيم واللوائح المنظمة." },
      { title_en: "Dispute Defense", title_ar: "الدفاع في نزاعات العمل", desc_en: "Representing employers or senior executives in arbitrary dismissal and bonus disputes.", desc_ar: "تمثيل أصحاب العمل أو كبار التنفيذيين في نزاعات الفصل التعسفي والمكافآت." }
    ],
    faqs: [
      { q_en: "Are non-compete clauses enforceable?", q_ar: "هل شروط عدم المنافسة قابلة للإنفاذ القانوني؟", a_en: "Yes, if they are limited in geography, duration (e.g. less than 1 year), and targeted practice focus.", a_ar: "نعم، بشرط أن تكون محدودة جغرافياً وزمنياً (أقل من سنة مثلاً) وموجهة لتخصص محدد لا يضر بالحق في العمل." }
    ]
  },
  family: {
    title_en: "Family Law",
    title_ar: "قانون الأسرة",
    desc_en: "Resolving complex asset distribution, separation covenants, and child custody structures under personal status codes with absolute discretion.",
    desc_ar: "تسوية تقسيم الأصول المعقدة، اتفاقيات الانفصال، وهياكل حضانة الأطفال بموجب قوانين الأحوال الشخصية بسرية تامة.",
    process: [
      { title_en: "Discreet Intake Consultation", title_ar: "استشارة مغلقة سرية", desc_en: "Understanding marital assets, agreements, and child custody priorities.", desc_ar: "فهم أصول الزوجية، الاتفاقيات، وأولويات حضانة الأطفال." },
      { title_en: "Settlement Negotiation", title_ar: "مفاوضات التسوية الودية", desc_en: "Drafting amicable separation agreements to avoid emotional and financial drain.", desc_ar: "إعداد اتفاقيات انفصال ودية لتفادي الاستنزاف المالي والعاطفي للطرفين." },
      { title_en: "Court Proceeding Advocacy", title_ar: "التمثيل أمام محكمة الأحوال الشخصية", desc_en: "Advocating for rights, alimony structures, and legal distribution commands.", desc_ar: "الدفاع عن الحقوق، هياكل النفقة، والأحكام الشرعية لتوزيع الأصول." }
    ],
    faqs: [
      { q_en: "How are joint assets distributed during divorce?", q_ar: "كيف يتم تقسيم الأصول المشتركة عند الانفصال؟", a_en: "Asset allocation is subject to regional family status laws, business title deeds, and prenuptial agreements.", a_ar: "يخضع تقسيم الأصول لقوانين الأحوال الشخصية المطبقة، وصكوك ملكية الشركات، والاتفاقيات المبرمة قبل الزواج." }
    ]
  },
  inheritance: {
    title_en: "Inheritance & Estates",
    title_ar: "المواريث والتركات",
    desc_en: "Structuring complex wills, asset preservation trusts, non-muslim estate listings, and resolving litigation among heirs regarding large-scale family fortunes.",
    desc_ar: "هيكلة الوصايا المعقدة، أمانات حفظ الأصول، تركات غير المسلمين، وتصفية النزاعات والتقاضي بين الورثة بشأن الثروات العائلية الكبرى.",
    process: [
      { title_en: "Asset Mapping & Inventory", title_ar: "حصر التركة وجرد الأصول", desc_en: "Creating a comprehensive log of properties, business shares, and accounts.", desc_ar: "إنشاء سجل شامل للعقارات، الحصص في الشركات، والحسابات المصرفية." },
      { title_en: "Will Formulation & Registration", title_ar: "صياغة الوصية وتسجيلها", desc_en: "Drafting wills conforming to sharia or specialized civil registration systems.", desc_ar: "صياغة الوصايا المتوافقة مع الشريعة الإسلامية أو أنظمة التسجيل المدني الخاصة." },
      { title_en: "Estate Execution & Litigation", title_ar: "تنفيذ التركة وحسم النزاعات", desc_en: "Representing executors or resolving disputes through judicial execution courts.", desc_ar: "تمثيل المنفذين أو حل النزاعات بين الورثة عبر محاكم التنفيذ المختصة." }
    ],
    faqs: [
      { q_en: "Can non-Muslims register specialized wills in the UAE?", q_ar: "هل يمكن لغير المسلمين تسجيل وصايا خاصة في الإمارات؟", a_en: "Yes, specialized registries (like DIFC Wills Draft Registry) allow complete freedom of testamentary disposition.", a_ar: "نعم، تتيح السجلات الخاصة (مثل سجل وصايا مركز دبي المالي العالمي) حرية كاملة في تحديد بنود الوصية والورثة." }
    ]
  },
  realestate: {
    title_en: "Real Estate Law",
    title_ar: "القانون العقاري",
    desc_en: "Reviewing high-value developments, land acquisitions, zoning compliance, commercial leases, and representing clients in real estate litigation.",
    desc_ar: "مراجعة الصفقات العقارية الكبرى، الاستحواذ على الأراضي، امتثال التخطيط، عقود الإيجار التجاري، وتمثيل الموكلين في نزاعات العقارات.",
    process: [
      { title_en: "Title and Registry Audit", title_ar: "تدقيق الملكية والسجلات", desc_en: "Verifying title integrity, liens, and zoning classifications.", desc_ar: "التحقق من صحة صكوك الملكية، الرهون العقارية، وتصنيفات التخطيط العمراني." },
      { title_en: "Agreement Draft Customization", title_ar: "صياغة اتفاقيات البيع والشراء", desc_en: "Structuring solid purchase contracts, escrow structures, and default clauses.", desc_ar: "هيكلة اتفاقيات الشراء المتينة، حسابات الضمان، وشروط الإخلال بالالتزام." },
      { title_en: "Dispute Representation", title_ar: "التمثيل في النزاعات العقارية", desc_en: "Filing actions for delays in handover, rent disputes, or ownership breaches.", desc_ar: "رفع دعاوى التأخر في التسليم، النزاعات الإيجارية، أو الإخلال بشروط الملكية." }
    ],
    faqs: [
      { q_en: "How are real estate handover delays resolved?", q_ar: "كيف يتم التعامل مع تأخر تسليم المشاريع العقارية؟", a_en: "Purchasers can demand contract cancellation and full refund or pursue liquidated damages as specified in SPAs.", a_ar: "يمكن للمشتري المطالبة بفسخ العقد واسترداد المبالغ كاملة أو المطالبة بالتعويضات الاتفاقية المنصوص عليها في العقد." }
    ]
  },
  arbitration: {
    title_en: "Arbitration & Mediation",
    title_ar: "التحكيم والوساطة",
    desc_en: "Serving as counsel or arbitrators in complex international and regional commercial disputes under DIAC, ICC, and LCIA arbitration rules.",
    desc_ar: "العمل كمستشارين أو محكمين في النزاعات التجارية الإقليمية والدولية بموجب قواعد تحكيم مركز دبي للتحكيم الدولي DIAC و ICC و LCIA.",
    process: [
      { title_en: "Arbitration Agreement Drafting", title_ar: "صياغة شرط التحكيم", desc_en: "Ensuring solid clauses specifying rules, venue, language, and seats.", desc_ar: "صياغة بنود تحكيم متينة تحدد القواعد والمكان واللغة ومقر هيئة التحكيم." },
      { title_en: "Case Statement Filing", title_ar: "تقديم لوائح ومذكرات الدعوى", desc_en: "Drafting Statements of Claim, compilation of exhibits, and expert briefs.", desc_ar: "إعداد لوائح الدعوى، تجميع المستندات والمرفقات، وتقديم تقارير الخبراء." },
      { title_en: "Hearings Advocacy", title_ar: "المرافعة وجلسات الاستماع", desc_en: "Advocating before the tribunal, cross-examining witnesses, and filing awards.", desc_ar: "المرافعة أمام هيئة التحكيم، مناقشة شهود الطرف الآخر، وتنفيذ الحكم الصادر." }
    ],
    faqs: [
      { q_en: "Is an arbitration award final and binding?", q_ar: "هل حكم التحكيم الصادر يعتبر نهائياً وملزماً؟", a_en: "Yes, arbitration awards are final, binding, and subject to direct execution globally under the New York Convention.", a_ar: "نعم، تعتبر أحكام التحكيم نهائية وملزمة وقابلة للتنفيذ المباشر في أكثر من ١٦٠ دولة بموجب اتفاقية نيويورك." }
    ]
  }
};

export default function ServiceSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const { t, lang } = useLanguage();

  const service = SERVICES_DATA[slug];

  if (!service) {
    notFound();
  }

  const [expandedFaq, setExpandedFaq] = React.useState<number | null>(null);

  return (
    <div className="py-16 max-w-5xl mx-auto px-6 lg:px-8 space-y-16">
      {/* Back Button */}
      <div>
        <Link
          href="/services"
          className="inline-flex items-center space-x-2 space-x-reverse text-xs font-semibold uppercase tracking-wider text-gold hover:text-gold-light group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform rtl-flip" />
          <span>{lang === "ar" ? "كل مجالات الممارسة" : "Back to Services"}</span>
        </Link>
      </div>

      {/* Hero / Description */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2 space-y-6">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-luxury-black dark:text-luxury-cream font-medium">
            {lang === "ar" ? service.title_ar : service.title_en}
          </h1>
          <p className="font-sans text-sm md:text-base text-luxury-black/70 dark:text-luxury-cream/70 leading-relaxed">
            {lang === "ar" ? service.desc_ar : service.desc_en}
          </p>
        </div>

        {/* CTA Side Card */}
        <div className="glass p-8 rounded-sm border border-gold/25 text-center space-y-6 shadow-xl">
          <Scale className="w-10 h-10 text-gold mx-auto" />
          <h3 className="font-serif text-xl font-medium text-luxury-black dark:text-luxury-cream">
            {lang === "ar" ? "استشارة قانونية فورية" : "Need Direct Counsel?"}
          </h3>
          <p className="font-sans text-xs text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed">
            {lang === "ar"
              ? "قدم ملفك أو احجز موعداً مغلقاً مع شركائنا لمناقشة هذا المجال القانوني."
              : "Upload documents or reserve an appointment with our elite attorneys today."}
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/consultation"
              className="w-full py-3 bg-gold text-luxury-black font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300 flex items-center justify-center space-x-2 space-x-reverse"
              id="service-cta-consult"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t("nav.consultation")}</span>
            </Link>
            <Link
              href="/book"
              className="w-full py-3 bg-transparent border border-gold/40 text-gold font-semibold text-xs tracking-wider uppercase rounded-sm hover:border-gold hover:bg-gold/10 transition-all duration-300"
              id="service-cta-book"
            >
              <span>{t("nav.book")}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Legal Process flow */}
      <div className="space-y-8 pt-8">
        <h2 className="font-serif text-3xl text-luxury-black dark:text-luxury-cream font-medium relative pb-2 after:content-[''] after:absolute after:bottom-0 ltr:after:left-0 rtl:after:right-0 after:w-16 after:h-0.5 after:bg-gold">
          {lang === "ar" ? "خطوات العملية القانونية والتمثيل" : "Our Structured Legal Process"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {service.process.map((step, idx) => (
            <div key={idx} className="glass p-6 rounded-sm border border-gold/10 relative shadow-sm">
              {/* Number Badge */}
              <div className="absolute top-4 ltr:right-4 rtl:left-4 font-serif text-3xl text-gold/20 font-bold">
                0{idx + 1}
              </div>
              <div className="flex items-center space-x-2 space-x-reverse mb-4 text-gold">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <h3 className="font-serif text-lg font-semibold">
                  {lang === "ar" ? step.title_ar : step.title_en}
                </h3>
              </div>
              <p className="font-sans text-xs text-luxury-black/60 dark:text-luxury-cream/60 leading-relaxed">
                {lang === "ar" ? step.desc_ar : step.desc_en}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Service specific FAQs */}
      <div className="space-y-8 pt-8">
        <h2 className="font-serif text-3xl text-luxury-black dark:text-luxury-cream font-medium relative pb-2 after:content-[''] after:absolute after:bottom-0 ltr:after:left-0 rtl:after:right-0 after:w-16 after:h-0.5 after:bg-gold">
          {lang === "ar" ? "الأسئلة الشائعة في هذا التخصص" : "Practice-Specific FAQs"}
        </h2>
        <div className="space-y-4 max-w-3xl">
          {service.faqs.map((faq, idx) => {
            const isExpanded = expandedFaq === idx;
            return (
              <div
                key={idx}
                className="glass rounded-sm border border-gold/15 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left rtl:text-right font-serif text-lg text-luxury-black dark:text-luxury-cream font-medium focus:outline-none"
                  id={`service-faq-btn-${idx}`}
                >
                  <span>{lang === "ar" ? faq.q_ar : faq.q_en}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gold shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gold shrink-0" />
                  )}
                </button>
                {isExpanded && (
                  <div className="px-6 pb-6 pt-1 border-t border-gold/10 font-sans text-xs md:text-sm text-luxury-black/75 dark:text-luxury-cream/75 leading-relaxed">
                    {lang === "ar" ? faq.a_ar : faq.a_en}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
