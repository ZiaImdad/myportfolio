// All site copy lives here. Edit this file to change text, services, projects or contact details.
import ACN from "./assets/images/ACN1.png";
import IndigisafeWeb from "./assets/images/indigisafeWeb.png";
import Indigisafe from "./assets/images/indigisa.png";
import ShoalLakemob from "./assets/images/shoallae.png";
import ACNWeb from "./assets/images/ACNweb.png";
import TravelBest from "./assets/images/travelbest.png";
import Taskforge from "./assets/images/Taskforge.png";
import ZiaPhoto from "./assets/team/zia-imdad.jpg";
import IbrahimPhoto from "./assets/team/ibrahim-khan.jpg";

export const company = {
  name: "Zorvexa Technologies",
  short: "Zorvexa",
  email: "khan.ibrahim.ik10@gmail.com",
  phone: "+92 321 5088728",
  description:
    "Zorvexa Technologies is a software house building SaaS platforms, AI solutions, and web and mobile applications for companies in Canada and around the world.",
  // Leave a value empty ("") to hide that link.
  social: {
    linkedin: "https://www.linkedin.com/in/zia-imdad-096b86279",
    github: "",
    x: "",
  },
};

export const meta = {
  title: "Zorvexa Technologies — Software, AI & SaaS Engineering",
  description: company.description,
};

export const heroWords = [
  "SaaS platforms",
  "AI products",
  "web applications",
  "mobile apps",
];

