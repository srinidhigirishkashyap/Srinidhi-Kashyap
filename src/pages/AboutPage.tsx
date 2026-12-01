import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Compass,
  GraduationCap,
  Briefcase,
  Users,
  Heart,
  ArrowRight,
  ShieldCheck,
  Building,
  Target,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { SEOHead } from '../components/common/SEOHead';
import { profileData } from '../data/profile';
import { CloserLookSection } from '../components/common/CloserLookSection';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead
        title="About Me"
        description="Learn about Srinidhi Girish Kashyap — academic background in International Business and Marketing at PES University, corporate experience, and social-impact initiatives."
      />

      <PageHeader
        eyebrow="Personal Biography &amp; Perspective"
        title="Curious about business. Driven by connection."
        subtitle="I am a business and marketing professional focused on marketing strategy, business development, corporate partnerships, and building enduring, meaningful relationships."
        badge="Executive Biography"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* SECTION 1: MY STORY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block">
              Section 01
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
              My Story
            </h2>
            <div className="w-12 h-0.5 bg-gold" />
            <p className="text-xs text-slate-muted leading-relaxed">
              How my journey in business administration, corporate engagement, and social responsibility took shape in Bengaluru.
            </p>
          </div>

          <div className="lg:col-span-8 bg-ivory-soft rounded-lg border border-slate-muted/20 p-8 space-y-5 text-sm sm:text-base text-navy/85 leading-relaxed">
            <p>
              Growing up in Bengaluru—a dynamic epicenter of global technology, aerospace manufacturing, and civil society—I developed an early fascination with how enterprises grow, how organizations build trust, and how diverse groups coordinate to solve complex challenges.
            </p>
            <p>
              When I began my undergraduate studies in International Business at PES University, I wanted more than theoretical models. I sought to understand how global trade policies, cross-border alliances, and customer discovery function in real market environments. This curiosity led me to pursue internships with established industry leaders like Trident Infosol and Hitachi Systems India, where I experienced first-hand the rigors of B2B sales pipelines, systems integration, and marketing communication.
            </p>
            <p>
              Simultaneously, my work with Team Hasiru grounded my understanding of corporate social responsibility. Facilitating conversations between corporate CSR boards and grassroots sustainability projects taught me that business value and social impact are not opposing goals. Rather, the strongest corporate partnerships are built on mutual transparency, clear communication, and verifiable accountability.
            </p>
          </div>
        </section>

        {/* SECTION 2: MY ACADEMIC FOUNDATION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-10 border-t border-slate-muted/20">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block">
              Section 02
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
              My Academic Foundation
            </h2>
            <div className="w-12 h-0.5 bg-gold" />
            <p className="text-xs text-slate-muted leading-relaxed">
              The academic degrees and analytical frameworks supporting my professional methodology.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-serif font-bold text-navy">
                  MBA in Marketing — PES University
                </h3>
                <span className="text-xs font-medium text-gold-dark bg-gold-subtle px-2.5 py-1 rounded border border-gold/30">
                  October 2026 – Present
                </span>
              </div>
              <p className="text-sm text-slate-muted leading-relaxed">
                My postgraduate studies focus on advanced marketing strategy, brand equity, consumer behavior models, market analytics, and strategic pricing. I am applying this coursework to examine how B2B companies position high-value technical offerings in an era of generative search and evolving buyer journeys.
              </p>
            </div>

            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-serif font-bold text-navy">
                  BBA in International Business — PES University
                </h3>
                <span className="text-xs font-medium text-slate-dark bg-ivory-dark/60 px-2.5 py-1 rounded">
                  August 2023 – July 2026
                </span>
              </div>
              <p className="text-sm text-slate-muted leading-relaxed">
                My undergraduate education provided intensive training in global supply chain economics, cross-border regulatory compliance, international trade agreements, and commercial negotiation. For my capstone work, I evaluated strategic entry frameworks for Indian technology mid-markets expanding overseas.
              </p>
            </div>

            <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-serif font-bold text-navy">
                  PUC in Commerce — Sadhana PU College
                </h3>
                <span className="text-xs font-medium text-slate-dark bg-ivory-dark/60 px-2.5 py-1 rounded">
                  August 2021 – May 2023
                </span>
              </div>
              <p className="text-sm text-slate-muted leading-relaxed">
                Completed core commerce, business studies, accountancy, and economics coursework, establishing the quantitative discipline that underpins my business analysis.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: MY PROFESSIONAL INTERESTS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-10 border-t border-slate-muted/20">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block">
              Section 03
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
              My Professional Interests
            </h2>
            <div className="w-12 h-0.5 bg-gold" />
            <p className="text-xs text-slate-muted leading-relaxed">
              Domains where I dedicate my research, practical focus, and career ambitions.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profileData.professionalInterests.map((interest, idx) => (
              <div
                key={idx}
                className="bg-ivory-soft rounded-lg border border-slate-muted/20 p-4 flex items-center space-x-3 hover:border-gold/40 transition-colors"
              >
                <div className="w-8 h-8 rounded bg-navy flex items-center justify-center flex-shrink-0">
                  <Target className="w-4 h-4 text-gold" />
                </div>
                <span className="text-sm font-medium text-navy">
                  {interest}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: WHAT I DO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-10 border-t border-slate-muted/20">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block">
              Section 04
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
              What I Do
            </h2>
            <div className="w-12 h-0.5 bg-gold" />
            <p className="text-xs text-slate-muted leading-relaxed">
              How I translate business strategy and marketing knowledge into day-to-day execution.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-navy/85 leading-relaxed bg-ivory-soft rounded-lg border border-slate-muted/20 p-8">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                <div>
                  <strong className="text-navy font-semibold">Corporate Partnerships &amp; Outreach:</strong>
                  <p className="text-slate-muted text-xs sm:text-sm mt-1">
                    I identify corporate stakeholders, formulate customized partnership proposals, and coordinate meetings between corporate relations leads and community execution teams.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                <div>
                  <strong className="text-navy font-semibold">Marketing Collateral &amp; Brand Storytelling:</strong>
                  <p className="text-slate-muted text-xs sm:text-sm mt-1">
                    I produce clear, cohesive marketing collateral—including technical product summaries, promotional banners, and executive decks—tailored to corporate audiences.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                <div>
                  <strong className="text-navy font-semibold">Search &amp; Web Analytics Intelligence:</strong>
                  <p className="text-slate-muted text-xs sm:text-sm mt-1">
                    I evaluate digital footprint discoverability using traditional SEO, while tracking evolving answer-engine and generative search behaviors (AEO / GEO).
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                <div>
                  <strong className="text-navy font-semibold">Taskforce &amp; Volunteer Coordination:</strong>
                  <p className="text-slate-muted text-xs sm:text-sm mt-1">
                    I manage operational briefings, safety requirements, and on-ground scheduling for multidisciplinary teams executing community environmental campaigns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: BEYOND WORK */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-10 border-t border-slate-muted/20">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block">
              Section 05
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
              Beyond Work
            </h2>
            <div className="w-12 h-0.5 bg-gold" />
            <p className="text-xs text-slate-muted leading-relaxed">
              Personal interests, community stewardship, and civic engagement.
            </p>
          </div>

          <div className="lg:col-span-8 bg-ivory rounded-lg border border-slate-muted/20 p-8 space-y-4 text-sm sm:text-base text-navy/85 leading-relaxed">
            <p>
              Outside of my academic and corporate commitments, I am deeply engaged in environmental stewardship across Bengaluru. Through my weekend involvement with Team Hasiru, I actively participate in urban afforestation, sapling maintenance, and local civic awareness programs.
            </p>
            <p>
              I am also an avid follower of developments in aerospace, global geopolitical trade, and emerging green energy technologies. In my downtime, I enjoy reading business history, exploring creative video editing, and connecting with other aspiring entrepreneurs and leaders in Bengaluru’s startup and sustainability circuits.
            </p>
          </div>
        </section>
      </div>

      <CloserLookSection />
    </div>
  );
};
