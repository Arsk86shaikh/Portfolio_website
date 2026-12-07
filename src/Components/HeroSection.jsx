import React, { useEffect, useState } from "react";
import {
  Briefcase,
  ChevronRight,
  Code2,
  GraduationCap,
  Mail,
  Sparkles,
  Terminal,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiHackerrank, SiLeetcode } from "react-icons/si";

// Color constants
const ACCENT_ORANGE = "bg-amber-500";
const ACCENT_ORANGE_HOVER = "hover:bg-amber-600";
const WHITE_HEADING = "text-white";
const FULL_BLEED_BG = "bg-black";

// Move hero data outside the component so references are stable across renders
const HERO_DATA = {
  name: "Raheman",
  greeting: "Hi Folks, It's",
  badge: "Application Trainee Intern @ TechTech",
  headlineTags: [
    "Application Trainee Intern @ TechTech",
    "B.Tech CSE Graduate",
    "MERN Stack Developer",
    "React.js",
    "Node.js",
    "Team Lead @ DDSC",
    "Software Development Engineer",
  ],
  roles: [
    "Application Trainee Intern @ TechTech",
    "Software Development Engineer",
    "MERN Stack Developer",
    "React.js & Node.js Developer",
    "Team Lead @ DDSC",
  ],
  about: {
    currentPosition: "Application Trainee Intern",
    company: "TechTech",
    degree: "B.Tech CSE Graduate",
    leadershipPosition: "Team Lead",
    organization: "DCODE Club (DDSC)",
    organizationLink: "https://www.dcode.club/",
    focus: "MERN stack development (React.js, Node.js), web & mobile testing, debugging, deployment, and scalable software engineering",
    values: "clean design, collaboration, and continuous learning",
  },
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/Arsk86shaikh",
      icon: "github",
      bgColor: "bg-gray-800",
      hoverColor: "hover:bg-gray-700",
      textColor: "text-white"
    },
    {
      name: "Email",
      url: "mailto:ar4868904@gmail.com",
      icon: "email",
      bgColor: "bg-amber-500",
      hoverColor: "hover:bg-amber-600",
      textColor: "text-white"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/ab-raheman-shaikh-66634025b/",
      icon: "linkedin",
      bgColor: "bg-blue-600",
      hoverColor: "hover:bg-blue-700",
      textColor: "text-white"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/Vq4SMwEwak/",
      icon: "leetcode",
      bgColor: "bg-yellow-500",
      hoverColor: "hover:bg-yellow-600",
      textColor: "text-white"
    },
    {
      name: "HackerRank",
      url: "https://www.hackerrank.com/profile/ar4868904",
      icon: "hackerrank",
      bgColor: "bg-green-600",
      hoverColor: "hover:bg-green-700",
      textColor: "text-white"
    }
  ],
  actions: [
    { text: "Contact Me", href: "#contact", variant: "primary" },
    { text: "View Projects", href: "#projects", variant: "secondary" },
    { text: "Download Resume", href: "/Resume.pdf", variant: "outline", download: true }
  ]
};

