import {
  NavigationProps,
  SomeReasonProps,
  TrendingCommunitiesProps,
} from "@/types";
import { List } from "lucide-react";

export const navigationLinks: NavigationProps[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
  {
    label: "Blog",
    href: "/blog",
  },
];

export const someReasons: SomeReasonProps[] = [
  {
    icon: <List size={45} />,
    title: "Reason One",
    description: "kjadfkaslfkjdlskf dkflakdflsd dkflaskdfj",
  },
  {
    icon: <List size={45} />,
    title: "Reason Two",
    description: "kjadfkaslfkjdlskf dkflakdflsd dkflaskdfj",
  },
  {
    icon: <List size={45} />,
    title: "Reason Three",
    description: "kjadfkaslfkjdlskf dkflakdflsd dkflaskdfj",
  },
  {
    icon: <List size={45} />,
    title: "Reason Four",
    description: "kjadfkaslfkjdlskf dkflakdflsd dkflaskdfj",
  },
];

export const trendingCommunities: TrendingCommunitiesProps[] = [
  {
    title: "Web Development",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
    numberOfStudents: "16K",
  },
  {
    title: "Android Development",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
    numberOfStudents: "11K",
  },
  {
    title: "General Nursing",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
    numberOfStudents: "26K",
  },
  {
    title: "Digital Marketing",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
    numberOfStudents: "1K",
  },
  {
    title: "Law & Stuff",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
    numberOfStudents: "6K",
  },
  {
    title: "Education",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
    numberOfStudents: "7K",
  },
];
