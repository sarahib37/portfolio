import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"
import { FaBrain, FaCss3, FaFigma, FaHtml5, FaJs, FaNodeJs, FaReact, FaUsers } from "react-icons/fa"
import { SiChakraui, SiExpress, SiNextdotjs, SiTailwindcss, SiTypescript } from "react-icons/si"
import { BiConversation } from 'react-icons/bi'
import { TbArrowsShuffle, TbPuzzle } from 'react-icons/tb'
import { AiOutlineClockCircle } from 'react-icons/ai'
import { MdOutlineDraw } from 'react-icons/md'
import {RiTeamLine} from 'react-icons/ri'
import {
  FaPython,
  FaPhp,
  FaDatabase,
  FaCode,
  FaWordpress,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa"

import {
  SiTypescript,
  SiNextdotjs,
  SiChakraui,
  SiFastapi,
  SiFirebase,
  SiSupabase,
  SiPostgresql,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
} from "react-icons/si"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const projects = [
  // FULL-STACK PROJECTS
  {
    num: "01",
    category: "fullstack",
    title: "NAVRADEMY",
    description: [
      "Designed and developed a full-stack e-learning platform enabling users to discover courses, create accounts, register for programmes, and access learning opportunities.",
      "Built responsive frontend pages for course discovery, course details, events, registration, and other platform features using Next.js, React, TypeScript, and Tailwind CSS.",
      "Implemented authentication and registration workflows with backend data management for users, courses, registrations, payments, events, affiliates, and coupon codes.",
      "Integrated Paystack to facilitate online course payments and transaction processing.",
      "Developed administrative functionality for managing courses, users, registrations, payments, events, affiliates, and promotional data.",
      "Integrated Firebase and Firestore for application data storage and backend functionality.",
      "Handled deployment, configuration, debugging, maintenance, and ongoing feature improvements."
    ],
    stack: [
      { name: "Next.js" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Firebase" },
      { name: "Firestore" },
      { name: "Node.js" },
      { name: "REST APIs" },
      { name: "Paystack" },
      { name: "Vercel" }
    ],
    image: "/Navrademy.png",
    live: "https://navrademy.com/",
    github: "https://github.com/sarahib37/navrademy"
  },

  {
    num: "02",
    category: "fullstack",
    title: "NineXT",
    description: [
      "Developed a courier and logistics platform with shipment management and tracking functionality.",
      "Implemented pickup scheduling, quote requests, and payment verification workflows.",
      "Built administrative features for managing shipments and operational activities.",
      "Integrated Firebase and Firestore for backend data management.",
    ],
    stack: [
      { name: "Next.js" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Firebase" },
      { name: "Firestore" },
      { name: "Tailwind CSS" },
      { name: "Brevo" },
      { name: "Upstash Redis" },
    ],
    image: "/NineXT.png",
    live: "https://nine-xt.vercel.app/",
    github: "https://github.com/sarahib37/NineXT",
  },

  // AI INTEGRATION PROJECTS
  {
    num: "03",
    category: "ai-ml",
    title: "CREDIT RISK PREDICTION",
    description: [
      "Developed a machine learning application for predicting the likelihood of loan repayment difficulties using the Home Credit Default Risk dataset.",
      "Performed data preprocessing, feature engineering, missing-value handling, and categorical feature encoding to prepare the dataset for modelling.",
      "Trained and evaluated an XGBoost classification model using ROC-AUC as the primary evaluation metric.",
      "Achieved a ROC-AUC score of approximately 0.676 on the model evaluation.",
      "Built a FastAPI backend to serve model predictions through REST API endpoints.",
      "Developed a Next.js frontend to provide an interface for submitting applicant information and viewing predicted credit-risk probabilities.",
      "Integrated the trained model and preprocessing components into the deployed application."
    ],
    stack: [
      { name: "Python" },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "Scikit-learn" },
      { name: "XGBoost" },
      { name: "FastAPI" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Vercel" }
    ],
    image: "/Credit-Risk.png",
    live: "https://credit-risk-liart.vercel.app/",
    github: "https://github.com/sarahib37/Credit-Risk"
  },

  {
    num: "04",
    category: "ai-ml",
    title: "EMOTRACKR",
    description: [
      "Developed an emotion classification application that uses a trained machine learning model to identify facial expressions from image input.",
      "Integrated a TensorFlow-based emotion classification model into a Flask backend for model inference.",
      "Used OpenCV and NumPy for image processing and preparation before model prediction.",
      "Developed a frontend interface for interacting with the emotion classification functionality.",
      "Connected the frontend and backend through HTTP API requests to process images and return prediction results.",
      "Worked on model integration, API configuration, application deployment, and debugging."
    ],
    stack: [
      { name: "Python" },
      { name: "TensorFlow" },
      { name: "OpenCV" },
      { name: "NumPy" },
      { name: "Flask" },
      { name: "React" },
      { name: "JavaScript" }
    ],
    image: "/EmoTrackR.png",
    live: "https://emo-track-r.vercel.app/",
    github: "https://github.com/sarahib37/EmoTrackR"
  },

  // WORDPRESS PROJECTS
  {
    num: "05",
    category: "wordpress",
    title: "R3GLOBALCARES",
    description: [
      "Developed and customised a WordPress website for R3Global Cares, a nonprofit organisation focused on rebuilding, repairing, and restoring communities.",
      "Customised WordPress theme components and page templates to reflect the organisation's branding, mission, and content requirements.",
      // "Integrated GiveWP to support online donations and fundraising functionality.",
      // "Integrated Stripe payment functionality to facilitate online donations.",
      "Implemented website content sections, including About, FAQ, and other organisational information pages.",
      "Worked on responsive layouts, styling, and website functionality to improve usability across different screen sizes."
    ],
    stack: [
      { name: "WordPress" },
      { name: "PHP" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      // { name: "GiveWP" },
    ],
    image: "/R3G.png",
    live: "https://r3globalcares.org/",
    github: ""
  },

  {
    num: "06",
    category: "wordpress",
    title: "Adapt Faith",
    description:
      "Developed the Adapt Faith page for Transformed Mind Wellness using WordPress and PHP, focusing on layout customisation, content presentation, and responsive design.",
    stack: [
      { name: "WordPress" },
      { name: "PHP" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
    ],
    image: "/Adapt-Faith.png",
    live: "https://transformedmindwellness.com/adapt-faith/",
    github: "",
  },

  // FRONTEND PROJECTS
  {
    num: "07",
    category: "frontend",
    title: "CELESTIA REPLICATE",
    description: [
      "Recreated 10 key pages from Celestia's official website using React, closely matching the original website's visual design and layout.",
      "Implemented responsive page layouts using modern CSS techniques to support different screen sizes.",
      "Recreated interactive interface elements and navigation features to maintain consistency with the original user experience.",
      "Focused on visual accuracy, component organisation, and cross-browser compatibility."
    ],
    stack: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "ReactJS" }
    ],
    image: "/Celestia.png",
    live: "https://celestia-ags2.onrender.com/",
    github: "https://github.com/sarahib37/celestia"
  },
]

export const experience = {
  icon: '',
  title: 'My experience',
  description: 'Highlighting my professional journey, this section showcases my roles, responsibilities, and accomplishments in the field, demostrating my growth and expertise.',
  items: [
    {
      duration: 'Feb 2025 - Present',
      company: 'Navrademy',
      position: 'Software Developer',
      description: 'Developed and maintained the Navrademy platform, implementing responsive interfaces and core features including course discovery, user registration, authentication, payment integration, event registration, and administrative functionality. Integrated third-party services and APIs to support platform operations.'
    },
    {
      duration: 'Feb 2024 - Present',
      company: 'Freelance',
      position: 'Software Developer',
      description: 'Designed and developed web applications and software solutions using technologies such as React, Typescript, and Firebase. Worked with REST APIs, databases, and machine learning tools, focusing on building functional, user-centred applications and solving client requirements.'
    }
  ]
}

export const education = {
  icon: '',
  title: "My education",
  description: 'A summary of my academic background, including degrees, certifications, and relevant courses that have contributed to my skills and knowledge in the industry.',
  items: [
    {
      institution: 'Niger Delta University',
      course: 'B.Sc in Computer Science',
      duration: '2020 - 2025'
    },
    {
      institution: 'Scrimba',
      course: 'The Frontend Developer Career Path',
      duration: '2023 - 2024'
    },
    {
      institution: 'Udemy',
      course: 'React - The Complete Guide 2024',
      duration: '2024'
    },
    {
      institution: 'YouTube',
      course: 'Machine Learning with Python and Scikit-Learn',
      duration: '2026'
    },
  ]
}

export const skills = {
  title: "My skills",
  description: "A collection of my technical skills and tools across full-stack development, WordPress development, and Artificial Intelligence and Machine Learning.",

  skillList: [
    // Frontend Development
    {
      icon: <FaHtml5 />,
      name: "HTML5"
    },
    {
      icon: <FaCss3 />,
      name: "CSS3"
    },
    {
      icon: <FaJs />,
      name: "JavaScript"
    },
    {
      icon: <SiTypescript />,
      name: "TypeScript"
    },
    {
      icon: <FaReact />,
      name: "React.js"
    },
    {
      icon: <SiNextdotjs />,
      name: "Next.js"
    },
    {
      icon: <SiTailwindcss />,
      name: "Tailwind CSS"
    },
    {
      icon: <SiChakraui />,
      name: "Chakra UI"
    },

    // Backend Development
    {
      icon: <FaNodeJs />,
      name: "Node.js"
    },
    {
      icon: <SiExpress />,
      name: "Express.js"
    },
    {
      icon: <FaPython />,
      name: "Python"
    },
    {
      icon: <FaPhp />,
      name: "PHP"
    },
    {
      icon: <SiFastapi />,
      name: "FastAPI"
    },

    // Databases & Backend Services
    {
      icon: <SiFirebase />,
      name: "Firebase"
    },
    {
      icon: <SiSupabase />,
      name: "Supabase"
    },
    {
      icon: <SiPostgresql />,
      name: "PostgreSQL"
    },
    {
      icon: <FaDatabase />,
      name: "Firestore"
    },
    {
      icon: <FaCode />,
      name: "REST APIs"
    },

    // AI & Machine Learning
    {
      icon: <SiScikitlearn />,
      name: "Scikit-learn"
    },
    {
      icon: <SiPandas />,
      name: "Pandas"
    },
    {
      icon: <SiNumpy />,
      name: "NumPy"
    },

    // CMS, Design & Development Tools
    {
      icon: <FaWordpress />,
      name: "WordPress"
    },
    {
      icon: <FaFigma />,
      name: "Figma"
    },
    {
      icon: <FaGitAlt />,
      name: "Git"
    },
    {
      icon: <FaGithub />,
      name: "GitHub"
    },
  ],

  softSkillList: [
    {
      icon: <BiConversation />,
      name: "Communication"
    },
    {
      icon: <TbPuzzle />,
      name: "Problem Solving"
    },
    {
      icon: <FaUsers />,
      name: "Team Collaboration"
    },
    {
      icon: <AiOutlineClockCircle />,
      name: "Time Management"
    },
    {
      icon: <TbArrowsShuffle />,
      name: "Adaptability"
    },
    {
      icon: <FaBrain />,
      name: "Critical Thinking"
    },
    {
      icon: <RiTeamLine />,
      name: "Leadership"
    },
    {
      icon: <MdOutlineDraw />,
      name: "Creativity"
    },
  ]
}

export const services = [
  {
    num: '01',
    title: 'Full-Stack Website Development',
    description: "I craft custom, responsive websites from start to finish - building clean front-end interfaces and integrating powerful back-end functionality. Whether it's a marketing site, business platform, or a scalable web app, I use modern technologies to deliver high-performance, user-focused solutions that align with your goals.",
  },
  {
    num: '02',
    title: 'User Experience Design',
    description: "I prioritize user clarity and ease at every step of the journey. From intuitive layouts to mobile responsiveness, I design seamless experiences that keep your audience engaged and coming back. My focus is on usability, accessibility, and making your product feel effortless to use - without overcomplicating the design.",
  },
  {
    num: '03',
    title: 'Business-Focused Web Strategy',
    description: "Every project starts with understanding your business. I help align your website goals with your brand identity and user expectations. From competitor analysis to recommending the right tech stack or conversion strategies, I ensure your site is not just functional - but impactful and growth-oriented.",
  },
  {
    num: '04',
    title: 'Post-Launch Maintenance & Support',
    description: "Your website doesn't end at launch - and neither does my support. I provide ongoing maintenance, updates, and troubleshooting to keep your platform running smoothly. Whether it's performance tuning, bug fixes, or content updates, I ensure your site stays secure and future-proof.",
  },
  {
    num: '05',
    title: 'AI & Machine Learning Development',
    description: "I develop intelligent solutions that use data and machine learning to solve practical business problems. From predictive models and data-driven insights to AI-powered application features, I build solutions that help businesses automate processes and make more informed decisions.",
  },
  {
    num: '06',
    title: 'WordPress Development',
    description: "I build and customise professional WordPress websites tailored to your business needs. From business websites and landing pages to content-driven platforms, I create responsive websites with thoughtful layouts and functional features - whether developing custom themes, configuring plugins, or integrating third-party services.",
  },
]