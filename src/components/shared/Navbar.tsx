"use client";
import { navigationLinks } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import Container from "./Container";
import ThemeToggle from "./ThemeToggle";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const { t } = useLanguage();

  const navigations = navigationLinks.map((link, index) => (
    <Link
      className={`lg:text-sm text-scholarfrik-white hover:text-scholarfrik-accent transition-colors duration-200`}
      key={index}
      href={link.href}
    >
      <li>{t(link.label.toLowerCase().replace(" ", "."))}</li>
    </Link>
  ));

  return (
    <div className="bg-scholarfrik-primary sticky top-0 z-50 shadow-lg">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Image
              src={"/images/logo-africa-left.png"}
              alt="logo"
              width={150}
              height={80}
              className="object-contain"
            />
          </div>

          {/* Navigation Links - Center */}
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-8">{navigations}</ul>
          </nav>

          {/* Right Side - Language, Theme, Auth */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <LanguageSelector />

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Login Button */}
            <Button
              className="rounded-full border border-scholarfrik-accent cursor-pointer text-scholarfrik-accent transition-all duration-200 px-6 py-2 font-medium"
              variant={"outline"}
            >
              {t("auth.login")}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
