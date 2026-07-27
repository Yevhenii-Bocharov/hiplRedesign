export interface PortfolioItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  summary: string;
  picLink: string;
  gallery?: string[];
  link: string;
  technologies: string[];
  completed?: boolean;
  status?: string;
  role?: string;
  timeline?: string;
  challenge?: string;
  outcome?: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    slug: "project-andesign",
    title: "Project AnDesign",
    summary:
      "A responsive website for a construction design agency that showcases completed projects and turns visitors into qualified leads.",
    description:
      "Project AnDesign needed a digital presence that matched the quality of their construction work. We built a fully responsive website that organizes their completed projects into a browsable portfolio, clearly outlines their service offerings, and pairs everything with contact and quote-request forms designed to convert visitors into inquiries.",
    picLink:
      "https://images.unsplash.com/photo-1485083269755-a7b559a4fe5e?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "/images/project-andesign/home.jpg",
      "/images/project-andesign/portfolio.jpg",
      "/images/project-andesign/quote-form.jpg",
    ],
    link: "https://projectandesign.ca/",
    technologies: [
      "React",
      "TypeScript",
      "SCSS",
      "CSS",
      "JavaScript",
      "JSON",
      "Figma",
    ],
    completed: true,
    status: "Completed",
    role: "Design, development, responsive layout, contact form integration",
    timeline: "6 weeks",
    challenge:
      "Construction brands live and die by trust. The challenge was translating a hands-on, project-based business into a clean digital experience that felt credible at a glance — without burying the work that actually proves it.",
    outcome:
      "We delivered a polished, mobile-friendly website that lets Project AnDesign present their portfolio with confidence and capture leads through a streamlined contact flow, replacing what had previously been word-of-mouth-only outreach.",
  },
  {
    id: 2,
    slug: "kaza-health-n-beauty",
    title: "Kaza Health n Beauty",
    summary:
      "A polished salon website that communicates services, pricing, and location clearly, with strong usability on mobile.",
    description:
      "Kaza Health n Beauty needed a website that could do the heavy lifting of bringing in new clients — clear service breakdowns, transparent pricing, and easy-to-find location details. We delivered a sleek, mobile-first site that presents the salon's full offering at a glance and makes booking or reaching out feel effortless.",
    picLink:
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "/images/kaza-health-n-beauty/home.jpg",
      "/images/kaza-health-n-beauty/services.jpg",
      "/images/kaza-health-n-beauty/mobile.jpg",
    ],
    link: "https://kazahealthnbeauty.netlify.app/",
    technologies: [
      "React",
      "TypeScript",
      "SCSS",
      "CSS",
      "JavaScript",
      "JSON",
      "Figma",
    ],
    completed: true,
    status: "Completed",
    role: "UI design, responsive site build, service presentation, booking CTA",
    timeline: "5 weeks",
    challenge:
      "The goal was an elegant, premium-feeling salon theme that never sacrifices clarity — clients needed to scan services and pricing in seconds, not hunt for them.",
    outcome:
      "The refreshed site improved Kaza's online presence and simplified the path from first visit to booked appointment, giving the salon a digital front door that matches the quality of the in-chair experience.",
  },
  {
    id: 3,
    slug: "art-blooms",
    title: "Art Blooms",
    summary:
      "A playful arts education website that simplifies class discovery and registration for parents and kids alike.",
    description:
      "Art Blooms offers painting classes for kids and needed a site that could simplify signups while showing off the creative energy of the school. We designed a bright, user-friendly experience that displays class details clearly, integrates registration and payment directly into the flow, and reflects the playful spirit of the brand.",
    picLink:
      "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "/images/art-blooms/home.jpg",
      "/images/art-blooms/classes.jpg",
      "/images/art-blooms/registration.jpg",
    ],
    link: "https://artblooms.club/",
    technologies: [
      "React",
      "TypeScript",
      "SCSS",
      "SquareSpace",
      "CSS",
      "JavaScript",
      "JSON",
      "Figma",
    ],
    completed: true,
    status: "Completed",
    role: "Brand-aligned design, mobile-first content layout, registration flow",
    timeline: "4 weeks",
    challenge:
      "The site needed to feel cheerful and kid-friendly for the browsing experience, while staying fully clear and organized for the parents actually making the decision and paying for classes.",
    outcome:
      "The finished site makes program details easy to understand at a glance and has measurably improved signup conversion, giving Art Blooms a registration process that runs itself.",
  },
  {
    id: 4,
    slug: "svs-top-tax",
    title: "SVS Top Tax",
    summary:
      "An ongoing partnership improving and maintaining a professional tax services website.",
    description:
      "SVS Top Tax came to us with an existing website that needed structural and visual improvements rather than a full rebuild. We've supported them with new service pages, layout and responsiveness fixes, and ongoing maintenance to keep the site fast, current, and functioning properly across devices.",
    picLink:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "/images/svs-top-tax/home.jpg",
      "/images/svs-top-tax/services.jpg",
    ],
    link: "https://svstoptax.com/en/",
    technologies: ["WordPress", "PHP", "MySQL", "Bluehost", "Figma"],
    completed: true,
    status: "Ongoing support",
    role: "Website updates, responsive fixes, content restructure",
    timeline: "2 weeks initial refresh, ongoing support",
    challenge:
      "The work required respecting an established brand and existing client familiarity with the site, while quietly improving the experience underneath — new visitors and returning clients both needed to feel at home.",
    outcome:
      "The site now offers clearer service pages and a more reliable mobile presentation, with our team continuing to provide updates as SVS Top Tax's offerings evolve.",
  },
  {
    id: 5,
    slug: "pur-pros-360",
    title: "PurPros 360",
    summary:
      "A full Shopify storefront for a beauty product brand, built with polished collections and a checkout-ready foundation.",
    description:
      "PurPros 360 needed a complete Shopify store for their beauty and manicure product line. We handled the design and development end to end — organizing products into clear collections, configuring payment and shipping, and customizing the theme so the storefront matches their branding rather than looking like a template.",
    picLink:
      "https://images.unsplash.com/photo-1499313843378-eebdb187f629?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "/images/purpros-360/home.jpg",
      "/images/purpros-360/collection.jpg",
      "/images/purpros-360/product.jpg",
    ],
    link: "https://purepros360.com/",
    technologies: ["Shopify", "Liquid", "CSS", "SCSS", "JavaScript", "JSON"],
    completed: true,
    status: "Completed",
    role: "Shopify design, theme customization, product organization",
    timeline: "6 weeks",
    challenge:
      "With a large and growing product catalog, the challenge was building a storefront with strong visual hierarchy that stays easy for the client to manage without ongoing developer support.",
    outcome:
      "The result is a clean, conversion-focused store with intuitive navigation and a catalog structure that scales as PurPros 360 adds new products.",
  },
  {
    id: 6,
    slug: "bet-transport",
    title: "BET Transport",
    summary:
      "A logistics and fleet management platform built to give a growing transport company real-time visibility over its operations.",
    description:
      "BET Transport was managing dispatch, vehicle status, and delivery tracking across a patchwork of spreadsheets and phone calls. We designed and built a full-stack fleet management platform that centralizes fleet data, streamlines dispatch, and gives their team a live view of operations — replacing manual processes with a single source of truth.",
    picLink:
      "https://images.unsplash.com/photo-1618582948377-cd7eb0e8cb14?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://plus.unsplash.com/premium_photo-1781840745544-b54b4aee012a?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1781840745544-b54b4aee012a?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1781840745544-b54b4aee012a?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1485575301924-6891ef935dcd?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
    link: "https://bet-logistics.ca/",
    technologies: ["React", "Node.js", "PostgreSQL", "TypeScript", "Figma"],
    completed: true,
    status: "Live",
    role: "Full-stack development, UI/UX design, database architecture",
    timeline: "6 weeks",
    challenge:
      "The core challenge was making dense operational data — vehicle status, routes, delivery windows — genuinely usable at a glance for a non-technical team, on both desktop dispatch screens and drivers' phones in the field.",
    outcome:
      "BET Transport now runs day-to-day dispatch and fleet tracking through a single platform, cutting down on manual coordination and giving management real-time visibility they didn't have before.",
  },
  {
    id: 7,
    slug: "cafepop",
    title: "CafePop",
    summary:
      "A modern restaurant website in progress, built to highlight the menu and connect customers to delivery and contact options.",
    description:
      "CafePop is currently in development. We're designing and building a modern website that lets customers browse the menu, find contact and location details, and reach delivery platforms like Uber Eats — all in a fast, mobile-friendly experience aimed at bringing more people through the door and to the app.",
    picLink:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: ["/images/cafepop/home.jpg", "/images/cafepop/menu.jpg"],
    link: "https://www.cafepop.ca/",
    technologies: [
      "React",
      "TypeScript",
      "SCSS",
      "CSS",
      "JavaScript",
      "JSON",
      "Figma",
    ],
    completed: false,
    status: "In progress",
    role: "Website design and development, menu display, delivery integration planning",
    timeline: "Ongoing",
    challenge:
      "The site needs to feel warm and appetizing on first impression while making the practical stuff — hours, location, ordering — impossible to miss, especially for customers browsing on their phones between meals.",
    outcome:
      "Work is ongoing toward a modern restaurant site that balances strong visuals with the everyday utility customers actually need.",
  },
];
