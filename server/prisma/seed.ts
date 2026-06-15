import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('nstudio123', salt);

  // 1. Create Default Users & Profiles
  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@nstudio.com' },
    update: {},
    create: {
      email: 'superadmin@nstudio.com',
      name: 'NStudio Super Admin',
      passwordHash,
      role: 'SUPER_ADMIN',
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: 'admin@nstudio.com' },
    update: {},
    create: {
      email: 'admin@nstudio.com',
      name: 'NStudio Administrator',
      passwordHash,
      role: 'ADMIN',
    },
  });

  const designer = await prisma.user.upsert({
    where: { email: 'designer@nstudio.com' },
    update: {},
    create: {
      email: 'designer@nstudio.com',
      name: 'Prajwal Shrestha',
      passwordHash,
      role: 'DESIGNER',
      employeeProfile: {
        create: {
          department: 'Creative Design',
          salary: 45000,
        },
      },
    },
  });

  const developer = await prisma.user.upsert({
    where: { email: 'developer@nstudio.com' },
    update: {},
    create: {
      email: 'developer@nstudio.com',
      name: 'Niraj Thapa',
      passwordHash,
      role: 'DEVELOPER',
      employeeProfile: {
        create: {
          department: 'Web Development',
          salary: 55000,
        },
      },
    },
  });

  const clientUser = await prisma.user.upsert({
    where: { email: 'client@nstudio.com' },
    update: {},
    create: {
      email: 'client@nstudio.com',
      name: 'Ram Karki',
      passwordHash,
      role: 'CLIENT',
      clientProfile: {
        create: {
          company: 'Karki Tech Solutions',
          phone: '+977-9851000000',
          address: 'Kathmandu, Nepal',
        },
      },
    },
  });

  console.log('Users created successfully.');

  // 2. Create Portfolio Items
  const portfolios = [
    {
      title: 'Vespera - Premium Brand Identity',
      description: 'A complete brand redesign for an eco-conscious luxury cosmetic label, featuring custom hand-lettered logomarks and sustainable packaging guidelines.',
      category: 'BRANDING',
      imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      caseStudy: JSON.stringify({
        client: 'Vespera Organics',
        duration: '4 Weeks',
        services: ['Brand Strategy', 'Logo Design', 'Packaging'],
        challenge: 'Vespera wanted to stand out in a crowded market while emphasizing zero-plastic footprint.',
        solution: 'Developed an elegant gold-and-green palette with organic typography and textured Kraft-paper finishes.',
      }),
    },
    {
      title: 'AeroBank Mobile App Interface',
      description: 'UX and UI overhaul for Nepal’s leading digital banking portal. We simplified transactions into a sleek 3-tap action pipeline.',
      category: 'UI_UX',
      imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
      caseStudy: JSON.stringify({
        client: 'AeroBank Ltd.',
        duration: '8 Weeks',
        services: ['UX Research', 'Figma Prototyping', 'UI Design'],
        challenge: 'High drop-off rates on load transfers and utility payments.',
        solution: 'Re-routed the dashboard hierarchy, adding customizable quick-access widgets and a unified search bar.',
      }),
    },
    {
      title: 'Himalayan Expeditions Web Platform',
      description: 'An interactive tour reservation portal featuring 3D route previews, real-time weather integration, and secure Stripe payment processing.',
      category: 'WEB_DEV',
      imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      caseStudy: JSON.stringify({
        client: 'Himalayan Expeditions Inc.',
        duration: '12 Weeks',
        services: ['Next.js App', 'REST API', 'Postgres Database'],
        challenge: 'Lagging page transitions and heavy image payloads resulting in high search bounce rates.',
        solution: 'Built with Next.js static site generation (SSG) and dynamic incremental regeneration (ISR), reducing load times from 4.2s to 0.8s.',
      }),
    },
  ];

  for (const item of portfolios) {
    await prisma.portfolioItem.create({
      data: item,
    });
  }

  console.log('Portfolio items created successfully.');

  // 3. Create Blog Posts
  const blogs = [
    {
      title: 'Why Premium Typography Defines Your Brand in 2026',
      slug: 'why-premium-typography-defines-your-brand-2026',
      content: 'Typography is not just selecting a nice font. It is the tone of voice of your digital experience. Apple-inspired clean styling leans heavily on geometric, balanced typefaces like Inter and Outfit to command trust and elegance. In this post, we explore how font weights, line spacing, and color contrast can raise your conversion rates by up to 24%.',
      coverImage: 'https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=800&q=80',
      category: 'Branding',
      published: true,
    },
    {
      title: 'Transitioning to Next.js App Router: Lessons Learned',
      slug: 'transitioning-to-nextjs-app-router-lessons-learned',
      content: 'Next.js App Router represents a shift in React application structure. Leveraging Server Components enables faster page load speeds, reduced client-side bundles, and integrated layout rendering. However, navigating issues with state management, client side hooks, and server actions can be tricky. Here is our engineering guide to standardizing Next.js structure.',
      coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      category: 'Development',
      published: true,
    },
  ];

  for (const post of blogs) {
    await prisma.blogPost.create({
      data: post,
    });
  }

  console.log('Blog posts created successfully.');

  // 4. Create Leads
  const leads = [
    {
      name: 'Sunita Pradhan',
      email: 'sunita@creativeinn.com',
      phone: '+977-9841223344',
      source: 'WEBSITE',
      status: 'NEW',
      notes: 'Interested in a full rebranding package and social media content creation.',
    },
    {
      name: 'John Doe',
      email: 'john@alphacorp.com',
      phone: '+1-555-0199',
      source: 'REFERRAL',
      status: 'CONTACTED',
      notes: 'Needs a high-performance e-commerce website using Next.js.',
    },
  ];

  for (const lead of leads) {
    await prisma.lead.create({
      data: lead,
    });
  }

  console.log('Leads created successfully.');
  console.log('Database seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
