import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Building,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { SEOHead } from '../components/common/SEOHead';
import { experienceData } from '../data/experience';
import { Badge } from '../components/common/Badge';
import { CloserLookSection } from '../components/common/CloserLookSection';

export const ExperiencePage: React.FC = () => {
  // State for expandable responsibilities
  const [expandedId, setExpandedId] = useState<string | null>(experienceData[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead
        title="Professional Experience"
        description="Chronological career timeline of Srinidhi Girish Kashyap — Team Hasiru Corporate Partnerships, Trident Infosol Sales & Marketing, and Hitachi Systems Business Development."
      />

      <PageHeader
        eyebrow="Chronological Career Timeline"
        title="Professional Experience"
        subtitle="Explore my corporate internships, strategic partnerships work, and operational involvement across technology enterprises and social-impact initiatives."
        badge="Verified History"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Transparency & Credibility Notice */}
        <div className="mb-12 bg-ivory-soft rounded-lg border border-gold/30 p-5 flex items-start space-x-3 text-xs sm:text-sm text-slate-dark">
          <ShieldCheck className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-navy font-semibold block mb-0.5">
              Verified Experience Standard:
            </strong>
            <p className="text-slate-muted leading-relaxed">
              All roles, tenures, and responsibilities detailed below represent documented experiences from my official internships and taskforce appointments. My role at Team Hasiru supports outreach and coordination, distinct from organizational ownership or executive founding.
            </p>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-gold/40 ml-4 sm:ml-8 md:ml-12 pl-6 sm:pl-10 space-y-12">
          {experienceData.map((item, index) => {
            const isExpanded = expandedId === item.id;
            const isCurrent = item.status === 'Current Engagement';

            return (
              <div key={item.id} className="relative group">
                {/* Timeline Pin Marker */}
                <div
                  className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors ${
                    isCurrent
                      ? 'bg-gold border-navy text-navy shadow-gold'
                      : 'bg-navy border-gold text-gold shadow-sm'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                </div>

                {/* Timeline Card */}
                <div className="bg-ivory-soft rounded-lg border border-slate-muted/20 p-6 sm:p-8 hover:border-gold/50 hover:shadow-card transition-all">
                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <Badge variant={isCurrent ? 'gold' : 'neutral'}>
                          {item.status}
                        </Badge>
                        {item.organisation === 'Team Hasiru' && (
                          <NavLink
                            to="/team-hasiru"
                            className="text-[11px] text-gold-dark hover:underline font-medium inline-flex items-center space-x-1"
                          >
                            <span>Dedicated Page</span>
                            <ExternalLink className="w-3 h-3" />
                          </NavLink>
                        )}
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
                        {item.organisation}
                      </h2>
                      <p className="text-base sm:text-lg font-medium text-gold-dark mt-0.5">
                        {item.role}
                      </p>
                    </div>

                    <div className="text-xs text-slate-muted sm:text-right space-y-1">
                      <div className="flex sm:justify-end items-center space-x-1.5 font-medium text-navy">
                        <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex sm:justify-end items-center space-x-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-muted" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Overview */}
                  <p className="text-sm sm:text-base text-navy/85 leading-relaxed mb-6">
                    {item.overview}
                  </p>

                  {/* Collapsible Responsibilities & Contributions */}
                  <div className="space-y-4">
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-navy hover:text-gold-dark py-1.5 focus:outline-none focus:ring-2 focus:ring-gold rounded"
                      aria-expanded={isExpanded}
                    >
                      <span>
                        {isExpanded ? 'Hide Key Responsibilities' : 'View Key Responsibilities & Contributions'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-gold-dark" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gold-dark" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="pt-4 border-t border-slate-muted/15 space-y-5 animate-in fade-in duration-200">
                        {/* My Responsibilities */}
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dark mb-3">
                            My Specific Responsibilities
                          </h4>
                          <ul className="space-y-2 text-xs sm:text-sm text-navy/80">
                            {item.myResponsibilities.map((resp, rIdx) => (
                              <li key={rIdx} className="flex items-start space-x-2.5">
                                <CheckCircle2 className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Contributions */}
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dark mb-2">
                            Key Contributions &amp; Learnings
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-muted">
                            {item.contributions.map((contrib, cIdx) => (
                              <li key={cIdx} className="flex items-start space-x-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold-dark mt-2 flex-shrink-0" />
                                <span>{contrib}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Skills Tag Strip */}
                  <div className="pt-6 mt-6 border-t border-slate-muted/15">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-muted block mb-2">
                      Skills Applied &amp; Developed:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {item.skillsDeveloped.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-xs bg-ivory text-navy border border-slate-muted/20 px-2.5 py-1 rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CloserLookSection />
    </div>
  );
};
