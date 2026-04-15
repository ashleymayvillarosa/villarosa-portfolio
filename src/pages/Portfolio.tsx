import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ExternalLink, Code, Database, Layout, TestTube, Wrench, Palette, Sparkles } from 'lucide-react';

interface IconProps {
  size?: number;
  className?: string;
}

// Custom SVG icons for brands
const Github: React.FC<IconProps> = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const Linkedin: React.FC<IconProps> = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

// Skill categories organized by proficiency
const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    color: 'from-blue-500 to-cyan-500',
    advanced: ['Bootstrap', 'Tailwind', 'CSS'],
    intermediate: ['React', 'Vue.js', 'Angular', 'AngularJS', 'Next.js', 'jQuery', 'Ajax']
  },
  {
    title: 'Backend Development',
    icon: Code,
    color: 'from-teal-500 to-green-500',
    advanced: [],
    intermediate: ['JavaScript', 'TypeScript', 'PHP', 'Laravel', 'SpringBoot', 'Express.js', 'Shopify']
  },
  {
    title: 'Database & ORM',
    icon: Database,
    color: 'from-purple-500 to-pink-500',
    advanced: ['MySQL', 'PostgreSQL', 'SQLyog', 'Prisma ORM'],
    intermediate: ['SQL']
  },
  {
    title: 'Testing & QA',
    icon: TestTube,
    color: 'from-green-500 to-emerald-500',
    advanced: [],
    intermediate: ['Cypress Testing', 'k6 Load Testing', 'Agile/SDLC', 'Functional Testing']
  },
  {
    title: 'Dev Tools & Environment',
    icon: Wrench,
    color: 'from-orange-500 to-red-500',
    advanced: ['VSCode', 'Docker', 'Git', 'GitHub', 'Windows', 'Linux', 'Homestead VM'],
    intermediate: [],
    beginner: ['iOS', 'Android']
  },
  {
    title: 'Design Tools',
    icon: Palette,
    color: 'from-pink-500 to-rose-500',
    advanced: ['Figma', 'Adobe Photoshop', 'Microsoft Office'],
    intermediate: [],
    beginner: ['Adobe Illustrator']
  },
  {
    title: 'AI-Assisted Development',
    icon: Sparkles,
    color: 'from-violet-500 to-purple-500',
    advanced: ['Claude Code'],
    intermediate: []
  }
];

