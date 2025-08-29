import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  reactjs,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  nestjs,
  nextjs,
  sql,
  airbnbClone,
  nuerPay,
  whatsappQuick,
  laravel,
  brik,
  pasarnow,
  bukadigital,
  redis,
  imhaf,
  shoppingHub,
  tvFlix,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Front-end Engineer",
    icon: mobile,
  },
  {
    title: "Back-end Engineer",
    icon: backend,
  },
  {
    title: "Optimization",
    icon: creator,
  },
];

const technologies = [
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next JS",
    icon: nextjs,
  },
  {
    name: "Laravel",
    icon: laravel,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "SQL",
    icon: sql,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "redis",
    icon: redis,
  }
];

const experiences = [
  {
    title: "Web Developer",
    company_name: "Bukadigital Indonesia",
    icon: bukadigital,
    iconBg: "#383E56",
    date: "Maret 2025 - Agustus 2025",
    points: [
      "Developed web projects for clients using Laravel, Blade, and Inertia React.",
      "Built and integrated complex features such as booking systems, interactive forms, and admin dashboards.",
      "Improved client website speed scores and SEO rankings.",
      "Optimized WordPress website speed, SEO, and security to improve performance.",
      "Handled bug fixes and other technical issues on client websites."
    ],
  },
  {
    title: "IT Team",
    company_name: "Bukadigital Indonesia",
    icon: bukadigital,
    iconBg: "#383E56",
    date: "Januari 2025 - Maret 2025",
    points: [
      "Developed web projects for clients using Laravel, Blade, and Inertia React.",
      "Built and integrated complex features such as booking systems, interactive forms, and admin dashboards.",
      "Improved client website speed scores and SEO rankings.",
    ],
  },
  {
    title: "Freelance",
    company_name: "",
    iconBg: "#383E56",
    date: "September 2024 - Current",
    points: [
      "Developed various types of websites for clients using React.js, Laravel, and WordPress.",
      "MActively communicated with clients to understand project requirements and provide effective technical solutions.",
      "Delivered each project effectively and on time according to agreed-upon deadlines.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Web Topup Game Online",
    description:
      "A web application that automates the game top-up process and processes transactions in real time. This system is directly integrated with game providers' APIs and payment gateways to ensure fast, secure, and efficient transactions, providing a seamless user experience without manual intervention.",
    tags: [
      {
        name: "Laravel",
        color: "blue-text-gradient",
      },
      {
        name: "Redis",
        color: "green-text-gradient",
      },
      {
        name: "MySQL",
        color: "pink-text-gradient",
      },
      {
        name: "API",
        color: "blue-text-gradient",
      },
    ],
    image: imhaf,
    demoUrl:
      "https://imhaf.online",
    // source_code_link: "https://github.com/",
  },
  {
    name: "Shopping Hub",
    description:
      "A modern e-commerce platform focused on an intuitive and dynamic user experience. The application is built entirely on the front-end, with key features such as product navigation, search, and an interactive shopping cart operated through global state management. This project demonstrates expertise in building complex and structured user interfaces using reusable components.",
    tags: [
      {
        name: "React JS",
        color: "blue-text-gradient",
      },
      {
        name: "Redux Toolkit",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "pink-text-gradient",
      },
    ],
    image: shoppingHub,
    demoUrl:
      "https://shopping-hub-tau.vercel.app/",
  },
  {
    name: "Tv Flix",
    description: "A dynamic web platform for exploring movies and TV shows built with a focus on a smooth and intuitive user experience. The application efficiently retrieves and displays data from external APIs, allowing users to easily search, browse, and discover content. This project demonstrates expertise in API integration and responsive interface design.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "green-text-gradient",
      },
      {
        name: "APIIntegration",
        color: "pink-text-gradient",
      },
    ],
    image: tvFlix,
    demoUrl: "https://tvflix-git-master-fahmi-aksan-nugrohos-projects.vercel.app/",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.5,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  containerVariants,
  itemVariants,
};
