import React from "react";
import {
  Briefcase,
  Calendar,
  Users,
  CheckCircle2,
  ExternalLink,
  Code2,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";

const EXPERIENCE_DATA = [
  {
    id: 1,
    role: "Application Trainee Intern",
    company: "TechTech",
    type: "Full-time · Internship",
    status: "Present",
    duration: "Jul 2026 - Present · 6 mos",
    location: "Pune / Pimpri-Chinchwad Area · On-site",
    icon: "briefcase",
    summary:
      "Full-time on-site Application Trainee Intern handling in-office web and mobile application testing, debugging, deployment support, maintenance, and small-level development tasks.",
    highlights: [
      "Performed in-office web and mobile application testing, debugging, and routine maintenance across live modules.",
      "Contributed to small-level development tasks, minor UI fixes, and module updates alongside the development team.",
      "Tested application modules, logged bug reports, and verified fixes in coordination with development and QA teams.",
      "Assisted with deployment workflows, user onboarding, troubleshooting, and day-to-day technical support.",
      "Prepared Excel-based reports to track task progress and maintenance activities, collaborating with team members to improve application quality and functionality.",
    ],
    technicalSkills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "REST APIs",
      "Git & GitHub",
      "Microsoft Excel",
    ],
    roleFocus: [
      "Web & Mobile Testing",
      "Debugging & Maintenance",
      "Small-Level Development",
      "QA Collaboration",
      "Deployment Support",
      "User Onboarding",
      "Tech Support",
    ],
  },
  {
    id: 2,
    role: "Technical Team Lead",
    company: "DCODE Club (DDSC)",
    companyLink: "https://www.dcode.club/",
    type: "Leadership",
    status: "Leadership Role",
    icon: "users",
    summary:
      "Led technical initiatives and mentored student developers in full-stack development, data structures, and collaborative engineering.",
    highlights: [
      "Guided peers in MERN stack web projects, Git/GitHub workflows, and clean software architecture.",
      "Organized peer programming and Data Structures & Algorithms (DSA) problem-solving sessions.",
      "Fostered a collaborative developer community focused on continuous learning and practical project delivery.",
    ],
    technicalSkills: [
      "MERN Stack",
      "React.js",
      "Node.js",
      "JavaScript",
      "DSA",
      "Git & GitHub",
    ],
    roleFocus: [
      "Team Leadership",
      "Peer Programming",
      "Web Projects",
      "Mentorship",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-black text-white py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Career &amp; Leadership</span>
          </div>
          <div className="block">
            <div className="inline-block relative">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2 flex items-center justify-center gap-3">
                <Briefcase className="w-9 h-9 sm:w-11 sm:h-11 text-amber-500" />
                <span>
                  Work <span className="text-amber-500">Experience</span>
                </span>
              </h2>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-amber-500 rounded-full"></div>
            </div>
          </div>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Software development internship and technical leadership experience across modern full-stack engineering
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {EXPERIENCE_DATA.map((exp) => {
            const IconComponent = exp.icon === "briefcase" ? Briefcase : Users;
            return (
              <div
                key={exp.id}
                className="group relative bg-gray-900 rounded-2xl p-7 sm:p-8 border border-gray-800 hover:border-amber-500/60 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/15 flex flex-col justify-between"
              >
                <div>
                  {/* Top Row */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
                        <IconComponent className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white group-hover:text-amber-500 transition-colors">
                          {exp.role}
                        </h3>
                        {exp.companyLink ? (
                          <a
                            href={exp.companyLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-amber-400 font-semibold hover:text-amber-300 transition-colors mt-0.5"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        ) : (
                          <p className="text-amber-400 font-semibold mt-0.5">
                            @ {exp.company}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-400">
                        <Layers className="w-3.5 h-3.5" />
                        {exp.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        {exp.status}
                      </span>
                    </div>
                  </div>

                  {/* Duration & Location */}
                  {(exp.duration || exp.location) && (
                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-400 mb-4 pb-4 border-b border-gray-800/80">
                      {exp.duration && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-amber-500 flex-shrink-0" />
                          <span>{exp.duration}</span>
                        </span>
                      )}
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                          <span>{exp.location}</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Summary */}
                  <p className="text-gray-300 leading-relaxed mb-5">
                    {exp.summary}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2.5 mb-6">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-gray-400 text-sm sm:text-base">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Skills & Role Focus */}
                <div className="pt-4 border-t border-gray-800 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                      <Code2 className="w-4 h-4 text-amber-500" />
                      <span>Technical Skills</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.technicalSkills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-amber-500/10 text-amber-300 text-xs font-medium rounded-full border border-amber-500/30 group-hover:border-amber-500/60 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                      <Layers className="w-4 h-4 text-amber-500" />
                      <span>Role Focus</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.roleFocus.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-medium rounded-full border border-gray-700 group-hover:border-amber-500/40 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-amber-500 group-hover:w-full transition-all duration-500 rounded-b-2xl"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
