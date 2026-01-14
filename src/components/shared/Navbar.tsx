"use client";
import { useState, Fragment } from "react";
import { useRouter } from "next/navigation";
import { navigationLinks } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import Container from "./Container";
import ThemeToggle from "./ThemeToggle";
import LanguageSelector from "./LanguageSelector";
import NotificationDropdown from "../notifications/NotificationDropdown";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSession, signOut } from "next-auth/react";
import { Dialog, Transition, Menu as HeadlessMenu } from "@headlessui/react";
import {
  Menu,
  X,
  LogOut,
  User,
  ChevronDown,
  Compass,
  MessageCircle,
  Search,
} from "lucide-react";

const Navbar = () => {
  const { t } = useLanguage();
  const router = useRouter();
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const isAuthenticated = status === "authenticated";
  const user = session?.user;

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results or filter feed
      router.push(`/discover?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navigations = navigationLinks.map((link, index) => (
    <Link
      className={`lg:text-sm text-scholarfrik-white hover:text-scholarfrik-accent transition-all duration-300 hover:scale-105 relative group`}
      key={index}
      href={link.href}
      onClick={() => setMobileMenuOpen(false)}
    >
      <li className="relative">
        {t(link.label.toLowerCase().replace(" ", "."))}
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-scholarfrik-accent transition-all duration-300 group-hover:w-full"></span>
      </li>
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
              width={120}
              height={60}
              className="object-contain"
            />
          </div>

          {/* Desktop Navigation Links or Search - Center */}
          {isAuthenticated ? (
            <div className="hidden md:flex flex-1 max-w-2xl mx-4 lg:mx-8">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 md:pl-10 pr-4 py-1.5 md:py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent text-sm md:text-base"
                  />
                </div>
              </form>
            </div>
          ) : (
            <nav className="hidden lg:flex">
              <ul className="flex items-center space-x-8">{navigations}</ul>
            </nav>
          )}

          {/* Desktop Right Side - Language, Theme, Notifications, Auth */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Language Selector */}
            <LanguageSelector />

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Notifications Bell (only when authenticated) */}
            {isAuthenticated && <NotificationDropdown />}

            {/* Auth Section */}
            {isAuthenticated ? (
              <HeadlessMenu as="div" className="relative">
                <HeadlessMenu.Button className="flex items-center space-x-2 rounded-full bg-scholarfrik-secondary/20 hover:bg-scholarfrik-secondary/30 px-3 py-2 transition-all duration-300 hover:shadow-lg group">
                  {/* Avatar */}
                  <div className="h-8 w-8 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold text-sm ring-2 ring-scholarfrik-accent/20 group-hover:ring-scholarfrik-accent/40 transition-all duration-300">
                    {user?.image ? (
                      <Image
                        src={user.image}
                        alt={user?.name || "User"}
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                    ) : (
                      <span>
                        {user?.name
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()
                          .slice(0, 2) ||
                          user?.email?.[0].toUpperCase() ||
                          "U"}
                      </span>
                    )}
                  </div>
                  {/* User Name */}
                  <div className="hidden md:flex items-center space-x-1">
                    <span className="text-sm font-medium text-scholarfrik-white">
                      {user?.name?.split(" ")[0] || user?.email?.split("@")[0]}
                    </span>
                    <ChevronDown className="h-4 w-4 text-scholarfrik-white group-hover:text-scholarfrik-accent transition-colors duration-300" />
                  </div>
                </HeadlessMenu.Button>

                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-200"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-150"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <HeadlessMenu.Items className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden">
                    <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {user?.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {user?.email}
                      </p>
                    </div>

                    <div className="py-1">
                      <HeadlessMenu.Item>
                        {({ active }) => (
                          <Link
                            href="/dashboard"
                            className={`${
                              active
                                ? "bg-scholarfrik-accent/10 text-scholarfrik-accent"
                                : "text-gray-700 dark:text-gray-300"
                            } flex items-center px-4 py-2 text-sm transition-colors duration-150`}
                          >
                            <User className="h-4 w-4 mr-3" />
                            Profile
                          </Link>
                        )}
                      </HeadlessMenu.Item>

                      <HeadlessMenu.Item>
                        {({ active }) => (
                          <Link
                            href="/discover"
                            className={`${
                              active
                                ? "bg-scholarfrik-accent/10 text-scholarfrik-accent"
                                : "text-gray-700 dark:text-gray-300"
                            } flex items-center px-4 py-2 text-sm transition-colors duration-150`}
                          >
                            <Compass className="h-4 w-4 mr-3" />
                            Discover
                          </Link>
                        )}
                      </HeadlessMenu.Item>

                      <HeadlessMenu.Item>
                        {({ active }) => (
                          <Link
                            href="/messages"
                            className={`${
                              active
                                ? "bg-scholarfrik-accent/10 text-scholarfrik-accent"
                                : "text-gray-700 dark:text-gray-300"
                            } flex items-center px-4 py-2 text-sm transition-colors duration-150`}
                          >
                            <MessageCircle className="h-4 w-4 mr-3" />
                            Messages
                          </Link>
                        )}
                      </HeadlessMenu.Item>

                      <HeadlessMenu.Item>
                        {({ active }) => (
                          <button
                            onClick={handleLogout}
                            className={`${
                              active
                                ? "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
                                : "text-gray-700 dark:text-gray-300"
                            } flex items-center w-full px-4 py-2 text-sm transition-colors duration-150`}
                          >
                            <LogOut className="h-4 w-4 mr-3" />
                            Logout
                          </button>
                        )}
                      </HeadlessMenu.Item>
                    </div>
                  </HeadlessMenu.Items>
                </Transition>
              </HeadlessMenu>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/login">
                  <Button
                    className="rounded-full border border-scholarfrik-accent cursor-pointer text-scholarfrik-accent transition-all duration-300 px-6 py-2 font-medium hover:scale-105 hover:shadow-lg hover:bg-scholarfrik-accent hover:text-scholarfrik-primary"
                    variant={"outline"}
                  >
                    {t("auth.login")}
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="rounded-full bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 cursor-pointer text-white transition-all duration-300 px-6 py-2 font-medium hover:scale-105 hover:shadow-lg">
                    {t("auth.signup")}
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            {/* Mobile Language & Theme */}
            <div className="flex items-center space-x-2">
              <LanguageSelector />
              <ThemeToggle />
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-scholarfrik-white hover:text-scholarfrik-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-scholarfrik-accent transition-all duration-300 hover:scale-110 hover:rotate-90"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu
                className="block h-6 w-6 transition-transform duration-300"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      <Transition.Root show={mobileMenuOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50 lg:hidden"
          onClose={setMobileMenuOpen}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
                <Transition.Child
                  as={Fragment}
                  enter="transform transition ease-out duration-300"
                  enterFrom="translate-x-full opacity-0"
                  enterTo="translate-x-0 opacity-100"
                  leave="transform transition ease-in duration-200"
                  leaveFrom="translate-x-0 opacity-100"
                  leaveTo="translate-x-full opacity-0"
                >
                  <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                    <div className="flex h-full flex-col overflow-y-scroll bg-scholarfrik-primary-dark py-6 shadow-xl">
                      <div className="px-4 sm:px-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3">
                            <Image
                              src={"/images/logo-africa-left.png"}
                              alt="logo"
                              width={100}
                              height={50}
                              className="object-contain"
                            />
                          </div>
                          <div className="ml-3 flex h-7 items-center">
                            <button
                              type="button"
                              className="rounded-md bg-scholarfrik-primary-dark text-scholarfrik-white hover:text-scholarfrik-accent focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              <span className="sr-only">Close panel</span>
                              <X className="h-6 w-6" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="relative mt-6 flex-1 px-4 sm:px-6">
                        {/* Mobile Search (for authenticated users) */}
                        {isAuthenticated ? (
                          <div className="mb-6">
                            <form onSubmit={handleSearch} className="w-full">
                              <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                  type="text"
                                  placeholder="Search..."
                                  value={searchQuery}
                                  onChange={(e) =>
                                    setSearchQuery(e.target.value)
                                  }
                                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent"
                                />
                              </div>
                            </form>
                          </div>
                        ) : (
                          /* Mobile Navigation (for non-authenticated users) */
                          <nav className="space-y-6">
                            <div className="space-y-2">
                              {navigationLinks.map((link, index) => (
                                <Link
                                  key={index}
                                  href={link.href}
                                  className="block px-3 py-2 rounded-md text-base font-medium text-scholarfrik-white hover:text-scholarfrik-accent hover:bg-scholarfrik-primary transition-all duration-200 hover:translate-x-1"
                                  onClick={() => setMobileMenuOpen(false)}
                                  style={{
                                    animationDelay: `${index * 50}ms`,
                                    animation:
                                      "fadeInUp 0.3s ease-out forwards",
                                  }}
                                >
                                  {t(
                                    link.label.toLowerCase().replace(" ", ".")
                                  )}
                                </Link>
                              ))}
                            </div>
                          </nav>
                        )}

                        {/* Mobile Auth Section */}
                        <div className="mt-8 pt-6 border-t border-scholarfrik-gray-700">
                          {isAuthenticated ? (
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3 text-scholarfrik-white bg-scholarfrik-secondary/20 rounded-lg p-3">
                                {/* Avatar */}
                                <div className="h-10 w-10 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold flex-shrink-0">
                                  {user?.image ? (
                                    <Image
                                      src={user.image}
                                      alt={user?.name || "User"}
                                      width={40}
                                      height={40}
                                      className="rounded-full"
                                    />
                                  ) : (
                                    <span>
                                      {user?.name
                                        ?.split(" ")
                                        .map((n) => n[0])
                                        .join("")
                                        .toUpperCase()
                                        .slice(0, 2) ||
                                        user?.email?.[0].toUpperCase() ||
                                        "U"}
                                    </span>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium truncate">
                                    {user?.name || "User"}
                                  </p>
                                  <p className="text-sm text-gray-300 truncate">
                                    {user?.email}
                                  </p>
                                </div>
                              </div>

                              <Link
                                href="/dashboard"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                <Button className="w-full rounded-lg bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white px-6 py-3 font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg">
                                  <User className="h-4 w-4 mr-2" />
                                  Profile
                                </Button>
                              </Link>

                              <Link
                                href="/discover"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                <Button className="w-full rounded-lg bg-scholarfrik-secondary hover:bg-scholarfrik-secondary/90 text-white px-6 py-3 font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg">
                                  <Compass className="h-4 w-4 mr-2" />
                                  Discover
                                </Button>
                              </Link>

                              <Link
                                href="/messages"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                <Button className="w-full rounded-lg bg-scholarfrik-secondary hover:bg-scholarfrik-secondary/90 text-white px-6 py-3 font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg">
                                  <MessageCircle className="h-4 w-4 mr-2" />
                                  Messages
                                </Button>
                              </Link>

                              <Button
                                onClick={() => {
                                  handleLogout();
                                  setMobileMenuOpen(false);
                                }}
                                variant="outline"
                                className="w-full rounded-lg border border-red-400 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 px-6 py-3 font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg"
                              >
                                <LogOut className="h-4 w-4 mr-2" />
                                Logout
                              </Button>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <Link
                                href="/login"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                <Button className="w-full rounded-lg bg-scholarfrik-secondary hover:bg-scholarfrik-secondary-dark text-white px-6 py-3 font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg">
                                  {t("auth.login")}
                                </Button>
                              </Link>
                              <Link
                                href="/signup"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                <Button
                                  variant="outline"
                                  className="w-full rounded-lg border border-scholarfrik-accent text-scholarfrik-accent hover:bg-scholarfrik-accent hover:text-scholarfrik-primary px-6 py-3 font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg"
                                >
                                  {t("auth.signup")}
                                </Button>
                              </Link>
                            </div>
                          )}
                        </div>

                        {/* Mobile Contact Info */}
                        <div className="mt-8 pt-6 border-t border-scholarfrik-gray-700">
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-scholarfrik-accent font-medium">
                                Email:
                              </span>
                              <p className="text-gray-300">
                                support@scholarfrik.com
                              </p>
                            </div>
                            <div>
                              <span className="text-scholarfrik-accent font-medium">
                                Phone:
                              </span>
                              <p className="text-gray-300">+1-800-SCHOLAR</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </div>
  );
};

export default Navbar;