export const services = [
  {
    id: "saas",
    title: "SaaS Product Development",
    short:
      "Multi-tenant platforms with subscriptions, roles, dashboards and the analytics your customers expect.",
    body:
      "We take SaaS products from idea to paying customers: product scoping, multi-tenant architecture, billing, admin tooling and the reporting layer. Everything is built to scale as your customer base grows.",
    points: [
      "Multi-tenant architecture",
      "Subscriptions & billing",
      "Role-based access",
      "Dashboards & reporting",
    ],
    tech: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
  },
  {
    id: "ai",
    title: "AI & Machine Learning Solutions",
    short:
      "Practical AI that ships: assistants, document intelligence, predictive models and workflow automation.",
    body:
      "We identify where AI creates measurable value in your business, then build it into production systems: LLM-powered assistants grounded in your data, document processing, forecasting and intelligent automation.",
    points: [
      "LLM assistants & chat",
      "Retrieval on your own data",
      "Predictive analytics",
      "Process automation",
    ],
    tech: ["Python", "LLM APIs", "Vector search", "FastAPI"],
  },
  {
    id: "web",
    title: "Web Application Development",
    short:
      "Fast, secure, SEO-ready web applications and portals built with modern React and Next.js.",
    body:
      "From customer portals to internal tools, we build web applications that load fast, rank well and stay maintainable, with clean architecture and well-documented APIs underneath.",
    points: [
      "Customer & member portals",
      "Internal business tools",
      "API design & integration",
      "Performance & SEO",
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js"],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    short:
      "Cross-platform iOS and Android apps with native feel, offline support and push notifications.",
    body:
      "We design and build mobile apps with React Native: one codebase, native performance on iOS and Android, and a release process that takes you through the App Store and Google Play.",
    points: [
      "iOS & Android from one codebase",
      "Push notifications & alerts",
      "Offline-first data",
      "Store submission & releases",
    ],
    tech: ["React Native", "TypeScript", "Firebase", "Expo"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps Engineering",
    short:
      "Infrastructure, CI/CD and monitoring that keep your product available, secure and cost-efficient.",
    body:
      "We set up the foundations that let teams ship safely: cloud infrastructure, automated pipelines, environment management, observability and security hardening.",
    points: [
      "Cloud architecture",
      "CI/CD pipelines",
      "Monitoring & alerting",
      "Security hardening",
    ],
    tech: ["AWS", "Docker", "GitHub Actions", "Vercel"],
  },
  {
    id: "design",
    title: "UI/UX & Product Design",
    short:
      "Research-led interface design and design systems that make complex products simple to use.",
    body:
      "Good software starts with clear thinking. We map user journeys, prototype quickly and deliver design systems your engineers can build from directly.",
    points: [
      "User journeys & flows",
      "Interactive prototypes",
      "Design systems",
      "Accessibility (WCAG)",
    ],
    tech: ["Figma", "Prototyping", "Design tokens", "Usability testing"],
  },
];

export const work = [
  {
    title: "Ahtahkakoop Cree Nation App",
    category: "Mobile",
    sector: "Community & public sector",
    img: ACN,
    summary:
      "A community communication app with event calendars, news, emergency alerts and direct messaging, keeping members connected wherever they are.",
    link: "https://play.google.com/store/apps/details?id=com.ahtahkakoop.creeapp",
    featured: true,
  },
  {
    title: "IndigiSafe Web Portal",
    category: "Web",
    sector: "Health & community services",
    img: IndigisafeWeb,
    summary:
      "A secure portal giving Indigenous communities access to health resources, cultural information and community services, responsive on every device.",
    link: "https://indigisafe2025.ca/",
    featured: true,
  },
  {
    title: "TaskForge",
    category: "SaaS",
    sector: "Productivity",
    img: Taskforge,
    summary:
      "A productivity SaaS for attendance management and daily task tracking, with real-time monitoring, detailed reporting and team dashboards.",
    link: "http://timetrackiq.com",
    featured: true,
  },
  {
    title: "Shoal Lake Cree Nation App",
    category: "Mobile",
    sector: "Culture & language",
    img: ShoalLakemob,
    summary:
      "A mobile app preserving and sharing cultural knowledge: language resources, traditional stories and community announcements.",
    link: "https://play.google.com/store/apps/details?id=com.shoallakenation",
  },
  {
    title: "ACN Member Portal",
    category: "Web",
    sector: "Community & public sector",
    img: ACNWeb,
    summary:
      "A secure, member-only web portal with authentication, giving community members access to exclusive documents, resources and services.",
    link: "https://nomadlink.ca/acn/login",
  },
  {
    title: "IndigiSafe Mobile",
    category: "Mobile",
    sector: "Health & community services",
    img: Indigisafe,
    summary:
      "The companion app to the IndigiSafe portal, putting safety resources, health information and support services in people's pockets.",
    link: "https://play.google.com/store/apps/details?id=com.indigisafe",
  },
  {
    title: "Travel Best Bets",
    category: "Web",
    sector: "Travel & hospitality",
    img: TravelBest,
    summary:
      "A travel booking platform with package deals, hotel reservations and activity bookings, with responsive design and seamless payments.",
    link: "https://www.travelbestbets.com/",
  },
];

export const process = [
  {
    title: "Discover",
    text:
      "We get to know your business, users and constraints, then agree on scope, architecture and a delivery plan you can hold us to.",
  },
  {
    title: "Design",
    text:
      "User flows, interactive prototypes and a design system, validated with you before a line of production code is written.",
  },
  {
    title: "Engineer",
    text:
      "Two-week sprints with working demos, code reviews and automated tests. You see progress every week, not at the end.",
  },
  {
    title: "Launch & scale",
    text:
      "Production release, monitoring and handover, followed by ongoing support and iteration as your product grows.",
  },
];

export const aiCapabilities = [
  {
    title: "AI assistants",
    text: "Chat and voice assistants grounded in your documents, products and policies.",
  },
  {
    title: "Document intelligence",
    text: "Extract, classify and summarise invoices, contracts and forms automatically.",
  },
  {
    title: "Predictive analytics",
    text: "Forecast demand, churn and risk from the data you already collect.",
  },
  {
    title: "Workflow automation",
    text: "Connect your tools and let AI handle the repetitive steps between them.",
  },
];

export const engagement = [
  {
    title: "Fixed-scope project",
    text:
      "A defined product or feature set, delivered against an agreed timeline and budget. Best for MVPs and well-understood builds.",
  },
  {
    title: "Dedicated team",
    text:
      "A cross-functional Zorvexa team working as an extension of yours: engineers, designer and a delivery lead.",
  },
  {
    title: "Product partnership",
    text:
      "Ongoing development, maintenance and improvement on a monthly basis, for products that keep evolving.",
  },
];

export const principles = [
  {
    title: "Senior-led delivery",
    text: "Experienced engineers lead every project, from the first call to production.",
  },
  {
    title: "Weekly visibility",
    text: "Working demos and clear progress updates every week. No black boxes.",
  },
  {
    title: "You own everything",
    text: "Full ownership of code, designs and infrastructure, documented and handed over.",
  },
  {
    title: "Built to last",
    text: "Clean architecture, automated tests and security practices from day one.",
  },
];

// Leadership shown on the About page. Leave linkedin empty ("") to hide the link.
export const team = [
  {
    name: "Zia Imdad",
    role: "Founder & CEO",
    photo: ZiaPhoto,
    bio:
      "Zia leads Zorvexa's technology and delivery. A full-stack engineer specialising in React, Next.js, React Native, Node.js and Python, Zia has built web portals and mobile apps for community, health, travel and productivity clients.",
    linkedin: "https://www.linkedin.com/in/zia-imdad-096b86279",
  },
  {
    name: "Muhammad Ibrahim Khan",
    role: "Co-Founder & Sales Manager",
    photo: IbrahimPhoto,
    bio:
      "Ibrahim leads client partnerships and sales, working with businesses in Canada and internationally to shape projects from the first conversation to a clear, signed proposal.",
    linkedin: "",
  },
];

export const industries = [
  "Healthcare",
  "Public sector & communities",
  "Travel & hospitality",
  "Productivity & HR",
  "Fintech",
  "Retail & e-commerce",
  "Education",
  "Logistics",
];

export const stack = [
  "React",
  "Next.js",
  "React Native",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Firebase",
  "LLM APIs",
];

// EmailJS: replace these with your real IDs from emailjs.com to send the contact form directly.
// While they are placeholders, the form opens the visitor's email app instead.
export const contactConfig = {
  YOUR_SERVICE_ID: "service_id",
  YOUR_TEMPLATE_ID: "template_id",
  YOUR_USER_ID: "user_id",
};

export const budgets = [
  "Under $10k",
  "$10k – $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k+",
  "Not sure yet",
];
