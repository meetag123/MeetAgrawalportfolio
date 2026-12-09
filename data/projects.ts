export type Project = {
  title: string
  slug: string
  url?: string
  description?: string
  technologies?: string[]
  year?: string
  role?: string
  category?: string
  accent?: string
  highlights?: string[]
}

export const projects: Project[] = [
  {
    title: 'Client Portal',
    slug: 'client-portal',
    url: 'https://client-portal.nuvano.qzz.io/events/setup/custom/venue',
    description: 'Independent 3D venue builder where clients design a space, place furniture, and receive an instant quote for the layout.',
    technologies: ['Three.js', 'React', 'TypeScript', 'Node.js'],
    year: '2025',
    role: 'Independent full-stack product',
    category: '3D Product Experience',
    accent: 'from-sky-400/20 via-indigo-500/10 to-transparent',
    highlights: [
      'Built a 3D venue canvas so clients can shape rooms in real time.',
      'Enabled furniture placement, layout review, and quote generation.',
      'Delivered the full product independently across frontend, 3D, and Node APIs.'
    ]
  },
  {
    title: 'Maha Royal',
    slug: 'maha-royal',
    url: 'https://www.maharoyal.com/en',
    description: 'Premium agritech brand platform focused on sustainable agriculture, export business positioning, and a polished B2B digital presence.',
    technologies: ['Next.js', 'React', 'Responsive UI', 'Brand UX'],
    year: '2025',
    role: 'Frontend experience & product design implementation',
    category: 'Brand Experience',
    accent: 'from-yellow-400/25 via-yellow-300/10 to-transparent',
    highlights: [
      'Built a high-trust digital experience for a premium agritech brand.',
      'Focused on responsive layouts and clear business storytelling.',
      'Improved brand presentation for agriculture and export-focused growth.'
    ]
  },
  {
    title: 'Nuvano',
    slug: 'nuvano',
    url: 'https://nuvano.io/',
    description: 'Workforce operations platform helping teams improve scheduling visibility, task coordination, and operational workflows across daily activities.',
    technologies: ['React', 'Dashboards', 'Workflow UX', 'API Integration'],
    year: '2025',
    role: 'Product-focused frontend development',
    category: 'Operations Platform',
    accent: 'from-cyan-400/20 via-sky-500/10 to-transparent',
    highlights: [
      'Designed operational dashboards that simplify day-to-day workflow visibility.',
      'Created user-friendly interfaces for team coordination and task management.',
      'Improved product clarity for core workforce operations.'
    ]
  },
  {
    title: 'ServiRx',
    slug: 'servirx',
    url: 'https://www.servirx.com/',
    description: 'Pharmacy SaaS product with operational dashboards, inventory workflows, and healthcare-focused interfaces built for clarity and efficiency.',
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Inventory UX'],
    year: '2025',
    role: 'Full-stack delivery & feature work',
    category: 'Healthcare SaaS',
    accent: 'from-emerald-400/20 via-green-500/10 to-transparent',
    highlights: [
      'Worked on healthcare-oriented operational interfaces and workflows.',
      'Improved visibility for stock and process-tracking features.',
      'Delivered a cleaner, more efficient system experience for end users.'
    ]
  },
  {
    title: 'Magma OPD',
    slug: 'magma-opd',
    url: 'https://www.magmaopd.in/',
    description: 'Online insurance management system designed for policies, user management, payment tracking, and operational efficiency.',
    technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    year: '2024',
    role: 'Full-stack product development',
    category: 'Insurance Platform',
    accent: 'from-violet-500/20 via-purple-500/10 to-transparent',
    highlights: [
      'Built an admin panel to manage policies, users, and payments efficiently.',
      'Developed backend APIs for seamless data management and system operations.',
      'Integrated Razorpay for secure insurance premium collection.'
    ]
  },
  {
    title: 'Inf Accounting',
    slug: 'inf-accounting',
    url: 'https://inf-accounting-frontend.vercel.app/login',
    description: 'Financial accounting and CRM platform for client relationship management, billing, reporting, and accurate accounting workflows.',
    technologies: ['React', 'Node.js', 'MongoDB', 'REST API', 'CRM'],
    year: '2024',
    role: 'Frontend & backend implementation',
    category: 'Accounting CRM',
    accent: 'from-rose-500/20 via-pink-500/10 to-transparent',
    highlights: [
      'Built a complete financial year-based data management experience.',
      'Implemented secure accounting flows with validation and role-based access.',
      'Supported reporting, billing, and custom client management features.'
    ]
  },
  {
    title: 'Hydropod',
    slug: 'hydropod',
    url: 'https://hydropod.in/',
    description: 'Customized e-commerce storefront and product experience focused on better online performance, user experience, and mobile-ready shopping.',
    technologies: ['Shopify', 'HTML', 'CSS', 'JavaScript', 'UX Design'],
    year: '2024',
    role: 'E-commerce and storefront customization',
    category: 'E-commerce Experience',
    accent: 'from-orange-400/20 via-amber-500/10 to-transparent',
    highlights: [
      'Customized Shopify themes for a more polished storefront experience.',
      'Improved product pages and performance to support better conversions.',
      'Focused on responsive design and a smoother mobile shopping journey.'
    ]
  }
]
