import React, { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description?: string;
  canonicalPath?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description = 'Explore the professional portfolio of Srinidhi Girish Kashyap, featuring marketing strategy, business development, corporate partnerships, education, projects, and professional experience.',
  canonicalPath = '/',
}) => {
  useEffect(() => {
    // Update document title
    const fullTitle = `${title} | Srinidhi Girish Kashyap`;
    document.title = fullTitle;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    // Update og:title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', fullTitle);
    }

    // Update og:description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }

    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, [title, description, canonicalPath]);

  return null;
};
