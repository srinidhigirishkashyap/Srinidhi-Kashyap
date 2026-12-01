import React from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  badge,
}) => {
  return (
    <section className="bg-navy text-ivory py-16 md:py-20 border-b border-navy-border relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-navy-surface/40 to-transparent pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-gold text-xs font-semibold tracking-widest uppercase py-1 px-2.5 rounded bg-navy-surface border border-gold/30">
              {eyebrow}
            </span>
            {badge && (
              <span className="text-slate-light text-xs font-medium tracking-wide">
                • {badge}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-ivory tracking-tight leading-tight mb-5">
            {title}
          </h1>

          <div className="w-16 h-0.5 bg-gold mb-6" />

          <p className="text-lg text-ivory/80 font-sans leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
};
