import Container from "@/components/shared/Container";
import { Button } from "@headlessui/react";

const HomeHerosection = () => {
  return (
    <div className="min-h-[60vh] relative">
      {/* background image */}
      <div className="bg-[url('/images/african-people.jpg')] bg-repeat bg-cover bg-center min-h-[60vh] dark:opacity-50 absolute inset-0"></div>

      {/* content */}
      <Container>
        <div className="relative z-20 flex flex-col items-center justify-center space-y-6 min-h-[60vh]">
          <div className="max-w-2xl flex flex-col space-y-6 text-center">
            <h2 className="">Welcome to Scholarfrik</h2>
            <h1 className="text-2xl lg:text-5xl font-semibold tracking-tight">
              Join millions of liked minded students across Africa
            </h1>
            <p className="lg:text-lg font-medium">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorem,
              quisquam! Rerum iste in enim.
            </p>
          </div>
          {/* button */}
          <div>
            <Button
              className={
                "bg-scholarfrik-secondary hover:bg-scholarfrik-secondary-dark cursor-pointer rounded-full px-6 py-3"
              }
            >
              Learn More
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default HomeHerosection;
