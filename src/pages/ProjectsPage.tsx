import React, { useState } from 'react';
import {
  FolderKanban,
  Filter,
  ArrowUpRight,
  CheckCircle2,
  FileCheck,
  Target,
  Sparkles,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { SEOHead } from '../components/common/SEOHead';
import { projectsData } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../types';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { CloserLookSection } from '../components/common/CloserLookSection';

const categories: ProjectCategory[] = [
  'All',
  'Marketing & Branding',
  'Business Development',
  'Aerospace & Defence',
  'Corporate Partnerships',
  'Social Impact & Sustainability',
  'Academic Projects',
];

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead
        title="Projects &amp; Initiatives"
        description="Interactive portfolio of projects by Srinidhi Girish Kashyap — Marketing & Branding, Business Development, Aerospace & Defence, Corporate Partnerships, and Social Impact."
      />

      <PageHeader
        eyebrow="Initiatives &amp; Case Studies"
        title="Projects &amp; Professional Initiatives"
        subtitle="Explore my work across corporate partnerships, B2B marketing collateral, search optimization, market research dossiers, and academic capstones."
        badge="Case Studies &amp; Research"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Filters Bar */}
        <div className="mb-10 space-y-3">
          <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-slate-muted">
            <Filter className="w-4 h-4 text-gold-dark" />
            <span>Filter by Domain:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all focus:outline-none focus:ring-2 focus:ring-gold ${
                  selectedCategory === category
                    ? 'bg-navy text-gold font-semibold shadow-sm'
                    : 'bg-ivory-soft text-navy hover:bg-gold-subtle border border-slate-muted/20'
                }`}
              >
                {category}
                {category === 'All' ? ` (${projectsData.length})` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-ivory-soft rounded-lg border border-slate-muted/20 overflow-hidden flex flex-col justify-between hover:border-gold/60 hover:shadow-card transition-all duration-300 group"
            >
              <div>
                {/* Visual Header / Editorial Dossier Badge */}
                <div className="bg-navy p-6 border-b border-navy-border relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex items-center justify-between mb-3 relative z-10">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-gold bg-navy-surface px-2.5 py-1 rounded border border-gold/30">
                      {project.category}
                    </span>
                    <Badge variant={project.status === 'Documented Experience' ? 'navy' : 'slate'}>
                      {project.status === 'Documented Experience' ? 'Documented' : 'In Dev'}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-light font-mono truncate">
                    {project.imagePlaceholderText}
                  </p>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-serif font-bold text-navy group-hover:text-gold-dark transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-slate-muted text-xs sm:text-sm leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="text-xs text-slate-dark pt-1">
                    <span className="font-semibold text-navy">My Role: </span>
                    <span>{project.myRole}</span>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.relevantSkills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] bg-ivory text-navy border border-slate-muted/20 px-2 py-0.5 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                    {project.relevantSkills.length > 3 && (
                      <span className="text-[11px] text-slate-muted px-1.5 py-0.5">
                        +{project.relevantSkills.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer: View Details */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setActiveProject(project)}
                  className="w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-wider bg-ivory hover:bg-gold hover:text-navy text-navy rounded border border-slate-muted/25 transition-colors flex items-center justify-center space-x-2 focus:ring-2 focus:ring-gold"
                >
                  <span>View Full Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for In-depth Case Study View */}
        {activeProject && (
          <Modal
            isOpen={!!activeProject}
            onClose={() => setActiveProject(null)}
            title={activeProject.title}
            category={activeProject.category}
          >
            {/* Status & Role Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-ivory-dark/40 rounded border border-slate-muted/20 text-xs">
              <div>
                <span className="text-slate-muted">My Role: </span>
                <span className="font-semibold text-navy">{activeProject.myRole}</span>
              </div>
              <Badge
                variant={
                  activeProject.status === 'Documented Experience' ? 'gold' : 'neutral'
                }
              >
                {activeProject.status}
              </Badge>
            </div>

            {/* Overview */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dark mb-2">
                Overview
              </h4>
              <p className="text-sm text-navy/85 leading-relaxed">
                {activeProject.overview}
              </p>
            </div>

            {/* Objective */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dark mb-2">
                Objective
              </h4>
              <p className="text-sm text-navy/85 leading-relaxed">
                {activeProject.objective}
              </p>
            </div>

            {/* My Contribution (First person) */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dark mb-2">
                My Contribution
              </h4>
              <ul className="space-y-2 text-sm text-navy/85">
                {activeProject.myContribution.map((point, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Approach */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dark mb-2">
                Approach &amp; Methodology
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-muted">
                {activeProject.approach.map((step, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-dark mt-2 flex-shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dark mb-2">
                Deliverables
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeProject.deliverables.map((item, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-ivory text-navy border border-slate-muted/20 px-3 py-1 rounded"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div className="p-4 bg-gold-subtle rounded border border-gold/30">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mb-1">
                Outcomes &amp; Verification Note
              </h4>
              <p className="text-xs text-slate-dark leading-relaxed">
                {activeProject.outcomes}
              </p>
            </div>

            {/* Skills */}
            <div className="pt-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-muted mb-2">
                Associated Skills:
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeProject.relevantSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-ivory-dark/60 text-navy px-2.5 py-1 rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Modal>
        )}
      </div>

      <CloserLookSection />
    </div>
  );
};
