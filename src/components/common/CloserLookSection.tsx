import React from 'react';
import { NavLink } from 'react-router-dom';
import { Briefcase, GraduationCap, MessageSquare, ArrowUpRight } from 'lucide-react';

interface CloserLookCard {
  id: string;
  title: string;
  description: string;
  link: string;
  icon: React.ReactNode;
  badge: string;
}

export const CloserLookSection: React.FC = () => {
  const cards: CloserLookCard[] = [
    {
      id: 'experience',
      title: 'Professional Experience',
      description:
        'Explore my internships, corporate partnerships, and professional growth.',
      link: '/experience',
      icon: <Briefcase className="w-5 h-5 text-gold" />,
      badge: 'Team Hasiru • Trident • Hitachi',
    },
    {
      id: 'education',
      title: 'Education & Skills',
      description:
        'Discover my academic background, professional skills, and areas of interest.',
      link: '/education',
      icon: <GraduationCap className="w-5 h-5 text-gold" />,
      badge: 'PES University • MBA & BBA',
    },
    {
      id: 'contact',
      title: "Let's Connect",
      description:
        "Have an opportunity or idea to discuss? I'd be happy to connect.",
      link: '/contact',
      icon: <MessageSquare className="w-5 h-5 text-gold" />,
      badge: 'Bengaluru, India • Inquiries',
    },
  ];

  return (
    <section
      id="closer-look-section"
      data-testid="closer-look-section"
      className="py-20 bg-ivory-soft border-y border-gold/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block mb-2">
            Overview &amp; Pathways
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy tracking-tight">
            A few ways to get to know me.
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-4 mb-4" />
          <p className="text-slate-muted text-sm sm:text-base">
            Select a pathway below to explore my background, credentials, and areas of collaborative interest.
          </p>
        </div>

        {/* 
          CRITICAL DESIGN REQUIREMENT:
          Desktop: Exactly 3 equal-width columns using grid-template-columns: repeat(3, minmax(0, 1fr))
          Tablet: 2-column balanced grid
          Mobile: Single column vertical stack
        */}
        <div
          data-testid="closer-look-grid"
          className="closer-look-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {cards.map((card) => (
            <NavLink
              key={card.id}
              id={`closer-look-card-${card.id}`}
              data-testid={`closer-look-card-${card.id}`}
              to={card.link}
              className="closer-look-card group block relative bg-ivory rounded-lg border border-slate-muted/20 hover:border-gold/60 p-7 sm:p-8 transition-all duration-300 hover:shadow-card hover:-translate-y-1 flex flex-col justify-between h-full focus:outline-none focus:ring-2 focus:ring-gold"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-gold/40 to-transparent group-hover:via-gold transition-colors" />

              <div>
                {/* Header Row: Icon & Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-lg bg-navy flex items-center justify-center shadow-subtle group-hover:scale-105 transition-transform">
                    {card.icon}
                  </div>
                  <span className="text-[11px] font-medium tracking-wide uppercase text-slate-muted bg-ivory-dark/60 px-2.5 py-1 rounded border border-slate-muted/15">
                    {card.badge}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-xl font-serif font-bold text-navy group-hover:text-gold-dark transition-colors mb-3 leading-snug">
                  {card.title}
                </h3>

                {/* Card Description */}
                <p className="text-slate-muted text-sm leading-relaxed mb-6">
                  {card.description}
                </p>
              </div>

              {/* Bottom Action Row */}
              <div className="pt-4 border-t border-slate-muted/15 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-navy group-hover:text-gold-dark">
                <span>Explore Details</span>
                <div className="w-7 h-7 rounded-full bg-navy/5 group-hover:bg-gold group-hover:text-navy flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </section>
  );
};
