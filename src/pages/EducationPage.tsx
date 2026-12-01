import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  CheckCircle2,
  FileText,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { SEOHead } from '../components/common/SEOHead';
import { educationData, certificationsData, academicNote } from '../data/education';
import { Badge } from '../components/common/Badge';
import { CloserLookSection } from '../components/common/CloserLookSection';

export const EducationPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead
        title="Education &amp; Academic Credentials"
        description="Academic background of Srinidhi Girish Kashyap — MBA in Marketing (PES University), BBA in International Business (PES University), and verified professional certifications."
      />

      <PageHeader
        eyebrow="Academic Background &amp; Credentials"
        title="Education &amp; Continuous Learning"
        subtitle="A solid foundation in international trade, business management, and modern marketing strategy developed at PES University and Sadhana PU College."
        badge="Academic History"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* ACADEMIC TIMELINE */}
        <section>
          <div className="max-w-3xl mb-12">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block mb-1">
              Degrees &amp; Formal Qualifications
            </span>
            <h2 className="text-3xl font-serif font-bold text-navy">
              Academic Journey
            </h2>
            <div className="w-12 h-0.5 bg-gold mt-2" />
          </div>

          <div className="space-y-8">
            {educationData.map((edu, idx) => (
              <div
                key={edu.id}
                className="bg-ivory-soft rounded-lg border border-slate-muted/20 p-6 sm:p-8 hover:border-gold/50 hover:shadow-card transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <Badge variant={edu.status === 'In Progress' ? 'gold' : 'neutral'}>
                        {edu.status}
                      </Badge>
                      <span className="text-xs text-slate-muted">
                        PES University Institutional System
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
                      {edu.degree}
                    </h3>
                    <p className="text-base font-semibold text-gold-dark">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="text-xs text-slate-muted sm:text-right space-y-1">
                    <div className="flex sm:justify-end items-center space-x-1.5 font-medium text-navy">
                      <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex sm:justify-end items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-muted" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-ivory rounded border border-slate-muted/15 mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-muted block mb-1">
                    Focus &amp; Specialization:
                  </span>
                  <p className="text-xs sm:text-sm text-navy/90 leading-relaxed font-medium">
                    {edu.focus}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    Curriculum &amp; Academic Focus:
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-muted">
                    {edu.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
                        <span className="text-navy/85">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* VERIFIED CERTIFICATIONS & WORKSHOPS */}
        <section className="pt-10 border-t border-slate-muted/20">
          <div className="max-w-3xl mb-10">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block mb-1">
              Professional Development
            </span>
            <h2 className="text-3xl font-serif font-bold text-navy">
              Certifications, Hackathons &amp; Workshops
            </h2>
            <div className="w-12 h-0.5 bg-gold mt-2 mb-3" />
            <p className="text-xs sm:text-sm text-slate-muted leading-relaxed">
              Verified certifications, academic hackathon participations, and continuous skill-building assessments completed during my studies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="bg-ivory rounded-lg border border-slate-muted/20 p-6 flex flex-col justify-between hover:border-gold/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      {cert.issuer || 'Institutional Record'}
                    </span>
                    <Badge variant="neutral">
                      {cert.status}
                    </Badge>
                  </div>
                  <h4 className="text-lg font-serif font-bold text-navy mb-2 leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-muted leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-muted/15 flex items-center justify-between text-xs text-slate-muted">
                  <span>Year: {cert.year || 'Documented Record'}</span>
                  <span className="text-[11px] text-gold-dark font-medium">Verified Status</span>
                </div>
              </div>
            ))}
          </div>

          {/* Verification Notice */}
          <div className="mt-8 p-5 bg-ivory-soft rounded-lg border border-slate-muted/20 flex items-start space-x-3 text-xs text-slate-muted">
            <ShieldCheck className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">{academicNote}</p>
          </div>
        </section>
      </div>

      <CloserLookSection />
    </div>
  );
};
