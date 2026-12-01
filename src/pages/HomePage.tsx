import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Sparkles,
  MapPin,
  Linkedin,
  Mail,
  FileText,
  ChevronRight,
  ShieldCheck,
  Building,
  Target,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { experienceData } from '../data/experience';
import { projectsData } from '../data/projects';
import { educationData } from '../data/education';
import { skillsData } from '../data/skills';
import { CloserLookSection } from '../components/common/CloserLookSection';
import { SEOHead } from '../components/common/SEOHead';
import { Badge } from '../components/common/Badge';

export const HomePage: React.FC = () => {
  const featuredExperiences = experienceData.slice(0, 3);
  const featuredProjects = projectsData.slice(0, 3);
  const primarySkills = skillsData.flatMap((cat) => cat.skills.slice(0, 2)).slice(0, 8);

  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead
        title="Home | Executive Portfolio"
        description="Business. Strategy. Relationships. Impact. Professional portfolio of Srinidhi Girish Kashyap — Marketing Strategy, Business Development, Corporate Partnerships, and Sustainability."
      />

      {/* HERO SECTION */}
      <section className="relative bg-navy text-ivory py-16 sm:py-24 border-b border-navy-border overflow-hidden">
        {/* Subtle executive geometric accents */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-navy-surface/50 to-transparent pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left 7 Columns: Introduction & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              {/* Location & Status Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center space-x-1.5 text-xs font-semibold tracking-widest uppercase bg-navy-surface text-gold px-3 py-1.5 rounded border border-gold/30">
                  <MapPin className="w-3.5 h-3.5 text-gold" />
                  <span>Bengaluru, Karnataka, India</span>
                </span>
                <span className="text-xs text-slate-light font-medium tracking-wide">
                  • MBA Candidate, PES University
                </span>
              </div>

              {/* Name & Headline */}
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-ivory leading-[1.1] mb-3">
                  Srinidhi Girish Kashyap
                </h1>
                <p className="text-xl sm:text-2xl font-serif italic text-gold font-normal">
                  "{profileData.headline}"
                </p>
              </div>

              {/* Divider */}
              <div className="w-20 h-0.5 bg-gold" />

              {/* Introduction Paragraph */}
              <p className="text-base sm:text-lg text-ivory/85 leading-relaxed font-sans max-w-2xl">
                {profileData.introduction}
              </p>

              {/* Key Value Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-slate-light">
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>Corporate Partnerships Taskforce (Team Hasiru)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>B2B Sales &amp; Marketing Exposure (Trident Infosol)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>Enterprise IT BD Exposure (Hitachi Systems)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>BBA International Business &amp; MBA Marketing</span>
                </div>
              </div>

              {/* Required CTA Button Suite */}
              <div className="pt-4 flex flex-wrap gap-3 sm:gap-4 items-center">
                {/* 1. View My Experience */}
                <NavLink
                  to="/experience"
                  className="px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider bg-gold text-navy rounded hover:bg-gold-hover transition-colors shadow-subtle flex items-center space-x-2 focus:ring-2 focus:ring-gold"
                >
                  <span>View My Experience</span>
                  <ArrowRight className="w-4 h-4" />
                </NavLink>

                {/* 2. Explore My Projects */}
                <NavLink
                  to="/projects"
                  className="px-5 py-3 text-xs sm:text-sm font-medium uppercase tracking-wider bg-navy-surface text-ivory rounded hover:bg-navy-card border border-navy-border hover:border-gold/50 transition-colors flex items-center space-x-2 focus:ring-2 focus:ring-gold"
                >
                  <span>Explore My Projects</span>
                  <ArrowUpRight className="w-4 h-4" />
                </NavLink>

                {/* 3. Download My Resume */}
                <NavLink
                  to="/resume"
                  className="px-4 py-3 text-xs sm:text-sm font-medium uppercase tracking-wider bg-transparent text-gold hover:text-ivory hover:bg-navy-surface rounded border border-gold/40 transition-colors flex items-center space-x-2 focus:ring-2 focus:ring-gold"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download My Resume</span>
                </NavLink>

                {/* 4. Let's Connect */}
                <NavLink
                  to="/contact"
                  className="px-4 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider bg-navy-card text-ivory hover:text-gold rounded border border-navy-border transition-colors flex items-center space-x-2 focus:ring-2 focus:ring-gold"
                >
                  <Mail className="w-4 h-4 text-gold" />
                  <span>Let's Connect</span>
                </NavLink>
              </div>

              {/* LinkedIn & Direct Link */}
              <div className="pt-2 flex items-center space-x-4 text-xs text-slate-light">
                <a
                  href={profileData.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-gold hover:text-ivory transition-colors group"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <span>•</span>
                <span className="text-slate-muted">Open to strategic career &amp; partnership dialogues</span>
              </div>
            </div>

            {/* Right 5 Columns: Dignified Portrait / Monogram Slot */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm sm:max-w-md">
                {/* Decorative border offset */}
                <div className="absolute -inset-2 rounded-xl border border-gold/25 pointer-events-none transform -rotate-1 hidden sm:block" />
                
                {/* Main Card Housing the Portrait */}
                <div className="relative rounded-lg overflow-hidden bg-navy-surface border border-gold/40 shadow-2xl">
                  <img
                    src="/placeholder-portrait.svg"
                    alt="Srinidhi Girish Kashyap - Monogram and Portrait Slot"
                    className="w-full h-auto object-cover"
                    width="600"
                    height="700"
                  />
                  
                  {/* Portrait Caption / Monogram Strip */}
                  <div className="p-4 bg-navy-card/90 border-t border-navy-border text-center">
                    <p className="text-ivory font-serif font-semibold text-sm">
                      Srinidhi Girish Kashyap
                    </p>
                    <p className="text-gold text-xs tracking-wider uppercase font-medium">
                      PES University • Bengaluru, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. ABOUT ME PREVIEW */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block">
                Professional Perspective
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy leading-tight">
                Curious about business. Driven by connection.
              </h2>
              <div className="w-12 h-0.5 bg-gold" />
              <p className="text-slate-muted text-sm sm:text-base leading-relaxed">
                I believe modern business value is generated at the intersection of rigorous analytical strategy and genuine human relationships.
              </p>
              <div className="pt-2">
                <NavLink
                  to="/about"
                  className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider text-navy hover:text-gold-dark transition-colors group"
                >
                  <span>Read My Story &amp; Philosophy</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </NavLink>
              </div>
            </div>

            <div className="lg:col-span-7 bg-ivory-soft rounded-lg border border-slate-muted/20 p-8 space-y-5 shadow-subtle">
              <h3 className="text-lg font-serif font-bold text-navy">
                What drives my professional practice:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-navy font-semibold">
                    <Target className="w-4 h-4 text-gold-dark" />
                    <span>Marketing Strategy</span>
                  </div>
                  <p className="text-slate-muted text-xs leading-relaxed">
                    Bridging market intelligence with clear, differentiated value positioning for specialized solutions.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-navy font-semibold">
                    <Building className="w-4 h-4 text-gold-dark" />
                    <span>Corporate Partnerships</span>
                  </div>
                  <p className="text-slate-muted text-xs leading-relaxed">
                    Facilitating CSR engagement and stakeholder collaboration between corporations and community impact.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-navy font-semibold">
                    <Briefcase className="w-4 h-4 text-gold-dark" />
                    <span>Business Development</span>
                  </div>
                  <p className="text-slate-muted text-xs leading-relaxed">
                    Grounded exposure to enterprise IT sales pipelines, systems integration, and B2B tech account mapping.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-navy font-semibold">
                    <ShieldCheck className="w-4 h-4 text-gold-dark" />
                    <span>Social Responsibility</span>
                  </div>
                  <p className="text-slate-muted text-xs leading-relaxed">
                    Hands-on volunteer mobilization and environmental stewardship through active Team Hasiru taskforce involvement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROFESSIONAL EXPERIENCE HIGHLIGHTS */}
      <section className="py-20 bg-ivory-soft border-t border-slate-muted/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block mb-2">
                Career Timeline
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy tracking-tight">
                Professional Experience Highlights
              </h2>
            </div>
            <div className="mt-4 md:mt-0">
              <NavLink
                to="/experience"
                className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-navy hover:text-gold-dark transition-colors group"
              >
                <span>View Full Experience Timeline</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </NavLink>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredExperiences.map((exp) => (
              <div
                key={exp.id}
                className="bg-ivory rounded-lg border border-slate-muted/20 p-6 flex flex-col justify-between hover:shadow-card hover:border-gold/50 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant={exp.status === 'Current Engagement' ? 'gold' : 'neutral'}>
                      {exp.status}
                    </Badge>
                    <span className="text-xs text-slate-muted">{exp.period}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-navy mb-1 leading-snug">
                    {exp.organisation}
                  </h3>
                  <p className="text-sm font-semibold text-gold-dark mb-4">
                    {exp.role}
                  </p>
                  <p className="text-slate-muted text-xs sm:text-sm leading-relaxed mb-6">
                    {exp.overview}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-muted/15 flex flex-wrap gap-1.5">
                  {exp.skillsDeveloped.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-ivory-dark/60 text-navy px-2 py-0.5 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SELECTED PROJECTS PREVIEW */}
      <section className="py-20 bg-ivory border-t border-slate-muted/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block mb-2">
                Work &amp; Case Studies
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy tracking-tight">
                Selected Projects &amp; Initiatives
              </h2>
            </div>
            <div className="mt-4 md:mt-0">
              <NavLink
                to="/projects"
                className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-navy hover:text-gold-dark transition-colors group"
              >
                <span>Explore All Projects by Category</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </NavLink>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-ivory-soft rounded-lg border border-slate-muted/20 p-6 flex flex-col justify-between hover:border-gold/60 hover:shadow-card transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-wider font-semibold text-gold-dark">
                      {project.category}
                    </span>
                    <Badge variant={project.status === 'Documented Experience' ? 'navy' : 'slate'}>
                      {project.status === 'Documented Experience' ? 'Verified' : 'In Dev'}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-navy mb-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-slate-muted text-xs sm:text-sm leading-relaxed mb-4">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-muted/15 flex items-center justify-between">
                  <span className="text-xs text-slate-muted">{project.myRole}</span>
                  <NavLink
                    to="/projects"
                    className="text-xs font-semibold text-navy hover:text-gold-dark flex items-center space-x-1"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 5. EDUCATION & SKILLS PREVIEW */}
      <section className="py-20 bg-ivory-soft border-t border-slate-muted/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Education Column */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block mb-1">
                    Academic Background
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-navy">
                    Education
                  </h3>
                </div>
                <NavLink
                  to="/education"
                  className="text-xs uppercase tracking-wider font-semibold text-navy hover:text-gold-dark flex items-center space-x-1"
                >
                  <span>Full Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </NavLink>
              </div>

              <div className="space-y-4">
                {educationData.map((edu) => (
                  <div
                    key={edu.id}
                    className="bg-ivory rounded-lg border border-slate-muted/20 p-5 hover:border-gold/40 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-base font-serif font-bold text-navy">
                          {edu.degree}
                        </h4>
                        <p className="text-xs font-medium text-gold-dark">
                          {edu.institution} • {edu.location}
                        </p>
                      </div>
                      <Badge variant={edu.status === 'In Progress' ? 'gold' : 'neutral'}>
                        {edu.period}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-muted mt-2 leading-relaxed">
                      {edu.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Column */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block mb-1">
                    Core Competencies
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-navy">
                    Professional Skills
                  </h3>
                </div>
                <NavLink
                  to="/skills"
                  className="text-xs uppercase tracking-wider font-semibold text-navy hover:text-gold-dark flex items-center space-x-1"
                >
                  <span>All Categories</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </NavLink>
              </div>

              <div className="bg-ivory rounded-lg border border-slate-muted/20 p-6 space-y-4">
                <p className="text-xs text-slate-muted leading-relaxed">
                  Competencies developed through corporate internships at Trident Infosol &amp; Hitachi Systems, active partnership tasks at Team Hasiru, and degree coursework at PES University:
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {primarySkills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="bg-ivory-soft hover:bg-gold-subtle border border-slate-muted/20 hover:border-gold/40 rounded px-3 py-1.5 transition-colors"
                    >
                      <span className="text-xs font-medium text-navy block">
                        {skill.name}
                      </span>
                      <span className="text-[10px] text-slate-muted">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-slate-muted/15 flex items-center justify-between text-xs text-slate-muted">
                  <span>Languages: Kannada (Native) • English (Fluent) • Hindi (Proficient)</span>
                  <NavLink to="/skills" className="text-gold-dark font-medium hover:underline">
                    Explore taxonomy
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. A CLOSER LOOK SECTION (Critical equal-width requirement) */}
      <CloserLookSection />

      {/* 7. CONTACT CALL TO ACTION BANNER */}
      <section className="py-20 bg-navy text-ivory border-t border-navy-border relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gold/5 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="text-gold text-xs font-semibold tracking-widest uppercase block">
              Start a Conversation
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-ivory">
              Let's Discuss Business, Strategy, or Collaborative Impact
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto" />
            <p className="text-slate-light text-sm sm:text-base leading-relaxed">
              I welcome inquiries from corporate recruiters, business leaders, academic colleagues, and prospective partners.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <NavLink
                to="/contact"
                className="px-6 py-3 text-xs sm:text-sm uppercase tracking-widest font-semibold bg-gold text-navy rounded hover:bg-gold-hover transition-colors shadow-subtle flex items-center space-x-2"
              >
                <span>Let's Connect</span>
                <ArrowRight className="w-4 h-4" />
              </NavLink>
              <a
                href={profileData.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-xs sm:text-sm uppercase tracking-widest font-medium bg-navy-surface text-ivory hover:text-gold rounded border border-navy-border hover:border-gold/40 transition-colors flex items-center space-x-2"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
