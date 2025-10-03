import Container from "@/components/shared/Container";
import { miniTestimonials, trendingCommunitiesWithImages } from "@/constants";
import { Button } from "@headlessui/react";
import Image from "next/image";

const HomeContent = () => {
  return (
    <div className="flex flex-col space-y-4">
      {/* top section */}
      <div className="py-3 lg:py-6">
        <Container>
          <div className="flex flex-col space-y-4">
            <div>
              <h1 className="text-lg lg:text-2xl font-medium tracking-tight">
                Trending Communities
              </h1>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-5">
              {trendingCommunitiesWithImages.map((community, index) => (
                <div key={index} className="flex flex-col space-y-4">
                  <Image
                    src={community.image}
                    alt="community-image"
                    width={650}
                    height={400}
                    className="object-cover rounded-xl"
                  />
                  <span className="flex flex-col space-y-4">
                    <p className="text-xs lg:text-sm font-normal">
                      {community.description}
                    </p>
                    <Button
                      className={
                        "px-6 py-2.5 rounded bg-scholarfrik-secondary hover:bg-scholarfrik-secondary-dark cursor-pointer"
                      }
                    >
                      Join now
                    </Button>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* middle section */}
      {/* wanted to add custom background for both themes but it wasn't working. */}
      <div className="py-4 lg:py-8">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            {/* left */}
            <div className="lg:h-[45vh] flex flex-col space-y-6">
              {/* content */}
              <div className="flex flex-col space-y-2">
                <p className="text-lg lg:text-xl font-medium tracking-tight">
                  Lorem, ipsum.
                </p>
                <h1 className="text-3xl lg:text-5xl font-semibold tracking-tight">
                  Epic Feeds,{" "}
                  <span className="block text-scholarfrik-secondary">
                    Always Reliable
                  </span>
                </h1>
                <p className="text-sm font-medium">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quam
                  optio ipsam aliquid quas quasi.
                </p>
              </div>
              {/* button */}
              <div>
                <Button
                  className={
                    "px-6 py-2.5 rounded bg-scholarfrik-secondary hover:bg-scholarfrik-secondary-dark cursor-pointer"
                  }
                >
                  Get started
                </Button>
              </div>
            </div>

            {/* middle */}
            <div className="lg:h-[45vh] relative">
              <Image
                src={"/images/medium-girls.jpg"}
                alt="hero-content-image"
                width={650}
                height={400}
                className="object-cover rounded-2xl lg:h-full lg:w-auto"
              />
            </div>

            {/* right */}
            <div className="lg:h-[45vh]">
              <div className="flex flex-col space-y-4">
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus
                  soluta sed voluptates repudiandae eaque. Omnis cupiditate
                  officiis esse.
                </p>
                <div className="flex flex-col space-y-4 lg:space-y-6">
                  {/* active users */}
                  <span>
                    <p className="uppercase font-medium">Active Users.</p>
                    <p className="text-4xl font-semibold">17.5M+</p>
                  </span>
                  {/* active countries */}
                  <span>
                    <p className="uppercase font-medium">Active Countries.</p>
                    <p className="text-4xl font-semibold">25</p>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* bottom section */}
      <div className="mb-4 lg:mb-6">
        <Container>
          <div>
            {/* some images */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {miniTestimonials.map((testimonial, index) => (
                <div key={index} className="flex flex-col space-y-3">
                  <Image
                    src={testimonial.image}
                    alt="testimonial-image"
                    width={650}
                    height={400}
                    className="object-cover rounded-xl h-[20vh]"
                  />
                  <span className="flex flex-col">
                    <h1 className="font-semibold uppercase tracking-tight">
                      {testimonial.name}
                    </h1>
                    <p className="text-sm">{testimonial.course}</p>
                  </span>
                </div>
              ))}

              {/* lil intro */}
              <div className="flex flex-col space-y-2">
                <p className="font-medium uppercase">Lorem, ipsum dolor.</p>
                <h1 className="text-3xl lg:text-5xl font-semibold tracking-tight">
                  United Voices,{" "}
                  <span className="block text-scholarfrik-secondary">
                    Limitless Stories
                  </span>
                </h1>
                <Button
                  className={
                    "lg:w-fit px-6 py-2.5 rounded bg-scholarfrik-secondary hover:bg-scholarfrik-secondary-dark cursor-pointer"
                  }
                >
                  View more
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default HomeContent;
