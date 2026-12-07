import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  Code2,
  GraduationCap,
  Landmark,
  Mail,
  MapPin,
  Users,
} from 'lucide-react';

const About = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  // Structured data
  const aboutData = {
    name: "Ab Raheman Shaikh",
    role: "Application Trainee Intern @ TechTech | Software Development Engineer",
    headline: "B.Tech CSE Graduate | MERN Stack Developer | React.js | Node.js | Team Lead @ DDSC",
    email: "ar4868904@gmail.com",
    location: "Pune, Maharashtra, India",
    profileImage: "/profile.jpg",
    statusBadge: "Application Trainee Intern @ TechTech",
    education: {
      degree: "B.Tech in Computer Science and Engineering (Completed)",
      university: "Dr. Babasaheb Ambedkar Technological University (BATU), Lonere",
      institute: "Shri Shivaji Institute Of Engineering and Management Studies, Parbhani",
      scoreSummary: "8th Sem: 9.2 SGPA | Total CGPA: 7.5+"
    },
    expertise: {
      focus: "Full-Stack Development",
      stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
      specialization: "MERN Stack"
    },
    leadership: {
      role: "Application Trainee Intern @ TechTech (Pune) & Team Lead @ DDSC",
      skills: ["MERN Stack Development", "React.js & Node.js", "Web & Mobile Testing", "Debugging & Deployment"],
      values: ["Clean Design", "Collaboration", "Continuous Learning"]
    }
  };

  return (
    <section
      id="about"
      className="min-h-screen py-20 bg-black transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <div className="inline-block relative">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-2">
              About <span className="text-amber-500">Me</span>
            </h2>
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-amber-500 rounded-full"></div>
          </div>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Crafting innovative web solutions with passion and expertise
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Enhanced Left Side: Image with Advanced Animations */}
          <div className="w-full lg:w-5/12 flex justify-center">
            <div className="relative group">
              {/* Animated Background Glow */}
              <div className="absolute -inset-4 bg-amber-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
              
              {/* Main Image Container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 rounded-3xl bg-amber-500 animate-spin-slow"></div>
                <div className="absolute inset-1 rounded-3xl bg-gray-900 overflow-hidden">
                  <img
                    src={aboutData.profileImage}
                    alt={aboutData.name}
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                    } group-hover:scale-110`}
                    onLoad={() => setImageLoaded(true)}
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="%23f59e0b"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="24" font-family="Arial">AR</text></svg>';
                    }}
                  />
                </div>
                
                {/* Floating Accent Elements */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-amber-500 rounded-full opacity-40 blur-xl animate-bounce-slow"></div>
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-amber-500 rounded-full opacity-30 blur-xl animate-pulse"></div>
              </div>

              {/* Status Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-amber-500 hover:bg-amber-600 text-black px-5 py-2 rounded-full shadow-xl flex items-center gap-2 animate-fade-in-up transition-colors whitespace-nowrap">
                <Briefcase className="w-4 h-4 flex-shrink-0" />
                <span className="font-semibold text-sm">{aboutData.statusBadge}</span>
              </div>
            </div>
          </div>

          {/* Enhanced Right Side: Content */}
          <div className="w-full lg:w-7/12">
            {/* Introduction Card */}
            <div className="bg-gray-900 backdrop-blur-sm rounded-2xl p-8 shadow-xl mb-6 border border-gray-800 hover:border-amber-500 hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-12 bg-amber-500 rounded-full"></div>
                <div>
                  <p className="text-gray-400 text-sm font-medium">Hello, I'm</p>
                  <h3 className="text-3xl font-bold text-white">
                    {aboutData.name}
                  </h3>
                </div>
              </div>
              <p className="text-lg sm:text-xl font-semibold text-amber-500 mb-2">{aboutData.role}</p>
              <p className="text-sm text-gray-400">{aboutData.headline}</p>
            </div>

            {/* Education Card */}
            <div className="bg-gray-900 backdrop-blur-sm rounded-2xl p-8 shadow-xl mb-6 border border-gray-800 hover:border-amber-500 hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-300">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-6 h-6 text-amber-500" />
                <h4 className="text-xl font-bold text-white">Education</h4>
              </div>
              <p className="text-gray-300 leading-relaxed mb-2">
                <span className="font-semibold text-amber-500">{aboutData.education.degree}</span>
              </p>
              <p className="text-gray-400 mb-1.5 flex items-start gap-2">
                <Landmark className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
                <span>{aboutData.education.university}</span>
              </p>
              <p className="text-gray-400 mb-3 flex items-start gap-2">
                <Building2 className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
                <span>{aboutData.education.institute}</span>
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium">
                <Award className="w-4 h-4" />
                <span>{aboutData.education.scoreSummary}</span>
              </div>
            </div>

            {/* Expertise Card */}
            <div className="bg-gray-900 backdrop-blur-sm rounded-2xl p-8 shadow-xl mb-6 border border-gray-800 hover:border-amber-500 hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-300">
              <div className="flex items-center gap-2 mb-4">
                <Code2 className="w-6 h-6 text-amber-500" />
                <h4 className="text-xl font-bold text-white">Technical Expertise</h4>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">
                Passionate about enhancing my coding skills and developing innovative web applications. I specialize in building WebApps and Websites using the <span className="font-semibold text-amber-500">{aboutData.expertise.specialization}</span>.
              </p>
              <div className="flex flex-wrap gap-2">
                {aboutData.expertise.stack.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-sm font-medium hover:bg-amber-500/20 hover:scale-105 transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Leadership & Experience Card */}
            <div className="bg-gray-900 backdrop-blur-sm rounded-2xl p-8 shadow-xl mb-6 border border-gray-800 hover:border-amber-500 hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-300">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-6 h-6 text-amber-500" />
                <h4 className="text-xl font-bold text-white">Experience &amp; Leadership</h4>
              </div>
              <p className="text-gray-300 leading-relaxed mb-3">
                <span className="font-semibold text-amber-500">{aboutData.leadership.role}</span>
              </p>
              <p className="text-gray-400">
                Focused on {aboutData.leadership.skills.join(", ")}. Passionate about {aboutData.leadership.values.join(", ")}.
              </p>
            </div>

            {/* Contact Info Card */}
            <div className="bg-amber-500 hover:bg-amber-600 rounded-2xl p-8 shadow-xl text-black transition-colors duration-300">
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Mail className="w-6 h-6" />
                Get in Touch
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{aboutData.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{aboutData.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translate(-50%, 20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }
      `}</style>
    </section>
  );
};

export default About;