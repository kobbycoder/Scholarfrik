"use client";
import { useState, Fragment, useEffect } from "react";
import { usePathname } from "next/navigation";
import { navigationLinks } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import Container from "./Container";
import NotificationDropdown from "../notifications/NotificationDropdown";
import { useSession, signOut } from "next-auth/react";
import { Dialog, Transition } from "@headlessui/react";
import { Menu, X, Search, Home, UserPlus, Compass, LogOut, Calendar } from "lucide-react";
import SearchModal from "./SearchModal";

const Navbar = () => {
  const pathname = usePathname();
  const { status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const isAuthenticated = status === "authenticated";
  const isLandingPage = pathname === "/";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchModalOpen(true);
  };

  // Keyboard shortcut for search (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };

    globalThis.addEventListener("keydown", handleKeyDown);
    return () => globalThis.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navigations = navigationLinks.map((link, index) => (
    <Link
      className={`lg:text-sm text-scholarfrik-white hover:text-scholarfrik-accent transition-all duration-300 hover:scale-105 relative group`}
      key={index}
      href={link.href}
      onClick={() => setMobileMenuOpen(false)}
    >
      <li className="relative">
        {link.label}
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-scholarfrik-accent transition-all duration-300 group-hover:w-full"></span>
      </li>
    </Link>
  ));

  return (
    <div className="bg-scholarfrik-primary sticky top-0 z-50 shadow-lg">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-3">
            <Image
              src={"/images/logo-africa-left.png"}
              alt="logo"
              width={120}
              height={60}
              className="object-contain"
            />
          </div>

          {/* Mobile Search Icon - Only show on mobile when authenticated */}
          {!isLandingPage && isAuthenticated && (
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="md:hidden p-2 rounded-full hover:bg-scholarfrik-secondary/20 transition-colors text-scholarfrik-white hover:text-scholarfrik-accent"
              aria-label="Open search"
            >
              <Search className="h-6 w-6" />
            </button>
          )}

          {/* Desktop Navigation Links or Search - Center */}
          {isLandingPage ? (
            // On landing page: show nav links for everyone
            <nav className="hidden lg:flex">
              <ul className="flex items-center space-x-8">{navigations}</ul>
            </nav>
          ) : isAuthenticated ? (
            // On other pages when authenticated: show search
            <div className="hidden md:flex flex-1 max-w-md mx-4 lg:mx-8 items-center space-x-2">
              {/* Home Icon */}
              <Link
                href="/"
                className="p-2 rounded-full hover:bg-scholarfrik-secondary/20 transition-colors text-scholarfrik-white hover:text-scholarfrik-accent"
                aria-label="Go to home"
              >
                <Home className="h-5 w-5" />
              </Link>

              {/* Search */}
              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                className="flex-1 relative"
                aria-label="Open search"
              >
                <div className="relative cursor-pointer">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search..."
                    readOnly
                    className="w-full pl-9 pr-16 py-1.5 bg-white text-gray-900 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent text-sm cursor-pointer pointer-events-none"
                  />
                  <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold text-gray-500 bg-gray-100 border border-gray-200 rounded pointer-events-none">
                    ⌘K
                  </kbd>
                </div>
              </button>
            </div>
          ) : (
            // On other pages when not authenticated: show nav links
            <nav className="hidden lg:flex">
              <ul className="flex items-center space-x-8">{navigations}</ul>
            </nav>
          )}

          {/* Desktop Right Side - Add Colleague, Notifications, Auth */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Discover Icon (only on landing page when authenticated) */}
            {isLandingPage && isAuthenticated && (
              <Link
                href="/posts"
                className="p-2 flex items-center gap-1 px-2 rounded-full bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Go to Discover"
                title="Discover"
              >
                Discover
                <Compass className="h-5 w-5" />
              </Link>
            )}

            {/* Add Colleague/Follow Button (only when authenticated and NOT on landing page) */}
            {!isLandingPage && isAuthenticated && (
              <Link
                href="/discover/search"
                className="p-2 rounded-full hover:bg-scholarfrik-secondary/20 transition-colors text-scholarfrik-white hover:text-scholarfrik-accent"
                aria-label="Add colleague"
              >
                <UserPlus className="h-5 w-5" />
              </Link>
            )}

            {/* Notifications Bell (only when authenticated and NOT on landing page) */}
            {!isLandingPage && isAuthenticated && <NotificationDropdown />}

            {/* Auth Section */}
            {!isAuthenticated && (
              <div className="flex items-center space-x-3">
                <Link href="/login">
                  <Button
                    className="rounded-full border border-scholarfrik-accent cursor-pointer text-scholarfrik-accent transition-all duration-300 px-6 py-2 font-medium hover:scale-105 hover:shadow-lg hover:bg-scholarfrik-accent hover:text-scholarfrik-primary"
                    variant={"outline"}
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="rounded-full bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 cursor-pointer text-white transition-all duration-300 px-6 py-2 font-medium hover:scale-105 hover:shadow-lg">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            {/* Discover Icon - Visible on mobile when authenticated on landing page */}
            {isLandingPage && isAuthenticated && (
              <Link
                href="/posts"
                className="p-2 rounded-full bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white transition-all duration-300 hover:scale-110"
                aria-label="Go to Discover"
              >
                <Compass className="h-5 w-5" />
              </Link>
            )}
            {/* Home Icon - Visible on mobile when authenticated and not on landing page */}
            {!isLandingPage && isAuthenticated && (
              <Link
                href="/"
                className="p-2 rounded-full hover:bg-scholarfrik-secondary/20 transition-colors text-scholarfrik-white hover:text-scholarfrik-accent"
                aria-label="Go to home"
              >
                <Home className="h-5 w-5" />
              </Link>
            )}
            {/* Notifications - Visible on mobile when authenticated and not on landing page */}
            {!isLandingPage && isAuthenticated && <NotificationDropdown />}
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
                        {/* Mobile: On landing page, show nav links for everyone */}
                        {isLandingPage ? (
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
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                            {/* Discover Icon for authenticated users on landing page */}
                            {isAuthenticated && (
                              <>
                                <Link
                                  href="/posts"
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex items-center justify-center space-x-2 px-4 py-3 rounded-lg bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white transition-all duration-200 font-medium"
                                  aria-label="Go to Discover"
                                >
                                  <Compass className="h-5 w-5" />
                                  <span>Discover</span>
                                </Link>
                                <button
                                  onClick={async () => {
                                    setMobileMenuOpen(false);
                                    await signOut({ callbackUrl: "/" });
                                  }}
                                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200 font-medium border border-red-500/30 cursor-pointer"
                                >
                                  <LogOut className="h-5 w-5" />
                                  <span>Logout</span>
                                </button>
                              </>
                            )}
                          </nav>
                        ) : isAuthenticated ? (
                          /* Mobile Search (for authenticated users on other pages) */
                          <div className="mb-6 flex items-center space-x-2">
                            <Link
                              href="/"
                              onClick={() => setMobileMenuOpen(false)}
                              className="p-2 rounded-lg hover:bg-scholarfrik-secondary/20 transition-colors text-scholarfrik-white"
                            >
                              <Home className="h-5 w-5" />
                            </Link>
                            <form onSubmit={handleSearch} className="flex-1">
                              <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                  type="text"
                                  placeholder="Search..."
                                  value={searchQuery}
                                  onChange={(e) =>
                                    setSearchQuery(e.target.value)
                                  }
                                  className="w-full pl-10 pr-4 py-3 bg-white text-gray-900 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent"
                                />
                              </div>
                            </form>
                          </div>
                        ) : (
                          /* Mobile Navigation (for non-authenticated users on other pages) */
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
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          </nav>
                        )}

                        {/* Mobile Auth Section */}
                        <div className="mt-8 pt-6 border-t border-scholarfrik-gray-700">
                          {isAuthenticated && !isLandingPage && (
                            <div className="space-y-4">
                              <div className="flex items-center justify-center space-x-4">
                                <Link
                                  href="/discover/search"
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="p-2 rounded-full hover:bg-scholarfrik-secondary/20 transition-colors text-scholarfrik-white"
                                >
                                  <UserPlus className="h-5 w-5" />
                                </Link>
                                <NotificationDropdown />
                              </div>
                              <Link
                                href="/posts?tab=events"
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg text-scholarfrik-white hover:bg-scholarfrik-secondary/20 transition-all duration-200 font-medium"
                              >
                                <Calendar className="h-5 w-5" />
                                <span>Events</span>
                              </Link>
                              <button
                                onClick={async () => {
                                  setMobileMenuOpen(false);
                                  await signOut({ callbackUrl: "/" });
                                }}
                                className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200 font-medium border border-red-500/30 cursor-pointer"
                              >
                                <LogOut className="h-5 w-5" />
                                <span>Logout</span>
                              </button>
                            </div>
                          )}
                          {!isAuthenticated && (
                            <div className="space-y-4">
                              <Link
                                href="/login"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                <Button className="w-full rounded-lg bg-scholarfrik-secondary hover:bg-scholarfrik-secondary-dark text-white px-6 py-3 font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg">
                                  Login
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
                                  Sign Up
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
                                support@scholafrik.com
                              </p>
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

      {/* Search Modal */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </div>
  );
};

export default Navbar;
