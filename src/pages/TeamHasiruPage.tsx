import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  TreePine,
  Users,
  Building,
  HeartHandshake,
  CheckCircle2,
  Calendar,
  MapPin,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  FileCheck,
} from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { SEOHead } from '../components/common/SEOHead';
import { CloserLookSection } from '../components/common/CloserLookSection';

export const TeamHasiruPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead
        title="Team Hasiru | Social Impact &amp; Corporate Partnerships"
        description="My involvement with Team Hasiru as Corporate Partnerships &amp; Volunteer Taskforce Member — supporting CSR outreach, corporate engagement, and community environmental drives."
      />

      <PageHeader
        eyebrow="Social Impact &amp; Sustainability"
        title="Team Hasiru: Corporate Partnerships &amp; Community Impact"
        subtitle="Supporting corporate CSR outreach, stakeholder engagement, and volunteer taskforce operations for grassroots environmental drives across Bengaluru."
        badge="Community Engagement"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* CRITICAL ROLE & OWNERSHIP CLARIFICATION BANNER */}
        <div className="bg-ivory-soft rounded-lg border-2 border-gold/40 p-6 sm:p-8 space-y-3 shadow-subtle">
          <div className="flex items-center space-x-2 text-gold-dark font-serif font-bold text-lg">
            <ShieldCheck className="w-5 h-5 text-gold-dark" />
            <span>Role Context &amp; Governance Statement</span>
          </div>
          <p className="text-sm sm:text-base text-navy/85 leading-relaxed">
            Team Hasiru is a respected grassroots environmental and sustainability organisation founded and driven by dedicated ecological leaders in Bengaluru. <strong>My role is strictly focused on supporting corporate outreach, CSR partnership coordination, stakeholder engagement, and volunteer taskforce mobilization.</strong>
          </p>
          <p className="text-xs text-slate-muted leading-relaxed">
            I do not claim ownership, founding status, or sole credit for the organisation’s collective achievements. The details below reflect my personal contributions, operational learnings, and the partnership workflows I support.
          </p>
        </div>

        {/* SECTION 1: ABOUT TEAM HASIRU */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block">
              The Organisation
            </span>
            <h2 className="text-3xl font-serif font-bold text-navy">
              Grassroots Environmental Action in Bengaluru
            </h2>
            <div className="w-12 h-0.5 bg-gold" />
            <p className="text-slate-muted text-sm leading-relaxed">
              Team Hasiru mobilises volunteers and community members to restore Bengaluru’s green canopy through urban afforestation, lake basin maintenance, and ecological awareness.
            </p>
          </div>

          <div className="lg:col-span-7 bg-ivory-soft rounded-lg border border-slate-muted/20 p-8 space-y-4 text-sm sm:text-base text-navy/85 leading-relaxed">
            <p>
              Founded to counteract urban environmental degradation and rapid canopy loss in Bengaluru, Team Hasiru conducts weekend on-ground drives that bring together students, corporate professionals, and local neighborhood residents.
            </p>
            <p>
              The organisation operates on principles of community ownership, scientific sapling selection suited for Bengaluru’s soil, and sustained post-planting maintenance. As corporate entities increasingly prioritize ESG and CSR alignment, Team Hasiru provides transparent, accountable avenues for meaningful corporate employee engagement.
            </p>
          </div>
        </section>

        {/* SECTION 2: MY ROLE & TENURE TIMELINE */}
        <section className="pt-10 border-t border-slate-muted/20">
          <div className="max-w-3xl mb-10">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block mb-1">
              My Journey with Team Hasiru
            </span>
            <h2 className="text-3xl font-serif font-bold text-navy">
              Two Stages of Involvement
            </h2>
            <div className="w-12 h-0.5 bg-gold mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Stage 1: Social Intern */}
            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-muted">
                  Stage 01: Foundation
                </span>
                <span className="text-xs bg-ivory-dark/60 text-navy px-2.5 py-1 rounded">
                  June 2024 – July 2024
                </span>
              </div>
              <h3 className="text-xl font-serif font-bold text-navy">
                Social Intern
              </h3>
              <p className="text-sm text-slate-muted leading-relaxed">
                I joined Team Hasiru initially as a Social Intern. During this foundational period, I participated directly in field plantation operations, learned the realities of community communication, and supported logistical coordination during weekend drives.
              </p>
              <div className="pt-2 text-xs text-navy/80 space-y-1.5">
                <div className="font-semibold text-gold-dark">Key Focus Areas:</div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>On-ground volunteer coordination and field safety</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>Local stakeholder and resident communication</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>Post-drive documentation and feedback gathering</span>
                </div>
              </div>
            </div>

            {/* Stage 2: Taskforce Member */}
            <div className="bg-ivory-soft rounded-lg border-2 border-gold/40 p-6 space-y-4 shadow-subtle">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
                  Stage 02: Strategic Role
                </span>
                <span className="text-xs bg-gold text-navy font-semibold px-2.5 py-1 rounded shadow-sm">
                  August 2024 – Present
                </span>
              </div>
              <h3 className="text-xl font-serif font-bold text-navy">
                Corporate Partnerships &amp; Volunteer Taskforce Member
              </h3>
              <p className="text-sm text-navy/85 leading-relaxed">
                Following my internship, I was invited to step into a structured role supporting corporate partnerships and taskforce operations. In this capacity, I focus on building relationships with corporate CSR teams and facilitating large-scale employee volunteer campaigns.
              </p>
              <div className="pt-2 text-xs text-navy/80 space-y-1.5">
                <div className="font-semibold text-gold-dark">Key Focus Areas:</div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>CSR partnership pitches &amp; corporate relations outreach</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>Custom collaboration briefs aligned with CSR mandates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>Taskforce volunteer briefing, scheduling, and onboarding</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: AREAS OF INVOLVEMENT */}
        <section className="pt-10 border-t border-slate-muted/20">
          <div className="max-w-3xl mb-10">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block mb-1">
              Scope of Responsibilities
            </span>
            <h2 className="text-3xl font-serif font-bold text-navy">
              My Specific Areas of Contribution
            </h2>
            <div className="w-12 h-0.5 bg-gold mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. Corporate Outreach */}
            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-3 hover:border-gold/50 transition-colors">
              <div className="w-10 h-10 rounded bg-navy flex items-center justify-center text-gold">
                <Building className="w-5 h-5" />
              </div>
              <h4 className="text-base font-serif font-bold text-navy">
                Corporate Outreach
              </h4>
              <p className="text-xs text-slate-muted leading-relaxed">
                I identify corporate organizations in Bengaluru seeking credible, hands-on community engagement avenues and initiate exploratory conversations with their CSR departments.
              </p>
            </div>

            {/* 2. CSR Partnerships */}
            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-3 hover:border-gold/50 transition-colors">
              <div className="w-10 h-10 rounded bg-navy flex items-center justify-center text-gold">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="text-base font-serif font-bold text-navy">
                CSR Partnerships
              </h4>
              <p className="text-xs text-slate-muted leading-relaxed">
                I assist in drafting collaboration proposals that outline project milestones, verification routines, and employee engagement schedules for corporate CSR committees.
              </p>
            </div>

            {/* 3. Stakeholder Engagement */}
            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-3 hover:border-gold/50 transition-colors">
              <div className="w-10 h-10 rounded bg-navy flex items-center justify-center text-gold">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-base font-serif font-bold text-navy">
                Stakeholder Engagement
              </h4>
              <p className="text-xs text-slate-muted leading-relaxed">
                I maintain transparent communications between external corporate leaders, student volunteers, and our senior environmental operations leads.
              </p>
            </div>

            {/* 4. Volunteer Mobilization */}
            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-3 hover:border-gold/50 transition-colors">
              <div className="w-10 h-10 rounded bg-navy flex items-center justify-center text-gold">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-base font-serif font-bold text-navy">
                Volunteer Mobilization
              </h4>
              <p className="text-xs text-slate-muted leading-relaxed">
                I help manage registration, pre-event safety briefings, role distribution, and gear allocation during weekend environmental drives.
              </p>
            </div>

            {/* 5. Sustainability Initiatives */}
            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-3 hover:border-gold/50 transition-colors">
              <div className="w-10 h-10 rounded bg-navy flex items-center justify-center text-gold">
                <TreePine className="w-5 h-5" />
              </div>
              <h4 className="text-base font-serif font-bold text-navy">
                Sustainability Initiatives
              </h4>
              <p className="text-xs text-slate-muted leading-relaxed">
                I support drives centered on urban tree canopy restoration, neighborhood cleanliness, and native botanical preservation across public Bengaluru zones.
              </p>
            </div>

            {/* 6. Organisational Development */}
            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-3 hover:border-gold/50 transition-colors">
              <div className="w-10 h-10 rounded bg-navy flex items-center justify-center text-gold">
                <FileCheck className="w-5 h-5" />
              </div>
              <h4 className="text-base font-serif font-bold text-navy">
                Organisational Development
              </h4>
              <p className="text-xs text-slate-muted leading-relaxed">
                I contribute to standardizing outreach materials, documenting meeting outcomes, and creating reusable documentation for taskforce continuity.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: CALL TO ACTION FOR COLLABORATORS */}
        <section className="bg-navy rounded-lg p-8 sm:p-10 text-ivory flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-serif font-bold text-ivory">
              Interested in CSR Collaboration with Team Hasiru?
            </h3>
            <p className="text-xs sm:text-sm text-slate-light leading-relaxed">
              If your corporate organisation is looking to sponsor urban greening drives or organize verified employee volunteering programs in Bengaluru, I would be delighted to connect you with our team.
            </p>
          </div>
          <NavLink
            to="/contact"
            className="px-6 py-3 text-xs sm:text-sm uppercase tracking-widest font-semibold bg-gold text-navy rounded hover:bg-gold-hover transition-colors flex-shrink-0 flex items-center space-x-2"
          >
            <span>Inquire About CSR Outreach</span>
            <ArrowRight className="w-4 h-4" />
          </NavLink>
        </section>
      </div>

      <CloserLookSection />
    </div>
  );
};
