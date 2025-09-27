// "use client";
import { navigationLinks } from "@/constants";
import Image from "next/image";
import Link from "next/link";
// import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import Container from "./Container";

const Navbar = () => {
  // pathname
  // const pathname = usePathname();
  // navigation links

  const navigations = navigationLinks.map((link, index) => (
    <Link className={`lg:text-sm text-white`} key={index} href={link.href}>
      <li>{link.label}</li>
    </Link>
  ));

  return (
    <div className="bg-[#391e00] sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between">
          {/* logo */}
          <div>
            <Image
              src={"/images/logo-africa-left.png"}
              alt="logo"
              width={120}
              height={80}
              className="object-contain"
            />
          </div>
          {/* nav links and auth button */}
          <div className="flex items-center space-x-10">
            {/* links */}
            <nav>
              <ul className="flex items-center space-x-5">{navigations}</ul>
            </nav>
            {/* auth button */}
            <span>
              <Button className="rounded cursor-pointer" variant={"outline"}>
                Login
              </Button>
            </span>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
