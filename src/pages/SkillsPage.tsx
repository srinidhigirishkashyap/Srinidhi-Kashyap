import React from 'react';
import {
  Briefcase,
  TrendingUp,
  Users,
  Wrench,
  Languages,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { SEOHead } from '../components/common/SEOHead';
import { skillsData } from '../data/skills';
import { Badge } from '../components/common/Badge';
import { CloserLookSection } from '../components/common/CloserLookSection';

export const SkillsPage: React.FC = () => {
  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Business & Strategy':
        return <Briefcase className="w-5 h-5 text-gold" />;
      case 'Marketing & Digital Search':
        return <TrendingUp className="w-5 h-5 text-gold" />;
      case 'Collaboration & Leadership':
        return <Users className="w-5 h-5 text-gold" />;
      case 'Creative & Analytical Tools':
        return <Wrench className="w-5 h-5 text-gold" />;
      case 'Languages':
        return <Languages className="w-5 h-5 text-gold" />;
      default:
        return <Target className="w-5 h-5 text-gold" />;
    }
  };

  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead
        title="Skills &amp; Capabilities Taxonomy"
        description="Professional capabilities of Srinidhi Girish Kashyap — Business strategy, corporate partnerships, B2B marketing, SEO/AEO/GEO, collaboration, analytical tools, and languages."
      />

      <PageHeader
        eyebrow="Competency Taxonomy &amp; Practical Context"
        title="Professional Skills &amp; Capabilities"
        subtitle="A qualitative, context-driven overview of competencies developed through corporate internships, academic degree coursework, and active social-impact initiatives."
        badge="Qualitative Assessment"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Anti-Arbitrary Percentage Standard Callout */}
        <div className="bg-ivory-soft rounded-lg border border-gold/30 p-5 sm:p-6 flex items-start space-x-3 text-xs sm:text-sm text-slate-dark shadow-subtle">
          <ShieldCheck className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="text-navy font-semibold block">
              Methodological Standards:
            </strong>
            <p className="text-slate-muted leading-relaxed">
              In contrast to arbitrary numerical percentages (e.g. "85% marketing"), my skills are presented with qualitative proficiency levels and verified operational context—clarifying where and how each competency was developed and applied in real corporate and non-profit settings.
            </p>
          </div>
        </div>

        {/* Skill Categories */}
        <div className="space-y-12">
          {skillsData.map((category, catIdx) => (
            <section
              key={catIdx}
              className="bg-ivory-soft rounded-lg border border-slate-muted/20 p-6 sm:p-8 space-y-6 hover:border-gold/40 transition-colors"
            >
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-muted/20">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center shadow-subtle">
                    {getCategoryIcon(category.title)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-navy">
                      {category.title}
                    </h2>
                    <p className="text-xs text-slate-muted">
                      {category.description}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark bg-ivory px-3 py-1 rounded border border-gold/30 w-fit">
                  {category.skills.length} Competencies
                </span>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.skills.map((skill, sIdx) => {
                  const isPracticed = skill.level === 'Practiced Experience' || skill.level === 'Native / Fluent';
                  return (
                    <div
                      key={sIdx}
                      className="bg-ivory rounded-lg border border-slate-muted/15 p-5 flex flex-col justify-between hover:border-gold/50 hover:shadow-subtle transition-all"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-base font-serif font-bold text-navy leading-snug">
                            {skill.name}
                          </h3>
                          <Badge variant={isPracticed ? 'gold' : 'neutral'} size="sm">
                            {skill.level}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-muted leading-relaxed mt-2">
                          {skill.context}
                        </p>
                      </div>

                      <div className="pt-3 mt-3 border-t border-slate-muted/10 flex items-center space-x-1.5 text-[11px] text-gold-dark font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-dark flex-shrink-0" />
                        <span>
                          {skill.level === 'Active Development'
                            ? 'Currently being deepened'
                            : 'Applied in documented roles'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      <CloserLookSection />
    </div>
  );
};
