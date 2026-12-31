export type Project = {
  title: string
  slug: string
  url?: string
  description?: string
  technologies?: string[]
  year?: string
  role?: string
  category?: string
  /** Real capture of the live site, in /public/projects */
  image?: string
  /** Longer case-study copy */
  overview?: string
  focus?: string
  outcome?: string
  highlights?: string[]
}

export const projects: Project[] = [
  {
    title: 'Mangal Weds',
    slug: 'mangal-weds',
    image: '/projects/mangal-weds.webp',
    url: 'https://www.mangalweds.in/',
    description: 'My own business: animated digital invitations for weddings, engagements and baby showers, ordered and shared entirely on WhatsApp.',
    overview: 'Mangal Weds is my own product. Families pick an animated invitation, order it on WhatsApp and share one link with every guest. I own it end to end: design, development, client management and delivery.',
    role: 'Owner: product, development and client management',
    category: 'My own business',
    focus: 'Animated digital invitation cards',
    highlights: [
      'Created 23 animated invitation designs, each with a live demo to try before ordering.',
      'Built WhatsApp replies, live countdowns, event maps, photos and music into the invitations.',
      'Manage every client personally, from the first message to the finished invitation.'
    ]
  },
  {
    title: 'Client Portal',
    slug: 'client-portal',
    url: 'https://client-portal.nuvano.qzz.io/events/setup/custom/venue',
    description: 'Independent 3D venue builder where clients design a space, place furniture, and receive an instant quote for the layout.',
    technologies: ['Three.js', 'React', 'TypeScript', 'Node.js'],
    year: '2025',
    role: 'Independent full-stack product',
    category: '3D Product Experience',
    highlights: [
      'Built a 3D venue canvas so clients can shape rooms in real time.',
      'Enabled furniture placement, layout review, and quote generation.',
      'Delivered the full product independently across frontend, 3D, and Node APIs.'
    ]
  },
  {
    title: 'ServiRx',
    slug: 'servirx',
    image: '/projects/servirx.webp',
    overview: 'ServiRx is a healthcare operations platform where inventory, pharmacy workflows, and management visibility all need to feel reliable and fast. The product focuses on clarity and confidence for people handling daily, service-critical tasks.',
    focus: 'Pharmacy operations product UX',
    outcome: 'Better task flow and operational clarity',
    url: 'https://www.servirx.com/',
    description: 'Pharmacy SaaS product with operational dashboards, inventory workflows, and healthcare-focused interfaces built for clarity and efficiency.',
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Inventory UX'],
    year: '2025',
    role: 'Full-stack delivery & feature work',
    category: 'Healthcare SaaS',
    highlights: [
      'Worked on healthcare-oriented operational interfaces and workflows.',
      'Improved visibility for stock and process-tracking features.',
      'Delivered a cleaner, more efficient system experience for end users.'
    ]
  },
  {
    title: 'Nuvano',
    slug: 'nuvano',
    image: '/projects/nuvano.webp',
    overview: 'Nuvano centers on team operations and workforce coordination, where clean dashboards and transparent workflows matter most. The work focused on making operational activity easier to understand and act on.',
    focus: 'Operational UX and dashboards',
    outcome: 'Simpler visibility for teams and managers',
    url: 'https://nuvano.io/',
    description: 'Workforce operations platform helping teams improve scheduling visibility, task coordination, and operational workflows across daily activities.',
    technologies: ['React', 'Dashboards', 'Workflow UX', 'API Integration'],
    year: '2025',
    role: 'Product-focused frontend development',
    category: 'Operations Platform',
    highlights: [
      'Designed operational dashboards that simplify day-to-day workflow visibility.',
      'Created user-friendly interfaces for team coordination and task management.',
      'Improved product clarity for core workforce operations.'
    ]
  },
  {
    title: 'Magma OPD',
    slug: 'magma-opd',
    image: '/projects/magma-opd.webp',
    url: 'https://www.magmaopd.in/',
    description: 'Online insurance management system designed for policies, user management, payment tracking, and operational efficiency.',
    technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    year: '2024',
    role: 'Full-stack product development',
    category: 'Insurance Platform',
    highlights: [
      'Built an admin panel to manage policies, users, and payments efficiently.',
      'Developed backend APIs for seamless data management and system operations.',
      'Integrated Razorpay for secure insurance premium collection.'
    ]
  },
  {
    title: 'Inf Accounting',
    slug: 'inf-accounting',
    description: 'Financial accounting and CRM platform for client relationship management, billing, reporting, and accurate accounting workflows.',
    technologies: ['React', 'Node.js', 'MongoDB', 'REST API', 'CRM'],
    year: '2024',
    role: 'Frontend & backend implementation',
    category: 'Accounting CRM',
    highlights: [
      'Built a complete financial year-based data management experience.',
      'Implemented secure accounting flows with validation and role-based access.',
      'Supported reporting, billing, and custom client management features.'
    ]
  },
  {
    title: 'Hydropod',
    slug: 'hydropod',
    image: '/projects/hydropod.webp',
    url: 'https://hydropod.in/',
    description: 'Customized e-commerce storefront and product experience focused on better online performance, user experience, and mobile-ready shopping.',
    technologies: ['Shopify', 'HTML', 'CSS', 'JavaScript', 'UX Design'],
    year: '2024',
    role: 'E-commerce and storefront customization',
    category: 'E-commerce Experience',
    highlights: [
      'Customized Shopify themes for a more polished storefront experience.',
      'Improved product pages and performance to support better conversions.',
      'Focused on responsive design and a smoother mobile shopping journey.'
    ]
  }
]
