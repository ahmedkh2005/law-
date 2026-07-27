"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Scale, Phone, Mail, MapPin, ShieldAlert, Award } from "lucide-react";
import { Container, Row, Col } from "react-bootstrap";

export default function Footer() {
  const { lang, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-black text-luxury-cream border-top border-gold-muted pt-5 pb-4 font-sans">
      <Container>
        <Row className="gy-4 mb-5">
          {/* Brand Section */}
          <Col lg={3} md={6}>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-2">
                <Scale className="text-gold" size={32} />
                <span className="font-serif fs-4 fw-semibold text-gold">
                  فاطمة الخالدي
                </span>
              </div>
              <p className="small opacity-75 lh-lg mb-0">
                {lang === "ar"
                  ? "محامية واستشارية قانونية ملتزمة بتقديم الدفاع والمشورة الاستراتيجية لأكثر النزاعات تعقيداً."
                  : "A dedicated legal counsel offering elite defense strategies and strategic counsel for high-value complex disputes."}
              </p>
              <div className="d-flex align-items-center gap-2 small text-gold fw-medium">
                <Award size={16} />
                <span>{lang === "ar" ? "محامية معتمدة" : "Certified Legal Counsel"}</span>
              </div>
            </div>
          </Col>

          {/* Practice Areas Shortcut */}
          <Col lg={3} md={6}>
            <h4 className="font-serif fs-5 text-gold fw-medium mb-4 position-relative pb-2" style={{ borderBottom: '2px solid rgba(197, 168, 128, 0.5)', display: 'inline-block' }}>
              {t("nav.services")}
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>
                <Link href="/services/corporate" className="text-decoration-none text-luxury-cream text-opacity-75 nav-link-custom">
                  {t("services.corporate")}
                </Link>
              </li>
              <li>
                <Link href="/services/commercial" className="text-decoration-none text-luxury-cream text-opacity-75 nav-link-custom">
                  {t("services.commercial")}
                </Link>
              </li>
              <li>
                <Link href="/services/civil" className="text-decoration-none text-luxury-cream text-opacity-75 nav-link-custom">
                  {t("services.civil")}
                </Link>
              </li>
              <li>
                <Link href="/services/criminal" className="text-decoration-none text-luxury-cream text-opacity-75 nav-link-custom">
                  {t("services.criminal")}
                </Link>
              </li>
              <li>
                <Link href="/services/arbitration" className="text-decoration-none text-luxury-cream text-opacity-75 nav-link-custom">
                  {t("services.arbitration")}
                </Link>
              </li>
            </ul>
          </Col>

          {/* About Us Link */}
          <Col lg={3} md={6}>
            <Link href="/about" className="text-decoration-none">
              <h4 className="font-serif fs-5 text-gold fw-medium mb-4 position-relative pb-2 hover:opacity-80 transition-opacity" style={{ borderBottom: '2px solid rgba(197, 168, 128, 0.5)', display: 'inline-block' }}>
                {t("nav.about")}
              </h4>
            </Link>
          </Col>

          {/* Contacts */}
          <Col lg={3} md={6}>
            <h4 className="font-serif fs-5 text-gold fw-medium mb-4 position-relative pb-2" style={{ borderBottom: '2px solid rgba(197, 168, 128, 0.5)', display: 'inline-block' }}>
              {t("nav.contact")}
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-3 small">
              <li className="d-flex align-items-start gap-2">
                <MapPin className="text-gold mt-1 flex-shrink-0" size={18} />
                <span className="opacity-75">
                  {lang === "ar"
                    ? "غزة، حي الرمال"
                    : "Gaza, Al-Rimal Neighborhood"}
                </span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <Phone className="text-gold flex-shrink-0" size={18} />
                <span className="opacity-75" dir="ltr">+972567684858</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <Mail className="text-gold flex-shrink-0" size={18} />
                <span className="opacity-75">ahmedkhaldi557@gmail.com</span>
              </li>
            </ul>
          </Col>
        </Row>

        <div className="border-top border-gold-muted pt-4 d-flex flex-column flex-sm-row justify-content-between align-items-center small opacity-50">
          <p className="mb-2 mb-sm-0">
            &copy; {currentYear} مكتب فاطمة الخالدي للمحاماة والاستشارات القانونية. {t("footer.rights")}
          </p>
          <div className="d-flex align-items-center gap-2">
            <ShieldAlert className="text-gold" size={14} />
            <span>{lang === "ar" ? "مؤمن بالكامل" : "Fully Encrypted Client Portal"}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
