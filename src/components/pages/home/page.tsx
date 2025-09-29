import { Input } from "@headlessui/react";
import Container from "../../shared/Container";
import { Button } from "../../ui/button";
import { Search } from "lucide-react";

const HomePage = () => {
  return (
    <div className="flex min-h-[60vh] overflow-hidden relative">
      {/* image overlay */}
      <div className="absolute inset-0 bg-[url('/images/african-people.jpg')] bg-repeat bg-cover bg-center opacity-40"></div>
      {/* content */}
      <Container>
        <div className="flex items-center justify-center h-full relative z-20">
          <div>
            <div className="text-white flex items-center justify-center mb-6">
              <h1 className="text-4xl lg:text-5xl font-medium lg:max-w-lg text-center">
                Learn your way with{" "}
                <span className="uppercase text-scholarfrik-accent font-bold">
                  Scholarfrik
                </span>
              </h1>
            </div>
            {/* search bar */}
            <div className="flex items-center bg-white transition-shadow hover:shadow-2xl rounded-full w-[80vw] lg:w-[35vw] h-[60px] px-1 lg:px-3">
              <Input
                className={"w-[53vw] lg:flex-1 ml-2 !border-none !outline-none"}
                placeholder="search"
              />
              <Button className="rounded-full bg-scholarfrik-accent hover:bg-scholarfrik-accent-dark h-[50px] cursor-pointer">
                {" "}
                <Search /> <span>Search</span>{" "}
              </Button>
            </div>
            {/* lil description */}
            <div className="text-center mt-6">
              <p className="text-white">
                Join millions of communities with{" "}
                <span className="capitalize text-scholarfrik-accent">
                  liked minded
                </span>{" "}
                students across Africa.{" "}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default HomePage;