// Typewriter hook
function useTypewriter(roles, speed = 100, pause = 1500) {
  const [displayed, setDisplayed] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    const currentRole = roles[roleIdx];

    if (!isDeleting && charIdx < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayed((prev) => prev + currentRole[charIdx]);
        setCharIdx((prev) => prev + 1);
      }, speed);
    } else if (isDeleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setDisplayed((prev) => prev.slice(0, -1));
        setCharIdx((prev) => prev - 1);
      }, speed);
    } else if (!isDeleting && charIdx === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), pause);
    } else if (isDeleting && charIdx === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % roles.length);
      }, 500);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, roleIdx, roles, speed, pause]);

  return displayed;
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  const heroData = HERO_DATA; // stable reference
  const typedRole = useTypewriter(heroData.roles, 75, 1200);

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderIcon = (iconName) => {
    const iconClass = "w-5 h-5 sm:w-6 sm:h-6";
    switch (iconName) {
      case "github":
        return <FaGithub className={iconClass} />;
      case "email":
        return <Mail className={iconClass} />;
      case "linkedin":
        return <FaLinkedinIn className={iconClass} />;
      case "leetcode":
        return <SiLeetcode className={iconClass} />;
      case "hackerrank":
        return <SiHackerrank className={iconClass} />;
      default:
        return null;
    }
  };

  return (
    <section className={`${FULL_BLEED_BG} w-full pt-20 sm:pt-24 md:pt-28 pb-8 sm:pb-12 flex justify-center items-center transition-colors duration-300 min-h-screen relative overflow-hidden`}>
      {/* Animated Background Elements - Hidden on small devices for performance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-amber-500/10 rounded-full blur-3xl hero-animate-float"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-64 h-64 sm:w-96 sm:h-96 bg-orange-500/10 rounded-full blur-3xl hero-animate-float-delayed"></div>
      </div>

      <div className="max-w-7xl w-full flex flex-col-reverse lg:flex-row items-center justify-between px-4 sm:px-6 md:px-10 gap-8 sm:gap-10 lg:gap-12 relative z-10">
        {/* LEFT SECTION: Text and Socials */}
        <div className={`w-full lg:w-1/2 flex flex-col items-center lg:items-start transition-all duration-700 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          {/* Greeting */}
          <div className="mb-3 sm:mb-4 text-center lg:text-left w-full">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-medium mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{heroData.badge}</span>
            </div>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg mb-1 sm:mb-2">{heroData.greeting}</p>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold ${WHITE_HEADING} flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3`}>
              {heroData.name}
              <span className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <Terminal className="w-6 h-6 sm:w-7 sm:h-7" />
              </span>
            </h1>
          </div>

          {/* Typing Animation */}
          <div className="mb-4 sm:mb-6 min-h-[2.5rem] sm:min-h-[3rem] text-center lg:text-left w-full">
            <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-amber-500 font-mono break-words">
              {typedRole}
              <span className="hero-animate-blink text-amber-500">|</span>
            </span>
          </div>

          {/* Headline Role Pills */}
          <div className="flex flex-wrap gap-2 mb-5 justify-center lg:justify-start w-full">
            {heroData.headlineTags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-900 border border-gray-800 text-gray-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
              >
                {idx === 1 ? (
                  <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                ) : (
                  <Sparkles className="w-3 h-3 text-amber-500" />
                )}
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <div className="mb-6 sm:mb-8 w-full">
            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed text-center lg:text-left max-w-2xl">
              <span className="text-amber-400 font-semibold">{heroData.about.currentPosition}</span> @{" "}
              <span className="text-white font-semibold">{heroData.about.company}</span> &amp;{" "}
              <span className="text-amber-400 font-semibold">{heroData.about.degree}</span>.{" "}
              {heroData.about.leadershipPosition} at{" "}
              <a
                href={heroData.about.organizationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 font-semibold hover:text-amber-500 transition-colors underline decoration-amber-500/30 hover:decoration-amber-500"
              >
                {heroData.about.organization}
              </a>
              , focused on {heroData.about.focus}. Passionate about {heroData.about.values}.
            </p>
          </div>

          {/* Social Media Icons */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8 justify-center lg:justify-start">
            {heroData.socials.map((social, index) => (
              <a
                key={index}
                href={social.url}
                className={`${social.bgColor} ${social.hoverColor} ${social.textColor} rounded-full p-2 sm:p-3 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-amber-500/20 group`}
                target={social.url.startsWith('http') ? "_blank" : undefined}
                rel={social.url.startsWith('http') ? "noopener noreferrer" : undefined}
                aria-label={social.name}
              >
                {renderIcon(social.icon)}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start w-full">
            {heroData.actions.map((action, index) => (
              <a
                key={index}
                href={action.href}
                className={`
                  ${action.variant === 'outline' 
                    ? 'bg-transparent border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black' 
                    : `${ACCENT_ORANGE} ${ACCENT_ORANGE_HOVER} text-black`
                  }
                  px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold transition-all duration-300 
                  hover:scale-105 hover:shadow-lg hover:shadow-amber-500/30
                  flex items-center justify-center gap-2 group text-sm sm:text-base
                  w-full sm:w-auto
                `}
                download={action.download}
              >
                <span className="whitespace-nowrap">{action.text}</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1 flex-shrink-0" />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT SECTION: 3D Animated Illustration */}
        <div className={`w-full lg:w-1/2 flex justify-center items-center relative transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          {/* Animated Gradient Background - Subtle on mobile */}
          <div className="absolute inset-0 z-0 rounded-full blur-2xl sm:blur-3xl bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-pink-500/5 sm:from-amber-500/30 sm:via-orange-500/20 sm:to-pink-500/10 hero-animate-pulse-slow"></div>
          
          {/* Rotating Border - Responsive sizing */}
          <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] xl:w-[500px] xl:h-[500px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hero-animate-spin-slow opacity-50"></div>
            <div className="absolute inset-1 rounded-full bg-black flex items-center justify-center overflow-hidden">
              {/* Developer Illustration */}
              <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
                <svg className="w-full h-full max-w-[250px] max-h-[250px] sm:max-w-[300px] sm:max-h-[300px] hero-animate-float" viewBox="0 0 500 500" fill="none">
                  {/* Laptop */}
                  <rect x="100" y="200" width="300" height="200" rx="10" fill="#1f2937" stroke="#f59e0b" strokeWidth="3"/>
                  <rect x="120" y="220" width="260" height="140" fill="#0a0a0a"/>
                  {/* Code Lines */}
                  <line x1="140" y1="240" x2="220" y2="240" stroke="#f59e0b" strokeWidth="3"/>
                  <line x1="140" y1="260" x2="280" y2="260" stroke="#f59e0b" strokeWidth="3"/>
                  <line x1="140" y1="280" x2="200" y2="280" stroke="#f59e0b" strokeWidth="3"/>
                  <line x1="140" y1="300" x2="260" y2="300" stroke="#f59e0b" strokeWidth="3"/>
                  {/* Person */}
                  <circle cx="250" cy="120" r="40" fill="#f59e0b"/>
                  <rect x="220" y="160" width="60" height="80" rx="5" fill="#f59e0b"/>
                  {/* Coffee Cup */}
                  <rect x="340" y="350" width="40" height="50" rx="5" fill="#f59e0b"/>
                  <ellipse cx="360" cy="350" rx="20" ry="5" fill="#f59e0b"/>
                </svg>
              </div>
            </div>
            
            {/* Floating Icons - Hidden on very small screens */}
            <div className="hidden sm:block absolute top-5 md:top-10 -right-5 md:-right-10 bg-amber-500 rounded-full p-2.5 md:p-3 hero-animate-bounce-slow shadow-lg">
              <Code2 className="w-4 h-4 md:w-6 md:h-6 text-black" />
            </div>
            <div className="hidden sm:block absolute -bottom-3 md:-bottom-5 -left-5 md:-left-10 bg-orange-500 rounded-full p-2.5 md:p-3 hero-animate-float shadow-lg">
              <Terminal className="w-4 h-4 md:w-6 md:h-6 text-black" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes hero-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes hero-wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(20deg); }
          75% { transform: rotate(-20deg); }
        }
        @keyframes hero-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes hero-float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes hero-spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes hero-bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes hero-pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        
        .hero-animate-blink {
          animation: hero-blink 1s steps(2, start) infinite;
        }
        .hero-animate-wave {
          animation: hero-wave 2s ease-in-out infinite;
          transform-origin: 70% 70%;
        }
        .hero-animate-float {
          animation: hero-float 6s ease-in-out infinite;
        }
        .hero-animate-float-delayed {
          animation: hero-float-delayed 8s ease-in-out infinite;
        }
        .hero-animate-spin-slow {
          animation: hero-spin-slow 20s linear infinite;
        }
        .hero-animate-bounce-slow {
          animation: hero-bounce-slow 3s ease-in-out infinite;
        }
        .hero-animate-pulse-slow {
          animation: hero-pulse-slow 4s ease-in-out infinite;
        }

        /* Reduce motion for users who prefer it */
        @media (prefers-reduced-motion: reduce) {
          .hero-animate-blink,
          .hero-animate-wave,
          .hero-animate-float,
          .hero-animate-float-delayed,
          .hero-animate-spin-slow,
          .hero-animate-bounce-slow,
          .hero-animate-pulse-slow {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}