export interface ApplicationArea {
  id: string;
  title: string;
  category: string;
  status: string;
  description: string;
}

export const STUDIO_EMAIL = 'horizonsoftpixel@gmail.com';
export const STUDIO_URL = 'https://horizonsoftpixel-bit.github.io/';

export const UPCOMING_APPLICATION_AREAS: ApplicationArea[] = [
  {
    id: 'saas-software',
    title: 'Web & SaaS Products',
    category: 'Software',
    status: 'In Development',
    description:
      'Focused web applications built for clear daily workflows, fast loading, and reliable cross-device use.',
  },
  {
    id: 'productivity-utilities',
    title: 'Productivity Utilities',
    category: 'Tools',
    status: 'In Planning',
    description:
      'Lightweight desktop and browser utilities designed to simplify planning, organization, and creative production.',
  },
  {
    id: 'custom-software',
    title: 'Bespoke Software Solutions',
    category: 'Engineering',
    status: 'Studio Capability',
    description:
      'Custom web applications, interactive browser tools, and tailored software built around practical user needs.',
  },
];
