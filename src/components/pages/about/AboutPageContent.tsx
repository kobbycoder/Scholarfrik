import React from "react";
import Container from "../../shared/Container";
import Image from "next/image";
import { Button } from "@headlessui/react";
import { Check } from "lucide-react";

const AboutPageContent = () => {
  return (
    <div className="mt-8 lg:py-10">
      <Container>
        <div>
          <div className="flex flex-col items-center justify-center">
            {/* service */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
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
              <div className="flex flex-col space-y-4 max-w-lg">
                <span className="text-sm font-medium text-scholarfrik-accent">
                  Why Scholarfrik
                </span>
                <h1 className="text-2xl lg:text-4xl font-semibold tracking-tight">
                  Learn together. Grow faster.
                </h1>
                <p className="text-muted-foreground">
                  Find peers by program and university, share course insights,
                  and form study groups across Africa and the diaspora — all in
                  one welcoming space.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Program-based discovery",
                    "Study groups in minutes",
                    "Real student insights",
                    "Global African network",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-scholarfrik-secondary" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1">
                  <Button className="bg-scholarfrik-secondary rounded-3xl h-[45px] w-fit px-4 font-medium text-white">
                    Join Community
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AboutPageContent;
