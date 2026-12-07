import React from "react";
import { ArrowRight, Heart, Mail, MapPin, Phone, Rocket } from "lucide-react";
import {
  FaDev,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTelegramPlane,
} from "react-icons/fa";

// Color constants
const FULL_BLEED_BG = "bg-black";

export default function Footer() {
  const footerData = {
    about: {
      title: "Raheman's Portfolio",
      description: "Thank you for visiting my personal portfolio website. Connect with me over socials.",
      tagline: "Keep Rising. Connect with me over live chat!"
    },
    quickLinks: [
      { href: "/", label: "home" },
      { href: "#about", label: "about" },
      { href: "#experience", label: "experience" },
      { href: "#skillsection", label: "skills" },
      { href: "#education", label: "education" },
      { href: "#projects", label: "projects" },
      { href: "#certificates", label: "certificates" }
    ],
    contact: {
      phone: "+91 8624909682",
      email: "ar4868904@gmail.com",
      location: "Pune, Maharashtra, India"
    },
    socials: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ab-raheman-shaikh-66634025b/",
        icon: "linkedin",
        color: "hover:text-blue-500"
      },
      {
        name: "GitHub",
        url: "https://github.com/Arsk86shaikh",
        icon: "github",
        color: "hover:text-gray-400"
      },
      {
        name: "Telegram",
        url: "https://web.telegram.org/k/",
        icon: "telegram",
        color: "hover:text-blue-400"
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/mr_ar_shaikh_86/",
        icon: "instagram",
        color: "hover:text-pink-500"
      },
      {
        name: "Dev",
        url: "https://dev.to/shaikh_abraheman_6f838c8",
        icon: "dev",
        color: "hover:text-gray-300"
      }
    ],
    credit: {
      text: "Made",
      author: "Ar Developer",
      url: "https://www.linkedin.com/in/ab-raheman-shaikh-66634025b/"
    }
  };

  const renderIcon = (iconName) => {
    const iconClass = "w-5 h-5";
    switch (iconName) {
      case "linkedin":
        return <FaLinkedinIn className={iconClass} />;
      case "github":
        return <FaGithub className={iconClass} />;
      case "telegram":
        return <FaTelegramPlane className={iconClass} />;
      case "instagram":
        return <FaInstagram className={iconClass} />;
      case "dev":
        return <FaDev className={iconClass} />;
      default:
        return null;
    }
  };

  return (
    <footer className={`${FULL_BLEED_BG} w-full py-12 sm:py-16 relative overflow-hidden border-t border-gray-800`}>
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-12">
          
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-amber-500 mb-4">
              {footerData.about.title}
            </h3>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              {footerData.about.description}
            </p>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base flex items-center gap-2">
              <Rocket className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>{footerData.about.tagline}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-amber-500 mb-4">
              Quick Links
            </h3>
            <div className="flex flex-col space-y-2">
              {footerData.quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300 flex items-center gap-2 group text-sm sm:text-base capitalize"
                >
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-amber-500 mb-4">
              Contact Info
            </h3>
            <div className="space-y-3">
              <a
                href={`tel:${footerData.contact.phone}`}
                className="flex items-center gap-3 text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm sm:text-base"
              >
                <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                {footerData.contact.phone}
              </a>

              <a
                href={`mailto:${footerData.contact.email}`}
                className="flex items-center gap-3 text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm sm:text-base break-all"
              >
                <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                {footerData.contact.email}
              </a>

              <div className="flex items-center gap-3 text-gray-400 text-sm sm:text-base">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                {footerData.contact.location}
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-4">
              <div className="flex flex-wrap gap-3">
                {footerData.socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`bg-gray-800 p-3 rounded-full ${social.color} transition-all duration-300 hover:scale-110 hover:bg-gray-700`}
                  >
                    {renderIcon(social.icon)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credit */}
        <div className="border-t border-gray-800 pt-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm sm:text-base flex items-center justify-center gap-2 flex-wrap">
              <span>{footerData.credit.text}</span>
              <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse inline-block" />
              <span>by</span>
              <a
                href={footerData.credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-500 font-semibold hover:text-amber-400 transition-colors duration-300"
              >
                {footerData.credit.author}
              </a>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
      `}</style>
    </footer>
  );
}