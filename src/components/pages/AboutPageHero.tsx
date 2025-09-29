import React from "react";
import Container from "../shared/Container";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { someReasons } from "@/constants";

const AboutPageHero = () => {
  return (
    <div>
      {/* hero */}
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items-center">
          {/* info */}
          <div className="flex flex-col space-y-8 order-2 lg:order-1">
            {/* badge */}
            <span className="w-fit rounded-full text-xs font-semibold p-1.5 bg-scholarfrik-secondary-dark">
              Learn with us
            </span>
            {/* header and description */}
            <div className="">
              <h1 className="text-3xl lg:text-5xl capitalize leading-tight mb-6 font-medium lg:font-semibold">
                Explore your{" "}
                <span className="text-scholarfrik-secondary">knowledge</span>{" "}
                <span className="block">
                  start your{" "}
                  <span className="text-scholarfrik-secondary">journey</span>{" "}
                  with us
                </span>
              </h1>
              <p className="text-sm lg:text-lg">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. At
                quaerat voluptatum officiis culpa quas consectetur iusto commodi
                aliquam, minima sunt!
              </p>
            </div>
            {/* buttons */}
            <div className="flex items-center justify-center lg:justify-normal space-x-8 my-2 lg:mt-4">
              <Button className="rounded-full h-[45px] bg-scholarfrik-secondary-dark cursor-pointer">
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

      {/* some reasons */}
      <div>
        <Container>
          <div className="flex flex-col lg:items-center lg:justify-center space-y-3">
            <div className="my-4 lg:my-6 lg:text-center">
              <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight">
                Reasons to learn with us
              </h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit
                quod earum cum, quae saepe vel!
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
              {someReasons.map((reason, index) => (
                <div
                  key={index}
                  className="rounded-xl p-5 cursor-pointer lg:max-w-md shadow-2xl lg:h-[15vh] flex flex-col space-y-1"
                >
                  {/* icon */}
                  <span>{reason.icon}</span>
                  {/* title */}
                  <h1 className="text-lg font-semibold">{reason.title}</h1>
                  {/* description */}
                  <p>{reason.description}</p>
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
