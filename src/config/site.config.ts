/**
 * Single source of truth for client-specific site configuration.
 * Edit this file to customize branding, content, and behavior for each client.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  href: string;
  label?: string;
}

export interface BusinessHours {
  days: string;
  hours: string;
}

export interface Service {
  title: string;
  description: string;
  icon?: string;
  href?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  image?: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export type HomeSectionId =
  | 'Hero'
  | 'SocialProof'
  | 'Services'
  | 'About'
  | 'Gallery'
  | 'Testimonials'
  | 'FAQ'
  | 'Pricing'
  | 'CTA'
  | 'Contact'
  | 'FooterCTA'
  | 'Stats'
  | 'Process'
  | 'Team'
  | 'Map';

export interface SiteConfig {
  /** Brand identity */
  brand: {
    name: string;
    tagline: string;
    logo: string;
    logoDark?: string;
    favicon?: string;
  };

  /** Theme: CSS variable overrides (applied in global.css via data-theme or class) */
  theme: {
    fontHeading: string;
    fontBody: string;
    colorPrimary: string;
    colorPrimaryHover: string;
    colorAccent?: string;
  };

  /** Main navigation */
  nav: {
    links: NavLink[];
    ctaLabel?: string;
    ctaHref?: string;
  };

  /** Social links (footer + optional header) */
  socials: SocialLink[];

  /** Contact information */
  contact: {
    email: string;
    phone?: string;
    address?: string;
    businessHours?: BusinessHours[];
  };

  /** Primary call-to-action (used across sections) */
  primaryCTA: {
    label: string;
    href: string;
  };

  /** Services (for Services section + services page) */
  services: Service[];

  /** Testimonials */
  testimonials: Testimonial[];

  /** FAQs */
  faqs: FAQ[];

  /** Team (optional) */
  team?: TeamMember[];

  /** Process steps (optional) */
  process?: ProcessStep[];

  /** Stats (optional) */
  stats?: Stat[];

  /** Homepage: ordered list of section IDs to render */
  homeSections: HomeSectionId[];

  /** Section-level options (variants, enable/disable animation) */
  sections: {
    hero?: 'split' | 'simple';
    services?: 'grid' | 'list';
    testimonials?: 'cards' | 'marquee';
    cta?: 'banner' | 'split';
    animationsEnabled?: boolean;
  };

  /** SEO defaults */
  seo: {
    titleTemplate: string;
    defaultTitle: string;
    defaultDescription: string;
    siteUrl: string;
    ogImage: string;
    twitterHandle?: string;
  };
}

/** Demo preset: local service business (e.g. plumbing, HVAC, landscaping) */
export const siteConfig: SiteConfig = {
  brand: {
    name: 'Summit Services',
    tagline: 'Quality work. Trusted by your community.',
    logo: '/logo.svg',
    logoDark: '/logo-dark.svg',
    favicon: '/favicon.ico',
  },

  theme: {
    fontHeading: 'Sora, system-ui, sans-serif',
    fontBody: 'Inter, system-ui, sans-serif',
    colorPrimary: '#0f766e',
    colorPrimaryHover: '#0d9488',
    colorAccent: '#f59e0b',
  },

  nav: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    ctaLabel: 'Get a Quote',
    ctaHref: '/contact',
  },

  socials: [
    { platform: 'facebook', href: 'https://facebook.com', label: 'Facebook' },
    { platform: 'instagram', href: 'https://instagram.com', label: 'Instagram' },
    { platform: 'linkedin', href: 'https://linkedin.com', label: 'LinkedIn' },
  ],

  contact: {
    email: 'hello@summitservices.example',
    phone: '(555) 123-4567',
    address: '123 Main Street, Your City, ST 12345',
    businessHours: [
      { days: 'Mon – Fri', hours: '8:00 AM – 6:00 PM' },
      { days: 'Sat', hours: '9:00 AM – 2:00 PM' },
      { days: 'Sun', hours: 'Closed' },
    ],
  },

  primaryCTA: {
    label: 'Get a Free Quote',
    href: '/contact',
  },

  services: [
    {
      title: 'Installation & Repair',
      description: 'Professional installation and repair services you can count on. We show up on time and get the job done right.',
      icon: 'wrench',
      href: '/services#installation',
    },
    {
      title: 'Maintenance Plans',
      description: 'Regular maintenance keeps everything running smoothly. Choose a plan that fits your needs and budget.',
      icon: 'calendar',
      href: '/services#maintenance',
    },
    {
      title: 'Emergency Service',
      description: 'When you need help fast, we’re here. 24/7 emergency support for urgent issues.',
      icon: 'clock',
      href: '/services#emergency',
    },
  ],

  testimonials: [
    {
      quote: 'Outstanding service from start to finish. Professional, on time, and fair pricing. Will definitely use again.',
      author: 'Sarah M.',
      role: 'Homeowner',
    },
    {
      quote: 'We’ve been using them for years. They’re our go-to for all our property needs. Highly recommend.',
      author: 'James T.',
      role: 'Property Manager',
    },
    {
      quote: 'Finally, a company that does what they say they’ll do. No surprises, no upsells. Just great work.',
      author: 'Lisa K.',
      role: 'Local Business',
    },
  ],

  faqs: [
    {
      question: 'What areas do you serve?',
      answer: 'We serve the greater metro area and surrounding communities. Contact us with your address and we’ll confirm we can help.',
    },
    {
      question: 'Do you offer emergency service?',
      answer: 'Yes. We offer 24/7 emergency support for urgent issues. Call our main number and follow the prompts for emergencies.',
    },
    {
      question: 'How do I get a quote?',
      answer: 'Use our contact form, call us, or email. We’ll respond within one business day with a free, no-obligation quote.',
    },
    {
      question: 'Are you licensed and insured?',
      answer: 'Yes. We are fully licensed and carry comprehensive liability and workers’ compensation insurance.',
    },
  ],

  team: [
    { name: 'Alex Rivera', role: 'Owner & Lead Technician', bio: '20+ years in the industry.' },
    { name: 'Jordan Lee', role: 'Service Manager', bio: 'Ensures every job runs smoothly.' },
  ],

  process: [
    { step: 1, title: 'Contact Us', description: 'Reach out by phone, form, or email. We respond within one business day.' },
    { step: 2, title: 'Get a Quote', description: 'We assess your needs and provide a clear, upfront quote.' },
    { step: 3, title: 'Schedule Service', description: 'Pick a time that works for you. We show up on time.' },
    { step: 4, title: 'Quality Work', description: 'We complete the job to your satisfaction. Your peace of mind is our priority.' },
  ],

  stats: [
    { value: '15+', label: 'Years in Business' },
    { value: '2,500+', label: 'Happy Customers' },
    { value: '4.9', label: 'Average Rating' },
  ],

  homeSections: [
    'Hero',
    'SocialProof',
    'Services',
    'Gallery',
    'FAQ',
    'CTA',
    'Contact',
  ],

  sections: {
    hero: 'split',
    services: 'grid',
    testimonials: 'cards',
    cta: 'banner',
    animationsEnabled: true,
  },

  seo: {
    titleTemplate: '%s | Summit Services',
    defaultTitle: 'Summit Services – Quality Work, Trusted by Your Community',
    defaultDescription: 'Professional local services: installation, repair, maintenance, and 24/7 emergency support. Licensed, insured, and ready to help.',
    siteUrl: 'https://summitservices.example.com',
    ogImage: '/og-default.png',
    twitterHandle: '@summitservices',
  },
};

export default siteConfig;
