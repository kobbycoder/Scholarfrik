import {
  NavigationProps,
  SomeReasonProps,
  TrendingCommunitiesProps,
} from "@/types";
import { List } from "lucide-react";

// API Base URL
export const BASE_URL =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_APP_URL || "https://scholarfrik.com"
    : "http://localhost:3000";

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

export const qeustionsAndAnswers = [
  {
    quest: "Question One",
    answer: "dfndfnedfw asdkfe sdkf asdf dsfae",
  },
  {
    quest: "Question Two",
    answer: "dfndfnedfw asdkfe sdkf asdf dsfae",
  },
  {
    quest: "Question Three",
    answer: "dfndfnedfw asdkfe sdkf asdf dsfae",
  },
  {
    quest: "Question Four",
    answer: "dfndfnedfw asdkfe sdkf asdf dsfae",
  },
  {
    quest: "Question Five",
    answer: "dfndfnedfw asdkfe sdkf asdf dsfae",
  },
];

export const trendingCommunitiesWithImages = [
  {
    image: "/images/contact.jpg",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
  },
  {
    image: "/images/african-people.jpg",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
  },
  {
    image: "/images/contact.jpg",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
  },
  {
    image: "/images/african-people.jpg",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus molestias fugit veritatis nostrum ad quam!",
  },
];

export const miniTestimonials = [
  {
    image: "/images/she-smiling.jpg",
    name: "Lorem ipsum!",
    course: "Engineer",
  },
  {
    image: "/images/they-smashing.jpg",
    name: "Lorem ipsum!",
    course: "Digital marketer",
  },
  {
    image: "/images/medium-girls.jpg",
    name: "Lorem ipsum!",
    course: "Sociologist",
  },
];
