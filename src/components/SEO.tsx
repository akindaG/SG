import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

const defaultSEO = {
  title: 'SnowGrowth - Transform Your Digital Presence with 3D Marketing',
  description: 'Leading 3D marketing agency specializing in immersive digital experiences, brand development, and cutting-edge web solutions. Transform your business with SnowGrowth.',
  keywords: '3D marketing, digital marketing agency, brand development, web development, immersive experiences, marketing automation, creative agency, digital transformation',
  image: 'https://snowgrowth.com/og-image.jpg',
  url: 'https://snowgrowth.com',
  type: 'website' as const,
  author: 'SnowGrowth Team'
};

export function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  author,
  publishedTime,
  modifiedTime
}: SEOProps) {
  const seo = {
    title: title ? `${title} | SnowGrowth` : defaultSEO.title,
    description: description || defaultSEO.description,
    keywords: keywords || defaultSEO.keywords,
    image: image || defaultSEO.image,
    url: url || defaultSEO.url,
    type,
    author: author || defaultSEO.author
  };

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SnowGrowth',
    description: seo.description,
    url: seo.url,
    logo: `${seo.url}/logo.png`,
    sameAs: [
      'https://linkedin.com/company/snowgrowth',
      'https://twitter.com/snowgrowth',
      'https://instagram.com/snowgrowth'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-123-4567',
      contactType: 'customer service',
      email: 'hello@snowgrowth.com'
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Innovation Drive',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94105',
      addressCountry: 'US'
    },
    foundingDate: '2018',
    numberOfEmployees: '25-50',
    industry: 'Digital Marketing',
    services: [
      'Digital Strategy',
      'Brand Development', 
      'Web Development',
      'Mobile App Development',
      'Marketing Automation',
      '3D Experiences'
    ]
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords} />
      <meta name="author" content={seo.author} />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="language" content="English" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={seo.url} />
      
      {/* Open Graph Tags */}
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:type" content={seo.type} />
      <meta property="og:site_name" content="SnowGrowth" />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@snowgrowth" />
      <meta name="twitter:creator" content="@snowgrowth" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
      
      {/* Article specific tags */}
      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === 'article' && author && (
        <meta property="article:author" content={author} />
      )}
      
      {/* Favicon and App Icons */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />
      <meta name="theme-color" content="#2563eb" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      
      {/* Performance and Security */}
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="format-detection" content="telephone=no" />
      <meta name="msapplication-TileColor" content="#2563eb" />
      <meta name="msapplication-config" content="/browserconfig.xml" />
    </Helmet>
  );
}

// Page-specific SEO components
export function HomeSEO() {
  return (
    <SEO
      title="Transform Your Digital Presence with 3D Marketing"
      description="Leading 3D marketing agency specializing in immersive digital experiences, brand development, and cutting-edge web solutions. Transform your business with SnowGrowth."
      keywords="3D marketing agency, digital transformation, immersive experiences, brand development, web development, marketing automation"
    />
  );
}

export function ServicesSEO() {
  return (
    <SEO
      title="Our Services - Digital Marketing & 3D Solutions"
      description="Comprehensive digital marketing services including 3D experiences, brand development, web development, mobile apps, and marketing automation. Get a free consultation."
      keywords="digital marketing services, 3D marketing, brand development, web development, mobile app development, marketing automation, creative agency"
    />
  );
}

export function PortfolioSEO() {
  return (
    <SEO
      title="Our Portfolio - Award-Winning Marketing Projects"
      description="Explore our portfolio of successful 3D marketing campaigns, brand transformations, and digital projects. See how we've helped 150+ clients achieve extraordinary growth."
      keywords="marketing portfolio, 3D marketing campaigns, brand transformation, digital marketing case studies, successful marketing projects"
    />
  );
}

export function AboutSEO() {
  return (
    <SEO
      title="About SnowGrowth - Leading 3D Marketing Agency"
      description="Meet the team behind SnowGrowth's innovative 3D marketing solutions. Learn about our mission, values, and journey to becoming the industry leader in immersive marketing."
      keywords="about snowgrowth, 3D marketing team, marketing agency team, digital marketing experts, creative agency about"
    />
  );
}

export function ContactSEO() {
  return (
    <SEO
      title="Contact Us - Get Your Free Marketing Consultation"
      description="Ready to transform your business? Contact SnowGrowth for a free consultation. Call +1-555-123-4567 or visit our offices in San Francisco, New York, and London."
      keywords="contact snowgrowth, marketing consultation, digital marketing contact, 3D marketing agency contact, free consultation"
    />
  );
}
