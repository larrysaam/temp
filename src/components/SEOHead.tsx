import React from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
}

const defaultTitle = 'Research Whoa';
const defaultDescription = 'Comprehensive academic collaboration platform for students, researchers, and research aids.';

const SEOHead: React.FC<SEOHeadProps> = ({ title, description }) => {
  React.useEffect(() => {
    document.title = title ? `${title} | ${defaultTitle}` : defaultTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description ?? defaultDescription);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = description ?? defaultDescription;
      document.head.appendChild(meta);
    }
  }, [title, description]);

  return null; // This component only manages head tags
};

export default SEOHead;
