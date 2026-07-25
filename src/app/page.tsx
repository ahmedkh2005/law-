"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, ShieldCheck, Award, Hourglass, ArrowUpRight, ChevronRight, MessageSquare, Calendar } from "lucide-react";
import { Container, Row, Col, Card } from "react-bootstrap";

export default function Home() {
  const { t, lang } = useLanguage();

  const stats = [
    { value: "4", label: t("hero.experience"), icon: <Hourglass className="text-gold" size={24} /> }
  ];

  const featuredServices = [
    { key: "corporate", icon: <Scale className="text-gold" size={40} />, path: "/services/corporate" },
    { key: "commercial", icon: <ShieldCheck className="text-gold" size={40} />, path: "/services/commercial" },
    { key: "arbitration", icon: <Award className="text-gold" size={40} />, path: "/services/arbitration" },
    { key: "criminal", icon: <Scale className="text-gold" size={40} />, path: "/services/criminal" },
  ];

  return (
    <div className="w-100 d-flex flex-column">

      {/* HERO SECTION */}
      <section className="position-relative d-flex align-items-center justify-content-center text-center overflow-hidden" style={{ minHeight: '100vh', background: 'linear-gradient(160deg, var(--color-luxury-dark-brown) 0%, var(--color-luxury-black) 60%)' }}>
        {/* Background image overlay */}
        <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1600')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        {/* Gold gradient border at bottom */}
        <div className="position-absolute bottom-0 start-0 w-100" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #c5a880, transparent)' }}></div>
        
        <Container className="position-relative py-5">
          <div className="mx-auto" style={{ maxWidth: '860px' }}>
            {/* Badge */}
            <div className="d-inline-flex align-items-center gap-2 mb-4 px-3 py-2 rounded-pill" style={{ background: 'rgba(197,168,128,0.1)', border: '1px solid rgba(197,168,128,0.25)' }}>
              <Scale size={12} className="text-gold" />
              <span className="font-sans text-gold small fw-semibold text-uppercase" style={{ letterSpacing: '0.15em', fontSize: '0.65rem' }}>
                {lang === "ar" ? "استشارات قانونية متميزة" : "Premier Legal Counsel"}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-luxury-cream fw-medium mb-4 lh-sm" style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }}>
              {t("hero.title")}
            </h1>
            
            <p className="font-sans text-luxury-cream opacity-60 mb-5 mx-auto" style={{ maxWidth: '600px', lineHeight: '1.9', fontSize: '0.92rem' }}>
              {t("hero.description")}
            </p>

            {/* CTA Buttons */}
            <div className="d-flex justify-content-center gap-3 flex-wrap mb-5">
              <Link href="/book" className="btn-primary d-inline-flex align-items-center gap-2" id="hero-book-btn">
                <Calendar size={16} />
                <span>{t("hero.cta.book")}</span>
              </Link>
              <Link href="/consultation" className="btn-outline d-inline-flex align-items-center gap-2" id="hero-consult-btn">
                <MessageSquare size={16} />
                <span>{t("hero.cta.consult")}</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="d-flex justify-content-center flex-wrap gap-4 mt-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center px-4" style={{ borderLeft: idx > 0 ? '1px solid rgba(197,168,128,0.2)' : 'none' }}>
                  <div className="font-serif text-gold fw-bold" style={{ fontSize: '1.8rem' }}>{stat.value}</div>
                  <div className="font-sans text-luxury-cream opacity-50 text-uppercase mt-1" style={{ fontSize: '0.6rem', letterSpacing: '0.12em' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FEATURED PRACTICE AREAS */}
      <section className="py-5 bg-luxury-cream text-luxury-black">
        <Container className="py-4">
          <div className="text-center mb-5 mx-auto max-w-3xl">
            <h2 className="font-serif fw-medium mb-3 text-3xl md:text-[2.5rem]">
              {t("services.title")}
            </h2>
            <p className="font-sans opacity-75">
              {t("services.subtitle")}
            </p>
          </div>

          <Row className="gy-4 mb-5">
            {featuredServices.map((service, idx) => (
              <Col md={6} lg={3} key={idx}>
                <Link href={service.path} className="text-decoration-none h-100 d-block">
                  <Card className="glass-card h-100 border-0 p-4 bg-transparent text-luxury-black">
                    <Card.Body className="d-flex flex-column p-0">
                      <div className="p-3 d-inline-block rounded mb-4" style={{ backgroundColor: 'rgba(197, 168, 128, 0.1)' }}>
                        {service.icon}
                      </div>
                      <h3 className="font-serif fs-4 fw-medium mb-3 text-luxury-black" style={{ transition: 'color 0.3s' }}>
                        {t(`services.${service.key}`)}
                      </h3>
                      <p className="font-sans small opacity-75 mb-4 flex-grow-1">
                        {t(`services.${service.key}.desc`)}
                      </p>
                      <div className="d-flex align-items-center gap-2 small fw-bold text-gold mt-auto" style={{ transition: 'text-decoration 0.3s' }}>
                        <span>{t("btn.readMore")}</span>
                        <ChevronRight size={16} className="rtl-flip" />
                      </div>
                    </Card.Body>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>

          <div className="text-center">
            <Link
              href="/services"
              className="d-inline-flex align-items-center gap-2 small fw-bold text-uppercase text-gold text-decoration-none"
              style={{ letterSpacing: '0.1em' }}
            >
              <span>{t("btn.exploreServices")}</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Container>
      </section>

      {/* THE PARTNERSHIP / ABOUT PREVIEW */}
      <section className="py-5 bg-luxury-bg-light position-relative">
        <Container className="py-4">
          <Row className="gy-5 align-items-center">
            <Col lg={6}>
              <h2 className="font-serif fw-medium mb-4 text-3xl md:text-[2.5rem]">
                {lang === "ar" ? "أرقى معايير النزاهة القانونية" : "The Highest Standard of Legal Integrity"}
              </h2>
              <p className="font-sans opacity-75 mb-4 lh-lg">
                {lang === "ar"
                  ? "أعمل على مبدأ تقديم تمثيل لا يُضاهى. لا أنظر إلى القضايا كملفات فحسب، بل كمسؤولية لحماية مكتسبات عملائي وتقديم حلول حاسمة."
                  : "I am committed to delivering unmatched representation. I view legal disputes not merely as cases, but as responsibilities to safeguard my clients' legacies."}
              </p>
              <ul className="list-unstyled font-sans small d-flex flex-column gap-3 mb-5">
                <li className="d-flex align-items-center gap-3">
                  <span className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#c5a880' }}></span>
                  <span>{lang === "ar" ? "مستشارون دوليون مرخصون في عدة دول" : "Licensed advocates in multiple international jurisdictions"}</span>
                </li>
                <li className="d-flex align-items-center gap-3">
                  <span className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#c5a880' }}></span>
                  <span>{lang === "ar" ? "سرية تامة بموجب بروتوكولات تشفير متطورة" : "Absolute confidential files vault protection"}</span>
                </li>
                <li className="d-flex align-items-center gap-3">
                  <span className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#c5a880' }}></span>
                  <span>{lang === "ar" ? "تاريخ حافل بتسوية نزاعات تتجاوز المليارات" : "Proven record resolving multi-billion dollar commercial conflicts"}</span>
                </li>
              </ul>
              <Link href="/about" className="btn btn-outline" style={{ fontSize: '0.7rem' }}>
                {t("nav.about")}
              </Link>
            </Col>
            <Col lg={6}>
              <div 
                className="position-relative w-100 rounded border border-gold-muted shadow-lg d-flex align-items-center justify-content-center p-5 overflow-hidden min-h-[300px] lg:h-[400px]" 
                style={{ background: 'linear-gradient(to top right, rgba(44,32,21,0.5), var(--color-luxury-black))' }}
              >
                <div className="position-absolute top-0 bottom-0 start-0 end-0 opacity-25" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200')", backgroundSize: 'cover', backgroundPosition: 'center', mixBlendMode: 'overlay' }}></div>
                <div className="glass-premium p-4 rounded text-center position-relative z-1 max-w-[300px] w-100">
                  <Scale className="text-gold mx-auto mb-4" size={48} />
                  <div className="font-serif fs-4 text-gold mb-3">⚖️ {lang === "ar" ? "مستشارك الموثوق" : "Your Trusted Counsel"}</div>
                  <p className="font-sans text-luxury-cream opacity-75 small lh-lg mb-0">
                    {lang === "ar"
                      ? "لدينا التزام مطلق بالأخلاقيات والنتائج. اتصل بنا للحصول على خصوصية كاملة."
                      : "We hold ourselves to absolute ethical and performance requirements. Contact us under strict lawyer-client privilege."}
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* HIGHER END TESTIMONIALS SLIDER SECTION */}
      <section className="py-5 bg-luxury-cream text-luxury-black">
        <Container className="py-5 text-center">
          <h2 className="font-serif fw-medium mb-5 text-3xl md:text-[2.5rem]">
            {lang === "ar" ? "شهادات شركاء النجاح" : "Client Testimonials"}
          </h2>
          <div className="glass p-5 rounded mx-auto position-relative shadow max-w-[800px]" style={{ border: '1px solid rgba(197, 168, 128, 0.2)' }}>
            <div className="position-absolute text-gold opacity-25 font-serif text-6xl md:text-[5rem]" style={{ top: '-2rem', left: '2rem' }}>“</div>
            <p className="font-serif fs-4 text-luxury-black opacity-75 fst-italic lh-lg mb-4">
              {lang === "ar"
                ? "قادت المحامية فاطمة الخالدي عملية التحكيم الدولي لشركتنا في نزاع تجاري معقد عابر للحدود. كانت خبرتها الاستراتيجية وسرعتها حاسمة في تحقيق فوز ساحق."
                : "Attorney Fatema AL Khalidy navigated our multi-jurisdictional IP dispute with strategic mastery. Her execution in mediation was absolute, yielding a complete victory."}
            </p>
            <div className="font-sans">
              <div className="font-serif fs-5 text-gold fw-medium">Jean-Louis Dupont</div>
              <div className="small text-luxury-black opacity-50 mt-1">
                {lang === "ar" ? "الرئيس التنفيذي للعمليات، يوروتيك المحدودة" : "Chief Operating Officer, EuroTech Ltd"}
              </div>
            </div>
          </div>
        </Container>
      </section>


    </div>
  );
}
