"use client";

import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-scholarfrik-primary-dark text-white">
      <Container>
        <div className="py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <Image
                  src="/images/logo-africa-left.png"
                  alt="Scholarfrik Logo"
                  width={150}
                  height={40}
                  className="object-contain"
                />
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">
                Connecting African students worldwide to foster academic
                collaboration, share research, and build lasting professional
                networks.
              </p>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-scholarfrik-accent font-medium">
                    Email:
                  </span>
                  <br />
                  <Link
                    href="mailto:support@scholarfrik.com"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    support@scholarfrik.com
                  </Link>
                </div>
                <div>
                  <span className="text-scholarfrik-accent font-medium">
                    Phone:
                  </span>
                  <br />
                  <Link
                    href="tel:+1-800-SCHOLAR"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    +1-800-SCHOLAR
                  </Link>
                </div>
                <div>
                  <span className="text-scholarfrik-accent font-medium">
                    Address:
                  </span>
                  <br />
                  <span className="text-gray-300">
                    Pan-African Education Hub
                    <br />
                    Global Campus, Africa
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h3 className="text-lg font-semibold text-scholarfrik-accent mb-6">
                Quick Links
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/pricing"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    Membership Plans
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    Study Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    {t("about")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    {t("contact")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    {t("blog")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Community Column */}
            <div>
              <h3 className="text-lg font-semibold text-scholarfrik-accent mb-6">
                Community
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/study-groups"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    Study Groups
                  </Link>
                </li>
                <li>
                  <Link
                    href="/research-collaboration"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    Research Collaboration
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mentorship"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    Mentorship Program
                  </Link>
                </li>
                <li>
                  <Link
                    href="/events"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    Academic Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/success-stories"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    Success Stories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/scholarships"
                    className="text-gray-300 hover:text-scholarfrik-accent transition-colors"
                  >
                    Scholarship Opportunities
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social & Legal Column */}
            <div>
              <h3 className="text-lg font-semibold text-scholarfrik-accent mb-6">
                Connect With Us
              </h3>

              {/* Social Media Links */}
              <div className="mb-6">
                <ul className="space-y-3">
                  <li>
                    <Link
                      href="https://facebook.com/scholarfrik"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-scholarfrik-accent transition-colors flex items-center space-x-2"
                    >
                      <span className="w-4 h-4">📘</span>
                      <span>Facebook</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://instagram.com/scholarfrik"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-scholarfrik-accent transition-colors flex items-center space-x-2"
                    >
                      <span className="w-4 h-4">📷</span>
                      <span>Instagram</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://linkedin.com/company/scholarfrik"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-scholarfrik-accent transition-colors flex items-center space-x-2"
                    >
                      <span className="w-4 h-4">💼</span>
                      <span>LinkedIn</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://twitter.com/scholarfrik"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-scholarfrik-accent transition-colors flex items-center space-x-2"
                    >
                      <span className="w-4 h-4">🐦</span>
                      <span>Twitter</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://youtube.com/scholarfrik"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-scholarfrik-accent transition-colors flex items-center space-x-2"
                    >
                      <span className="w-4 h-4">📺</span>
                      <span>YouTube</span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Legal Links */}
              <div>
                <h4 className="text-sm font-semibold text-scholarfrik-accent mb-3">
                  Legal
                </h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/terms"
                      className="text-gray-400 hover:text-scholarfrik-accent transition-colors text-sm"
                    >
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy"
                      className="text-gray-400 hover:text-scholarfrik-accent transition-colors text-sm"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/cookies"
                      className="text-gray-400 hover:text-scholarfrik-accent transition-colors text-sm"
                    >
                      Cookie Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/gdpr"
                      className="text-gray-400 hover:text-scholarfrik-accent transition-colors text-sm"
                    >
                      GDPR Compliance
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="border-t border-scholarfrik-gray-700 pt-8 mb-8">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-scholarfrik-accent mb-2">
                Stay Connected
              </h3>
              <p className="text-gray-300 mb-6">
                Get the latest updates on scholarships, research opportunities,
                and African student success stories.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg bg-scholarfrik-gray-700 border border-scholarfrik-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent"
                />
                <button className="px-6 py-3 bg-scholarfrik-secondary hover:bg-scholarfrik-secondary-dark text-white rounded-lg font-medium transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-scholarfrik-gray-700 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2025 Scholarfrik. All rights reserved.
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span>Made with ❤️ for African students</span>
                <span>•</span>
                <span>Connecting minds across the continent</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
