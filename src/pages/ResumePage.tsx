import React, { useState } from 'react';
import {
  Printer,
  Download,
  Mail,
  Linkedin,
  MapPin,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { SEOHead } from '../components/common/SEOHead';
import { profileData } from '../data/profile';
import { experienceData } from '../data/experience';
import { educationData, certificationsData } from '../data/education';
import { skillsData } from '../data/skills';
import { CloserLookSection } from '../components/common/CloserLookSection';

export const ResumePage: React.FC = () => {
  const [downloadNotice, setDownloadNotice] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // If a static PDF exists, trigger direct download. Otherwise, launch print-to-PDF dialogue with helpful guidance.
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((res) => {
        if (res.ok) {
          const link = document.createElement('a');
          link.href = '/resume.pdf';
          link.download = 'Srinidhi_Girish_Kashyap_Resume.pdf';
          link.click();
        } else {
          setDownloadNotice(true);
          window.print();
        }
      })
      .catch(() => {
        setDownloadNotice(true);
        window.print();
      });
  };

  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead
        title="Resume &amp; Professional Qualifications"
        description="Printable executive resume of Srinidhi Girish Kashyap — MBA Marketing, BBA International Business, corporate partnerships, sales and marketing internships."
      />

      <div className="print-hide">
        <PageHeader
          eyebrow="Executive Curriculum Vitae"
          title="Resume &amp; Qualifications"
          subtitle="A structured, A4 print-optimized curriculum vitae designed for corporate recruiters, hiring managers, and strategic collaboration partners."
          badge="A4 Print Ready"
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Print & Download Action Controls */}
        <div className="no-print bg-ivory-soft rounded-lg border border-gold/40 p-5 sm:p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-subtle">
          <div>
            <h2 className="text-lg font-serif font-bold text-navy">
              Print or Save as PDF
            </h2>
            <p className="text-xs text-slate-muted mt-1">
              Optimized for standard A4 paper format. Use the buttons below to generate a clean PDF or print directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-navy text-ivory hover:bg-navy-surface rounded border border-navy-border hover:border-gold/50 transition-colors flex items-center space-x-2 focus:ring-2 focus:ring-gold"
            >
              <Printer className="w-4 h-4 text-gold" />
              <span>Print Page</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-gold text-navy hover:bg-gold-hover rounded transition-colors shadow-subtle flex items-center space-x-2 focus:ring-2 focus:ring-gold"
            >
              <Download className="w-4 h-4" />
              <span>Save as PDF</span>
            </button>
          </div>
        </div>

        {downloadNotice && (
          <div className="no-print mb-6 p-4 bg-gold-subtle rounded border border-gold/40 text-xs text-navy flex items-start space-x-2.5">
            <AlertCircle className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
            <p>
              <strong>Notice:</strong> Your browser print dialogue has opened. In the printer destination dropdown, select <em>"Save as PDF"</em> to generate an immediate high-resolution PDF document. A custom static PDF file may also be placed in <code className="bg-ivory px-1 py-0.5 rounded">public/resume.pdf</code>.
            </p>
          </div>
        )}

        {/* =========================================================================
            A4 PRINTABLE RESUME SHEET CONTAINER
           ========================================================================= */}
        <article className="print-container bg-white text-navy p-8 sm:p-12 lg:p-16 rounded-lg shadow-card border border-slate-muted/20 space-y-8 font-sans">
          {/* Resume Header */}
          <header className="border-b-2 border-navy pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-navy">
                {profileData.name}
              </h1>
              <p className="text-sm font-semibold text-gold-dark tracking-wide uppercase mt-1">
                Marketing Strategy • Business Development • Corporate Partnerships
              </p>
              <p className="text-xs text-slate-muted italic mt-1 font-serif">
                "{profileData.headline}"
              </p>
            </div>

            <div className="text-xs text-slate-muted sm:text-right space-y-1">
              <div className="flex sm:justify-end items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-dark" />
                <span>{profileData.location}</span>
              </div>
              <div className="flex sm:justify-end items-center space-x-1.5">
                <Mail className="w-3.5 h-3.5 text-gold-dark" />
                <a href={`mailto:${profileData.email}`} className="text-navy hover:underline">
                  {profileData.email}
                </a>
              </div>
              <div className="flex sm:justify-end items-center space-x-1.5">
                <Linkedin className="w-3.5 h-3.5 text-gold-dark" />
                <a
                  href={profileData.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy hover:underline truncate max-w-xs"
                >
                  linkedin.com/in/srinidhi-girish-kashyap
                </a>
              </div>
            </div>
          </header>

          {/* Section: Professional Summary */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-dark border-b border-gold/30 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-navy/90 leading-relaxed">
              {profileData.introduction}
            </p>
          </section>

          {/* Section: Professional Experience */}
          <section className="space-y-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-dark border-b border-gold/30 pb-1">
              Professional Experience
            </h2>

            <div className="space-y-5">
              {experienceData.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-navy">
                        {exp.role} <span className="font-normal text-slate-muted">| {exp.organisation}</span>
                      </h3>
                    </div>
                    <span className="text-xs text-slate-muted font-medium sm:text-right">
                      {exp.period} • {exp.location}
                    </span>
                  </div>

                  <p className="text-xs text-navy/85 leading-relaxed">
                    {exp.overview}
                  </p>

                  <ul className="space-y-1 text-xs text-slate-muted pl-4 list-disc">
                    {exp.myResponsibilities.slice(0, 3).map((resp, rIdx) => (
                      <li key={rIdx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Education */}
          <section className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-dark border-b border-gold/30 pb-1">
              Education
            </h2>

            <div className="space-y-4">
              {educationData.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs">
                  <div>
                    <h3 className="text-sm font-bold text-navy">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-slate-muted">
                      {edu.institution} • {edu.location}
                    </p>
                    <p className="text-[11px] text-slate-muted italic mt-0.5">
                      Focus: {edu.focus}
                    </p>
                  </div>
                  <span className="text-xs text-slate-muted font-medium sm:text-right whitespace-nowrap mt-1 sm:mt-0">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Key Skills & Technical Competencies */}
          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-dark border-b border-gold/30 pb-1">
              Core Competencies &amp; Languages
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <strong className="text-navy block mb-0.5">Business &amp; Marketing:</strong>
                <p className="text-slate-muted">
                  Corporate Partnerships, CSR Outreach, B2B Lead Generation, Website Analytics, SEO / AEO / GEO Principles, Branding, Strategic Relationship Management.
                </p>
              </div>
              <div>
                <strong className="text-navy block mb-0.5">Coordination &amp; Analytical Tools:</strong>
                <p className="text-slate-muted">
                  Volunteer Mobilization, Interdepartmental Communication, Data Mining, Microsoft Excel, Business Model Analysis, Negotiation.
                </p>
              </div>
              <div className="sm:col-span-2 pt-1 border-t border-slate-muted/15 flex flex-wrap gap-4 text-xs">
                <div>
                  <strong className="text-navy">Languages: </strong>
                  <span className="text-slate-muted">Kannada (Native), English (Fluent), Hindi (Working Proficiency)</span>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Verified Certifications */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-dark border-b border-gold/30 pb-1">
              Verified Certifications &amp; Hackathons
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-muted pl-4 list-disc">
              {certificationsData.slice(0, 4).map((cert) => (
                <li key={cert.id}>
                  <strong className="text-navy font-medium">{cert.title}</strong>{' '}
                  <span className="text-[11px]">({cert.year})</span>
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* Verification Note (Screen Only) */}
        <div className="no-print mt-8 p-5 bg-ivory-soft rounded-lg border border-slate-muted/20 text-xs text-slate-muted flex items-start space-x-3">
          <ShieldCheck className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            All details on this resume have been verified from institutional documentation at PES University, Trident Infosol, Hitachi Systems India, and Team Hasiru. Additional certificates or academic marksheets can be provided upon direct request.
          </p>
        </div>
      </div>

      <div className="print-hide">
        <CloserLookSection />
      </div>
    </div>
  );
};
