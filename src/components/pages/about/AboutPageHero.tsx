import React from "react";
import Container from "../../shared/Container";
import { Button } from "../../ui/button";
import {
  ArrowRight,
  Users,
  GraduationCap,
  Globe2,
  Handshake,
  UserRound,
  Target,
  Eye,
} from "lucide-react";
import Image from "next/image";

const AboutPageHero = () => {
  const stats = [
    {
      icon: Users,
      value: "450K+",
      label: "Active Students",
    },
    {
      icon: GraduationCap,
      value: "2.5K+",
      label: "Programs & Majors",
    },
    {
      icon: Handshake,
      value: "18K+",
      label: "Study Groups Formed",
    },
    {
      icon: Globe2,
      value: "120+",
      label: "Countries Represented",
    },
  ];

  return (
    <div>
      {/* hero */}
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items-center py-4">
          {/* info */}
          <div className="flex flex-col space-y-4 order-2 lg:order-1">
            {/* header and description */}
            <div className="">
              <h1 className="text-3xl lg:text-5xl capitalize mb-6 font-medium lg:font-semibold">
                Explore your{" "}
                <span className="text-scholarfrik-secondary">knowledge</span>{" "}
                <span className="block">
                  start your{" "}
                  <span className="text-scholarfrik-secondary">journey</span>{" "}
                  with us
                </span>
              </h1>
              <p className="text-sm lg:text-lg">
                Connect with African students across the globe. Find classmates,
                collaborate on research, and form study groups. Your academic
                network starts here.
              </p>
            </div>
            {/* buttons */}
            <div className="flex items-center justify-center lg:justify-normal space-x-8 my-2 lg:mt-4">
              <Button className="rounded-full h-[45px] bg-scholarfrik-secondary-dark cursor-pointer text-white">
                Get Started
              </Button>
              <Button
                variant={"outline"}
                className="rounded-full h-[45px] border border-scholarfrik-accent text-scholarfrik-accent cursor-pointer"
              >
                Discover More{" "}
                <span>
                  {" "}
                  <ArrowRight />{" "}
                </span>
              </Button>
            </div>
          </div>

          {/* image */}
          <div className="order-1 lg:order-2">
            <Image
              src={"/images/about-hero-image.png"}
              alt=""
              width={800}
              height={550}
              className="object-contain"
            />
          </div>
        </div>
      </Container>

      {/* stats cards */}
      <div>
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 py-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl p-5 bg-scholarfrik-secondary backdrop-blur border border-black/5 shadow-md flex items-center gap-4"
              >
                {/* blended illustration badge */}
                <div className="relative h-12 w-12 shrink-0">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-scholarfrik-secondary to-scholarfrik-accent" />
                  <div className="absolute -top-1 -left-1 h-3 w-3 rounded-full bg-scholarfrik-secondary-dark/90" />
                  <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-md rotate-12 bg-scholarfrik-accent/90" />
                  <item.icon className="absolute inset-0 m-auto h-6 w-6 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-extrabold tracking-tight text-black dark:text-white">
                    {item.value}
                  </span>
                  <span className="text-sm text-white">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* mission and vision */}
      <div className="py-8 lg:py-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {/* mission */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-scholarfrik-secondary/10 via-scholarfrik-secondary/5 to-scholarfrik-accent/10 p-5 sm:p-6 lg:p-8 border border-scholarfrik-secondary/30 hover:border-scholarfrik-secondary/60 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-scholarfrik-secondary/20">
              {/* animated background elements */}
              <div className="absolute -top-4 -right-4 h-16 w-16 rounded-full bg-scholarfrik-secondary/20 blur-xl group-hover:scale-150 transition-transform duration-700" />
              <div className="absolute -bottom-2 -left-2 h-12 w-12 rounded-full bg-scholarfrik-accent/20 blur-lg group-hover:scale-125 transition-transform duration-700" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-br from-scholarfrik-secondary to-scholarfrik-secondary-dark flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                    <Target className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">
                    Our Mission
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Connect African students globally. Bridge traditional learning
                  with modern collaboration through meaningful peer connections
                  and shared knowledge.
                </p>
              </div>
            </div>

            {/* vision */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-scholarfrik-accent/10 via-scholarfrik-accent/5 to-scholarfrik-secondary/10 p-5 sm:p-6 lg:p-8 border border-scholarfrik-accent/30 hover:border-scholarfrik-accent/60 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-scholarfrik-accent/20">
              {/* animated background elements */}
              <div className="absolute -top-4 -left-4 h-16 w-16 rounded-full bg-scholarfrik-accent/20 blur-xl group-hover:scale-150 transition-transform duration-700" />
              <div className="absolute -bottom-2 -right-2 h-12 w-12 rounded-full bg-scholarfrik-secondary/20 blur-lg group-hover:scale-125 transition-transform duration-700" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-br from-scholarfrik-accent to-scholarfrik-accent/80 flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                    <Eye className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">
                    Our Vision
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Transform how African students learn and grow together. Create
                  a global network of peers, mentors, and opportunities that
                  accelerate academic success.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* team members */}
      <div className="py-6 lg:py-10">
        <Container>
          <div className="flex flex-col space-y-6">
            <div className="text-center">
              <span className="inline-flex items-center justify-center text-sm tracking-wide text-scholarfrik-accent">
                Our Story
              </span>
              <h2 className="mt-2 text-xl font-semibold">
                The Amazing Team Members{" "}
                <span className="block">Behind Scholarfrik</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 cursor-pointer">
              {[
                { name: "Aisha Okoro", role: "Product Lead" },
                { name: "Kwame Boateng", role: "UI/UX Designer" },
                { name: "Lebo Dlamini", role: "Full‑stack Developer" },
                { name: "Fatou Diallo", role: "Community Manager" },
              ].map((member) => (
                <div
                  key={member.name}
                  className="group cursor-pointer relative rounded-3xl bg-white overflow-hidden dark:border-white/10 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="relative h-52 w-full flex items-center justify-center">
                    <div className="relative h-24 w-24">
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-scholarfrik-secondary to-scholarfrik-accent" />
                      <UserRound className="absolute inset-0 m-auto h-12 w-12 text-white" />
                      <span className="absolute -right-2 top-6 h-3 w-3 rounded-full bg-scholarfrik-secondary-dark" />
                    </div>
                  </div>
                  <div className="p-5 bg-scholarfrik-accent">
                    <p className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-white">
                      {member.name}
                    </p>
                    <p className="text-sm text-white transition-colors duration-300 group-hover:text-white/90">
                      {member.role}
                    </p>
                  </div>
                  {/* hover highlight band */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 py-4 bg-scholarfrik-accent text-white transition-all duration-300 opacity-0 translate-y-2">
                    <p className="text-base font-medium">{member.name}</p>
                    <p className="text-xs opacity-90">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default AboutPageHero;