// NDA / Confidential Work Experience data
const workExperience = [
  {
    period: 'Jan 2026',
    role: 'Software Engineer',
    description: 'Artist & Performer Management Platform',
    responsibilities: [
      'Worked on detailed design specifications and improved visual display.',
      'Performed responsive testing and ensured correct rendering of icons.',
      'Implemented error handling for offline mode and logout scenarios.',
      'Enhanced progress bar, gauge, floating heart animations, ranking logic and point breakdown display.',
    ],
    stack: ['TypeScript', 'React', 'Prisma'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Dec 2025',
    role: 'Software Engineer',
    description: 'E-Commerce Beauty & Lifestyle Storefront',
    responsibilities: [
      'Designed and implemented responsive SP (smartphone) layouts with detailed product display.',
      'Developed features such as product image zoom, image carousel, meta fields, and dynamic product data rendering.',
    ],
    stack: ['Shopify'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Dec 2025',
    role: 'Software Engineer',
    description: 'Corporate Succession Planning Tool',
    responsibilities: [
      'Developed four user interface screens and implemented multiple button functionalities.',
    ],
    stack: ['Laravel', 'Tailwind', 'Docker', 'VSCode'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Nov 2025',
    role: 'Software Engineer',
    description: 'Fan Engagement & Community Management Platform',
    responsibilities: [
      'Managed testing in mobile environments to ensure compatibility and performance across devices.',
      'Developed new screens and implemented additional functionalities.',
      'Handled database management using Prisma ORM and integrated backend services with frontend admin panel screens — total of 12 pages dynamically.',
    ],
    stack: ['TypeScript', 'Prisma', 'VSCode'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Oct 2025',
    role: 'Software Engineer',
    description: 'Project & Service Management Platform',
    responsibilities: [
      'Handled both backend and frontend development, including UI design implementation.',
      'Developed and integrated new features and functionalities to enhance system performance and user experience.',
    ],
    stack: ['Laravel', 'MySQL'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Sep 2025',
    role: 'Software Engineer',
    description: 'Content Creator Fan Engagement System',
    responsibilities: [
      'Implemented detailed mock screen designs and UI layouts.',
      'Developed navigation links between pages.',
      'Implemented backend logic and database integration using Prisma ORM for the screen detail page and home page.',
    ],
    stack: ['React', 'Prisma'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Aug 2025',
    role: 'Software Engineer',
    description: 'Internal Web Application',
    responsibilities: [
      'SP layout screen mobile responsive — 7 sections.',
    ],
    stack: ['Laravel'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Jun 2025',
    role: 'Software Engineer',
    description: 'Automated Document Delivery System',
    responsibilities: [
      'Handled all frontend design implementation and Figma design mock pages.',
    ],
    stack: ['Vue.js'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'May 2025',
    role: 'Software Engineer',
    description: 'Digital Library System',
    responsibilities: [
      'Performed load testing and stress testing of the system.',
      'Used k6 to automate APIs across multiple scenarios and test cases.',
      'Recorded results and documentation of scenarios with specification of VUs and duration.',
    ],
    stack: ['k6'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Feb 2025 – May 2025',
    role: 'Software Engineer',
    description: 'Interactive Learning Platform',
    responsibilities: [
      'Fetched data to understand correct and incorrect behaviors through educational videos.',
      'Added new features and improved existing functionalities.',
      'Implemented responsive pages for better usability across devices.',
      'Conducted performance testing and monitored application metrics.',
      'Maintained the system and resolved bugs.',
      'Fixed canvas responsiveness to ensure proper display on different screen sizes.',
      'Improved voice playback sequence and logic for AI interaction clarity.',
      'Tested the application on various iOS and Android devices.',
      'Integrated Amazon S3 Bucket for storing and accessing homework images.',
    ],
    stack: ['React', 'Next.js', 'Prisma'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Oct 2024 – Feb 2025',
    role: 'Software Engineer',
    description: 'HR Information & Workforce Management System',
    responsibilities: [
      'Designed and implemented various features for employee and employer users.',
      'Managed backend logic, data analysis, and dynamic data handling.',
      'Ensured mobile responsiveness for a seamless user experience across devices.',
    ],
    stack: ['Laravel', 'React', 'Tailwind', 'VSCode', 'Windows', 'Docker'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Apr 2024 – Sep 2024',
    role: 'Software Engineer',
    description: 'Content Publishing & Talent Matching Platform',
    responsibilities: [
      'Structured and optimized data models to improve flexibility, maintainability, and application performance.',
      'Improved data efficiency and loading speed through better organization and processing.',
      'Integrated GraphicMagick for image processing and resolution enhancement.',
      'Built job-matching functionality to connect support roles with suitable candidates.',
      'Developed scheduling and hiring workflows to match clients with appropriate care personnel.',
      'Designed and implemented responsive, dynamic UI features for better cross-device usability.',
      'Implemented email features for system notifications and communication.',
    ],
    stack: ['JavaScript', 'Vue.js', 'Tailwind', 'VSCode', 'Windows', 'MySQL'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Dec 2022 – Dec 2024',
    role: 'Software Engineer',
    description: 'Job Discovery & Learning Management System',
    responsibilities: [
      'Constructed and configured SQL queries and database specifications to support application features.',
      'Designed and implemented feature behaviors and system structures, followed by manual testing.',
      'Developed features such as messaging, job search, and job application workflows.',
      'Implemented UI components and ensured proper functionality and behavior across the application.',
      'Designed mobile-responsive layouts for a consistent user experience on different devices.',
    ],
    stack: ['Laravel', 'jQuery', 'Bootstrap', 'Spring', 'React', 'Tailwind', 'VSCode', 'Windows', 'MySQL'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
  {
    period: 'Jan 2021 – Oct 2021',
    role: 'Software Engineer',
    description: 'Travel Operations & Enrollment SaaS',
    responsibilities: [
      'Built and created SQL specifications and designed application features from scratch.',
      'Implemented system logic and database structures to support application functionality.',
      'Managed sales-related calculations and generated reports using Excel.',
      'Monitored and maintained overall system status and data accuracy.',
    ],
    stack: ['Laravel', 'AngularJS', 'CSS', 'VSCode', 'Windows', 'MySQL'],
    phases: ['Requirement Def', 'Basic Design', 'Detail Design', 'Programming', 'Unit Test', 'Integration Test'],
  },
];

// Projects data
const projects = [
  {
    title: 'ArtistryHub',
    description: 'Interactive digital drawing platform with real-time collaboration, layer management, custom brush tools, and cloud gallery. Artists can create, share, and sell their artwork.',
    image: 'from-sky-400 to-teal-500',
    tags: ['React', 'Canvas API', 'WebSocket'],
    tagColor: 'bg-sky-100 text-sky-700',
    demoLink: 'https://artistryhub.vercel.app/',
    isExternal: true,
    codeLink: '',
    icon: (
      <svg className="w-12 h-12 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    )
  },
  {
    title: 'FlavorQuest',
    description: 'Smart recipe discovery app that helps you find, save, and share recipes based on ingredients you have. Features meal planning, nutritional info, and a community-driven cookbook.',
    image: 'from-orange-400 to-amber-500',
    tags: ['Vue 3', 'MySQL'],
    tagColor: 'bg-orange-100 text-orange-700',
    demoLink: 'https://flavorquest-kappa.vercel.app',
    isExternal: true,
    codeLink: '',
    icon: (
      <svg className="w-12 h-12 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )
  }
];

// Custom hook for scroll animations
const useScrollAnimation = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = ref.current?.querySelectorAll('.scroll-animate');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return ref;
};

export default function Portfolio() {
  const containerRef = useScrollAnimation();

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <header id="about" className="py-20 px-6 bg-gradient-to-br from-cyan-600 via-teal-600 to-cyan-700 animate-gradient overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Profile Image */}
            <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center text-5xl md:text-6xl font-bold text-cyan-600 shadow-xl animate-fadeIn animate-float hover-glow">
              A
            </div>

            {/* Info */}
            <div className="text-center md:text-left text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-2 animate-fadeInRight" style={{ animationDelay: '0.2s' }}>
                Ashley May R. Villarosa
              </h1>
              <p className="text-xl text-cyan-100 mb-4 animate-fadeInRight" style={{ animationDelay: '0.3s' }}>
                Full Stack Developer
              </p>
              <p className="text-cyan-50 max-w-xl leading-relaxed animate-fadeInRight" style={{ animationDelay: '0.4s' }}>
                Passionate about crafting seamless digital experiences through code. With a strong foundation in both frontend and backend technologies, 
                I specialize in building responsive, user-friendly web applications. My expertise spans Laravel frameworks, database management, 
                and below skills, allowing me to bring innovative solutions to life. Let's create something amazing together!
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 scroll-animate opacity-0 translate-y-8 transition-all duration-700">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Skills & Technologies</h2>
            <p className="text-gray-500">Technologies I work with to bring ideas to life</p>
          </div>

          {/* Proficiency Legend */}
          <div className="flex justify-center gap-6 mb-8 scroll-animate opacity-0 translate-y-8 transition-all duration-700">
            <div className="flex items-center gap-2 hover:scale-110 transition-transform">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse-slow"></span>
              <span className="text-sm text-gray-600">Advanced</span>
            </div>
            <div className="flex items-center gap-2 hover:scale-110 transition-transform">
              <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse-slow" style={{ animationDelay: '0.3s' }}></span>
              <span className="text-sm text-gray-600">Intermediate</span>
            </div>
            <div className="flex items-center gap-2 hover:scale-110 transition-transform">
              <span className="w-3 h-3 rounded-full bg-gray-400 animate-pulse-slow" style={{ animationDelay: '0.6s' }}></span>
              <span className="text-sm text-gray-600">Beginner</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 card-hover group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <category.icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 group-hover:text-cyan-600 transition-colors">{category.title}</h3>

                <div className="space-y-3">
                  {/* Advanced Skills */}
                  {category.advanced && category.advanced.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {category.advanced.map((skill, i) => (
                        <span
                          key={i}
                          className="text-xs bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full font-medium skill-tag cursor-default"
                          style={{ animationDelay: `${i * 50}ms` }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Intermediate Skills */}
                  {category.intermediate && category.intermediate.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {category.intermediate.map((skill, i) => (
                        <span
                          key={i}
                          className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full font-medium skill-tag cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Beginner Skills */}
                  {'beginner' in category && category.beginner && category.beginner.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {category.beginner.map((skill: string, i: number) => (
                        <span
                          key={i}
                          className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium skill-tag cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 scroll-animate opacity-0 translate-y-8 transition-all duration-700">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Featured Projects</h2>
            <p className="text-gray-500">Some of my recent work</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={index}
                className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 group card-hover"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Project Image */}
                <div className={`h-48 bg-gradient-to-br ${project.image} flex items-center justify-center overflow-hidden img-zoom`}>
                  <div className="group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    {project.icon}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-cyan-600 transition-colors">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`text-xs ${project.tagColor} px-2.5 py-1 rounded-full font-medium skill-tag`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {project.isExternal ? (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-medium text-sm underline-animation transition-all hover:gap-3"
                      >
                        <ExternalLink size={16} className="transition-transform group-hover:rotate-12" />
                        Visit Site
                      </a>
                    ) : (
                      <Link
                        to={project.demoLink}
                        className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-medium text-sm underline-animation transition-all hover:gap-3"
                      >
                        <ExternalLink size={16} className="transition-transform group-hover:rotate-12" />
                        Live Demo
                      </Link>
                    )}
                    {project.codeLink && (
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 font-medium text-sm underline-animation transition-all hover:gap-3"
                      >
                        <Github size={16} />
                        View Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="experience" className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 scroll-animate opacity-0 translate-y-8 transition-all duration-700">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Professional Experience</h2>
            <p className="text-gray-500">
              Project details are kept confidential under NDA &mdash; descriptions reflect the nature of each engagement
            </p>
          </div>

          <div className="space-y-6">
            {workExperience.map((exp, index) => (
              <div
                key={index}
                className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 card-hover group"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  {/* Left: period + role */}
                  <div className="md:w-48 flex-shrink-0">
                    <span className="inline-block text-xs font-semibold text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full mb-2">
                      {exp.period}
                    </span>
                    <p className="text-sm font-medium text-gray-500">{exp.role}</p>
                  </div>

                  {/* Right: details */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-cyan-600 transition-colors">
                      {exp.description}
                    </h3>

                    {/* Responsibilities */}
                    <ul className="space-y-1 mb-4">
                      {exp.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0"></span>
                          {r}
                        </li>
                      ))}
                    </ul>

                    {/* Stack */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {exp.stack.map((tech, i) => (
                        <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Phases */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.phases.map((phase, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-medium">
                          {phase}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-900 overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4 scroll-animate opacity-0 translate-y-8 transition-all duration-700">
            Let's Work Together
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed scroll-animate opacity-0 translate-y-8 transition-all duration-700" style={{ transitionDelay: '100ms' }}>
            I'm currently available for freelance work and full-time opportunities.
            If you have a project in mind or just want to chat, feel free to reach out!
          </p>

          {/* Contact Button */}
          <a
            href="mailto:ashleymay.villarosa3254@gmail.com"
            className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 inline-flex items-center gap-2 bg-cyan-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-cyan-500 shadow-lg shadow-cyan-600/30 hover:shadow-cyan-500/50 hover:-translate-y-1 hover:scale-105 btn-hover"
            style={{ transitionDelay: '200ms' }}
          >
            <Mail size={20} className="animate-bounce-slow" />
            Get In Touch
          </a>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-10 scroll-animate opacity-0 translate-y-8 transition-all duration-700" style={{ transitionDelay: '300ms' }}>
            <a
              href="https://github.com/ashleymayvillarosa"
              className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-125 hover:-translate-y-1"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/ashley-may-villarosa-08a8b115b"
              className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-125 hover:-translate-y-1"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:ashleymay.villarosa3254@gmail.com"
              className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-125 hover:-translate-y-1"
            >
              <Mail size={24} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-600 text-sm mt-12 scroll-animate opacity-0 translate-y-8 transition-all duration-700" style={{ transitionDelay: '400ms' }}>
            © 2026 Ashley May R. Villarosa. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}
