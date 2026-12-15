import React, { useState } from 'react';
import { ExternalLink, GraduationCap, Star } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  // Projects data structured in JSON
 const projectsData = [
  {
    id: 0,
    title: "SSIEMS Results Portal",
    affiliation: "Affiliated to DBATU, Lonere • Code 02252",
    description:
      "Official-style academic examination portal for Shri Shivaji Institute of Engineering & Management Studies, Parbhani. Features PRN-protected student login, SGPA/CGPA analytics, subject-wise ESE/CA/Mid-Sem breakdowns, year-wise Academic Merit List, custom theme personalization, and instant A4 PDF result transcripts.",
    techStack: ["React.js", "TailwindCSS", "Custom Theme", "SGPA/CGPA Analytics", "PRN Auth", "A4 PDF Transcript"],
    image: new URL("../assets/images/projects/result-portal.jpg", import.meta.url).href,
    link: "https://result-portal-web.vercel.app/",
    github: "https://github.com/Arsk86shaikh/Result_Portal_Web",
    category: "Full Stack",
    featured: true
  },
  {
    id: 1,
    title: "BookNoteHub",
    description:
      "A full-stack web application to track and manage non-fiction books.",
    techStack: ["EJS", "TailwindCSS", "JavaScript", "Node.js", "Express.js", "PostgreSQL"],
    image: new URL("../assets/images/projects/bookmanagement.png", import.meta.url).href,
    link: "https://github.com/Arsk86shaikh/BookNoteHub",
    github: "https://github.com/Arsk86shaikh/BookNoteHub",
    category: "Full Stack",
    featured: true
  },
  {
    id: 2,
    title: "DeCodeX",
    description:
      "AI-powered modern coding platform with OpenRouter APIs.",
    techStack: ["React.js", "Node.js", "Express.js", "TailwindCSS"],
    image: new URL("../assets/images/projects/Decodex.png", import.meta.url).href,
    link: "https://github.com/Saadsyed07/DeCodeX",
    github: "https://github.com/Saadsyed07/DeCodeX",
    category: "Full Stack",
    featured: true
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "Responsive personal portfolio.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    image: new URL("../assets/images/projects/portfoliowebsite.png", import.meta.url).href,
    link: "https://my-portfolio-alpha-eosin-43.vercel.app/",
    github: "https://github.com/Arsk86shaikh/MyPortfolio/tree/main",
    category: "Frontend",
    featured: true
  },
  {
    id: 4,
    title: "AI Voice Agent",
    description:
      "Voice assistant using Murf AI API.",
    techStack: ["Python", "HTML5", "CSS3", "JavaScript"],
    image: new URL("../assets/images/projects/aiagent.png", import.meta.url).href,
    link: "https://github.com/Arsk86shaikh/Ai-Voice-Agent",
    github: "https://github.com/Arsk86shaikh/Ai-Voice-Agent",
    category: "AI/ML",
    featured: false
  },
  {
    id: 5,
    title: "E-Commerce Web",
    description:
      "Responsive E-commerce website.",
    techStack: ["EJS", "CSS3", "JavaScript"],
    image: new URL("../assets/images/projects/ecommerce.jpg", import.meta.url).href,
    link: "https://github.com/Arsk86shaikh/E-commerce_web",
    github: "https://github.com/Arsk86shaikh/E-commerce_web",
    category: "Backend",
    featured: false
  },
  {
    id: 6,
    title: "Portfolio Website",
    description:
      "Portfolio with Node & EJS.",
    techStack: ["EJS", "CSS3", "JavaScript"],
    image: new URL("../assets/images/projects/portfolio.jpg", import.meta.url).href,
    link: "https://github.com/Arsk86shaikh/portfolio-website",
    github: "https://github.com/Arsk86shaikh/portfolio-website",
    category: "Backend",
    featured: false
  },
  {
    id: 7,
    title: "Blog Platform",
    description:
      "Dynamic blogging platform.",
    techStack: ["EJS", "JavaScript", "Node.js"],
    image: new URL("../assets/images/projects/bloggram.png", import.meta.url).href,
    link: "https://github.com/Arsk86shaikh/blog",
    github: "https://github.com/Arsk86shaikh/blog",
    category: "Backend",
    featured: false
  },
  {
    id: 8,
    title: "Fanta Product Showcase",
    description:
      "Animated product showcase.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    image: new URL("../assets/images/projects/fanta.png", import.meta.url).href,
    link: "https://fanta-product-sale-website.vercel.app/",
    github: "https://fanta-product-sale-website.vercel.app/",
    category: "Frontend",
    featured: false
  }
];



  const categories = ['All', 'Full Stack','Backend', 'Frontend', 'AI/ML'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(project => project.category === selectedCategory);

  const getImagePlaceholder = (title) => {
    return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="%23374151"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23f59e0b" font-size="24" font-family="Arial">${encodeURIComponent(title)}</text></svg>`;
  };

  return (
    <section id="projects" className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block relative mb-4">
            <h2 className="text-5xl md:text-6xl font-bold text-white">
              My <span className="text-amber-500">Projects</span>
            </h2>
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-amber-500 rounded-full"></div>
          </div>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            A collection of my recent work and personal projects showcasing full-stack development skills
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${selectedCategory === category
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/50 scale-105'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white hover:scale-105'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-amber-500 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/20 hover:-translate-y-2"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 right-4 z-20 bg-amber-500 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  Featured
                </div>
              )}

              {/* Project Image / Live Portal Preview */}
              <div className="relative h-56 overflow-hidden bg-gray-800">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = getImagePlaceholder(project.title);
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-amber-950/40 p-6 flex flex-col justify-between transition-transform duration-700 group-hover:scale-105">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        Live Portal
                      </span>
                      <GraduationCap className="w-8 h-8 text-amber-500/80" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">
                        {project.affiliation}
                      </p>
                      <h4 className="text-xl font-bold text-white leading-snug">
                        {project.title}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1">
                        {project.previewTag}
                      </p>
                    </div>
                  </div>
                )}

                {/* Overlay on Hover */}
                <div className={`absolute inset-0 bg-black/80 flex items-center justify-center gap-4 transition-opacity duration-300 z-20 ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                  }`}>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-amber-500 hover:bg-amber-600 text-black p-3 rounded-full transition-all hover:scale-110"
                    aria-label="View Project"
                  >
                    <ExternalLink className="w-6 h-6" />
                  </a>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-700 hover:bg-gray-600 text-white p-3 rounded-full transition-all hover:scale-110"
                      aria-label="View GitHub"
                    >
                      <FaGithub className="w-6 h-6" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Category & Affiliation Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold rounded-full">
                    {project.category}
                  </span>
                  {project.affiliation && (
                    <span className="inline-block px-3 py-1 bg-gray-800 border border-gray-700 text-gray-300 text-xs font-medium rounded-full">
                      {project.affiliation}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-amber-500 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.techStack.slice(0, 4).map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-full border border-gray-700 hover:border-amber-500 hover:text-amber-500 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-3 py-1 bg-gray-800 text-amber-500 text-xs rounded-full border border-amber-500/30">
                      +{project.techStack.length - 4} more
                    </span>
                  )}
                </div>

                {/* Direct Action Links */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-800/80">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-black px-3.5 py-2 rounded-lg transition-all hover:scale-105"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-gray-800 hover:bg-gray-700 text-gray-200 px-3.5 py-2 rounded-lg border border-gray-700 transition-all hover:border-amber-500/50"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-amber-500 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Project Count */}
        <div className="text-center mt-12">
          <p className="text-gray-400">
            Showing <span className="text-amber-500 font-semibold">{filteredProjects.length}</span> {filteredProjects.length === 1 ? 'project' : 'projects'}
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* View More Button */}
        <div className="text-center mt-8">
          <a
            href="https://github.com/Arsk86shaikh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-black px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/30"
          >
            <FaGithub className="w-5 h-5" />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;