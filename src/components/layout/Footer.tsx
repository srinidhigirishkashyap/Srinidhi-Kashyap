import React from 'react';
import { NavLink } from 'react-router-dom';
import { Linkedin, Mail, MapPin, ArrowUpRight, Award, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-ivory/80 border-t border-navy-border print-hide">
      {/* Upper Footer: Value Proposition & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Identity & Positioning */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-navy-surface border border-gold/40 flex items-center justify-center text-gold font-serif font-bold text-lg">
                SK
              </div>
              <div>
                <h3 className="text-ivory font-serif font-semibold text-lg leading-snug">
                  Srinidhi Girish Kashyap
                </h3>
                <p className="text-gold text-xs font-medium tracking-wider uppercase">
                  Marketing & Strategy Professional
                </p>
              </div>
            </div>
            <p className="text-slate-light text-sm leading-relaxed">
              "Business. Strategy. Relationships. Impact."
            </p>
            <p className="text-slate-light text-xs leading-relaxed">
              Combining international business education with marketing strategy, corporate partnerships, and community social-impact initiatives.
            </p>
            <div className="pt-2 flex items-center space-x-4">
              <a
                href="https://www.linkedin.com/in/srinidhi-girish-kashyap/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-navy-surface border border-navy-border flex items-center justify-center text-gold hover:text-ivory hover:border-gold transition-colors focus:ring-2 focus:ring-gold"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:srinidhi.g.kashyap@gmail.com"
                className="w-9 h-9 rounded-full bg-navy-surface border border-navy-border flex items-center justify-center text-gold hover:text-ivory hover:border-gold transition-colors focus:ring-2 focus:ring-gold"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-ivory font-serif text-sm font-semibold tracking-wider uppercase mb-4 text-gold/90">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <NavLink to="/" className="hover:text-gold transition-colors">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="hover:text-gold transition-colors">
                  About Me
                </NavLink>
              </li>
              <li>
                <NavLink to="/experience" className="hover:text-gold transition-colors">
                  Professional Experience
                </NavLink>
              </li>
              <li>
                <NavLink to="/projects" className="hover:text-gold transition-colors">
                  Projects & Initiatives
                </NavLink>
              </li>
              <li>
                <NavLink to="/team-hasiru" className="hover:text-gold transition-colors">
                  Team Hasiru
                </NavLink>
              </li>
              <li>
                <NavLink to="/education" className="hover:text-gold transition-colors">
                  Education & Credentials
                </NavLink>
              </li>
              <li>
                <NavLink to="/skills" className="hover:text-gold transition-colors">
                  Skills & Languages
                </NavLink>
              </li>
              <li>
                <NavLink to="/resume" className="hover:text-gold transition-colors">
                  Resume & Qualifications
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Institutional Affiliations */}
          <div>
            <h4 className="text-ivory font-serif text-sm font-semibold tracking-wider uppercase mb-4 text-gold/90">
              Institutional Context
            </h4>
            <ul className="space-y-3 text-sm text-slate-light">
              <li className="flex items-start space-x-2">
                <Award className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-ivory font-medium block">PES University</span>
                  <span className="text-xs block">MBA in Marketing (2026–Present)</span>
                  <span className="text-xs block">BBA in Int'l Business (2023–2026)</span>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-ivory font-medium block">Team Hasiru</span>
                  <span className="text-xs block">Corporate Partnerships Taskforce</span>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-ivory font-medium block">Trident Infosol</span>
                  <span className="text-xs block">Sales & Marketing Intern</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div>
            <h4 className="text-ivory font-serif text-sm font-semibold tracking-wider uppercase mb-4 text-gold/90">
              Get in Touch
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3 text-slate-light">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>Bengaluru, Karnataka, India</span>
              </div>
              <div className="flex items-start space-x-3 text-slate-light">
                <Mail className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:srinidhi.g.kashyap@gmail.com"
                  className="hover:text-gold transition-colors break-all"
                >
                  srinidhi.g.kashyap@gmail.com
                </a>
              </div>
              <div className="pt-3">
                <NavLink
                  to="/contact"
                  className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-widest font-semibold text-gold hover:text-ivory transition-colors group"
                >
                  <span>Open Contact Form</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Transparency */}
      <div className="border-t border-navy-border/60 py-6 text-xs text-slate-muted bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} Srinidhi Girish Kashyap. All rights reserved.</p>
          <div className="flex items-center space-x-6 text-[11px]">
            <span>Verified Information Portfolio</span>
            <span>•</span>
            <span>Designed for Corporate Recruiter & Partner Review</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
