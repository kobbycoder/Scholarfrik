"use client";

import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import { useLanguage } from "@/contexts/LanguageContext";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-black text-white">
      <Container>
        <div className="py-6 sm:py-8 md:py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12 mb-8 md:mb-12">
            {/* Company Info Column */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-3 mb-4 md:mb-6">
                <Image
                  src="/images/logo-africa-left-brown.png"
                  alt="Scholarfrik Logo"
                  width={120}
                  height={32}
                  className="object-contain md:w-[150px] md:h-[40px]"
                />
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed text-sm md:text-base max-w-sm mx-auto md:mx-0">
                Connecting African students worldwide to foster academic
                collaboration, share research, and build lasting professional
                networks.
              </p>

              {/* Social Media Links */}
              <div className="flex justify-center md:justify-start space-x-3">
                <Link
                  href="https://facebook.com/scholarfrik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-500 transition-all duration-300 p-2 hover:bg-gray-800 rounded-lg"
                >
                  <span className="sr-only">Facebook</span>
                  <Facebook className="h-5 w-5" />
                </Link>
                <Link
                  href="https://instagram.com/scholarfrik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-pink-500 transition-all duration-300 p-2 hover:bg-gray-800 rounded-lg"
                >
                  <span className="sr-only">Instagram</span>
                  <Instagram className="h-5 w-5" />
                </Link>
                <Link
                  href="https://linkedin.com/company/scholarfrik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-600 transition-all duration-300 p-2 hover:bg-gray-800 rounded-lg"
                >
                  <span className="sr-only">LinkedIn</span>
                  <Linkedin className="h-5 w-5" />
                </Link>
                <Link
                  href="https://twitter.com/scholarfrik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-sky-400 transition-all duration-300 p-2 hover:bg-gray-800 rounded-lg"
                >
                  <span className="sr-only">Twitter</span>
                  <Twitter className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold text-scholarfrik-accent mb-4 md:mb-6">
                Quick Links
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/pricing"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    Membership Plans
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    Study Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    {t("about")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    {t("contact")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    {t("blog")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Community Column */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold text-scholarfrik-accent mb-4 md:mb-6">
                Community
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/study-groups"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    Study Groups
                  </Link>
                </li>
                <li>
                  <Link
                    href="/research-collaboration"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    Research Collaboration
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mentorship"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    Mentorship Program
                  </Link>
                </li>
                <li>
                  <Link
                    href="/events"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    Academic Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/success-stories"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    Success Stories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/scholarships"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                  >
                    Scholarship Opportunities
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Information Section */}
          <div className="border-t border-gray-700 pt-6 md:pt-8 mb-8 md:mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              <div className="text-center md:text-left">
                <h4 className="text-scholarfrik-accent font-medium mb-2">
                  Email Support
                </h4>
                <Link
                  href="mailto:support@scholarfrik.com"
                  className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                >
                  support@scholarfrik.com
                </Link>
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-scholarfrik-accent font-medium mb-2">
                  Phone Support
                </h4>
                <Link
                  href="tel:+1-800-SCHOLAR"
                  className="text-gray-300 hover:text-scholarfrik-accent transition-all duration-300 hover:translate-x-1 hover:scale-105"
                >
                  +1-800-SCHOLAR
                </Link>
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-scholarfrik-accent font-medium mb-2">
                  Global Campus
                </h4>
                <span className="text-gray-300">Pan-African Education Hub</span>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="border-t border-gray-700 pt-6 md:pt-8 mb-8 md:mb-12"></div>
          <div className="text-center">
            <h3 className="text-lg md:text-xl font-semibold text-scholarfrik-accent mb-3 md:mb-4">
              Stay Connected
            </h3>
            <p className="text-gray-300 mb-4 md:mb-6 text-sm md:text-base px-4 max-w-lg mx-auto">
              Get the latest updates on scholarships, research opportunities,
              and African student success stories.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-sm sm:max-w-md mx-auto px-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-3 md:px-4 py-2 md:py-3 rounded-lg bg-scholarfrik-gray-700 border border-scholarfrik-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent text-sm md:text-base"
              />
              <button className="px-4 md:px-6 py-2 md:py-3 bg-scholarfrik-secondary hover:bg-scholarfrik-secondary-dark text-white rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm md:text-base cursor-pointer">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © 2025 Scholarfrik. All rights reserved.
            </div>

            <div className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-4 text-sm text-gray-400 text-center">
              <span>Made with ❤️ for African students</span>
              <span className="hidden sm:inline">•</span>
              <span>Connecting minds across the continent</span>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
