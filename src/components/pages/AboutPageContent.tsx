import React from "react";
import Container from "../shared/Container";
import Image from "next/image";
import { Button } from "@headlessui/react";
import { trendingCommunities } from "@/constants";
import { UsersRound } from "lucide-react";

const AboutPageContent = () => {
  return (
    <div className="mt-8 lg:mt-14">
      <Container>
        <div>
          <div className="flex flex-col items-center justify-center">
            {/* service */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-6 items-center">
              {/* image */}
              <div>
                <Image
                  src={"/images/happy-girls.png"}
                  alt="they-happy"
                  width={650}
                  height={400}
                  className="object-contain"
                />
              </div>
              {/* content */}
              <div className="flex flex-col space-y-3 max-w-lg">
                <h1 className="text-xl lg:text-3xl font-semibold tracking-tight">
                  Bridge for traditional and modern form of learning
                </h1>
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Doloribus molestias fugit veritatis nostrum ad quam!
                </p>
                <Button className="bg-scholarfrik-secondary rounded h-[45px] w-fit p-2 font-medium text-white">
                  Join Community
                </Button>
              </div>
            </div>

            {/* trending communities */}
            <div className="flex flex-col items-center justify-center">
              <h1 className="text-2xl tracking-tight capitalize font-semibold my-4">
                Trending Communities <span>to Join today</span>
              </h1>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
                {trendingCommunities.map((community, index) => (
                  <div
                    key={index}
                    className="rounded shadow p-4 lg:p-5 lg:max-w-96 lg:h-[20vh] cursor-pointer transition-shadow duration-300 ease-in-out hover:shadow-2xl"
                  >
                    <h1 className="text-xl font-semibold text-scholarfrik-secondary mb-2">
                      {community.title}
                    </h1>
                    <p className="text-xs lg:text-sm">
                      {community.description}
                    </p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-3">
                        <span>
                          {" "}
                          <UsersRound />{" "}
                        </span>
                        <span>{community.numberOfStudents}</span>
                      </div>
                      <div>
                        <Button className="bg-scholarfrik-secondary rounded h-[45px] w-fit p-2 font-medium text-white">
                          Join Now
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AboutPageContent;
