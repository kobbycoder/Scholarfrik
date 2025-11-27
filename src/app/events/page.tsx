import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, Users, ExternalLink, Search } from "lucide-react";

export const metadata: Metadata = {
  title:
    "Academic Events - Workshops & Conferences for African Students | Scholarfrik",
  description:
    "Discover academic events, workshops, conferences, and networking opportunities for African students worldwide. Stay updated with upcoming events in your field.",
  keywords:
    "academic events, workshops, conferences, African students, networking events, academic conferences, student events",
};

const eventCategories = [
  {
    name: "Conferences",
    count: 24,
    icon: <Users className="h-5 w-5" />,
    description: "Academic conferences and symposiums",
  },
  {
    name: "Workshops",
    count: 18,
    icon: <Calendar className="h-5 w-5" />,
    description: "Skill-building workshops and training",
  },
  {
    name: "Webinars",
    count: 32,
    icon: <ExternalLink className="h-5 w-5" />,
    description: "Online seminars and presentations",
  },
  {
    name: "Networking",
    count: 15,
    icon: <Users className="h-5 w-5" />,
    description: "Professional networking events",
  },
  {
    name: "Career Fairs",
    count: 8,
    icon: <Calendar className="h-5 w-5" />,
    description: "Job and internship opportunities",
  },
  {
    name: "Cultural Events",
    count: 12,
    icon: <Users className="h-5 w-5" />,
    description: "Cultural exchange and celebration",
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: "African Tech Innovation Summit 2025",
    type: "Conference",
    date: "2025-03-15",
    time: "09:00 AM",
    location: "Cape Town, South Africa",
    venue: "Cape Town International Convention Centre",
    description:
      "Join leading African tech innovators, researchers, and entrepreneurs for a comprehensive summit on technology innovation across the continent.",
    attendees: 500,
    price: "Free",
    organizer: "University of Cape Town",
    image: "/images/happy-girls.png",
    tags: ["Technology", "Innovation", "Entrepreneurship"],
    registrationUrl: "#",
    isOnline: false,
  },
  {
    id: 2,
    title: "Medical Research Collaboration Workshop",
    type: "Workshop",
    date: "2025-02-28",
    time: "02:00 PM",
    location: "Online",
    venue: "Virtual Event",
    description:
      "Learn about collaborative research methodologies and how to establish partnerships with medical researchers across Africa.",
    attendees: 150,
    price: "Free",
    organizer: "Makerere University",
    image: "/images/student.jpg",
    tags: ["Medical Research", "Collaboration", "Methodology"],
    registrationUrl: "#",
    isOnline: true,
  },
  {
    id: 3,
    title: "Sustainable Engineering Solutions Webinar",
    type: "Webinar",
    date: "2025-02-20",
    time: "07:00 PM",
    location: "Online",
    venue: "Virtual Event",
    description:
      "Explore sustainable engineering solutions for African communities, featuring case studies from renewable energy projects.",
    attendees: 200,
    price: "Free",
    organizer: "Cairo University",
    image: "/images/medium-girls.jpg",
    tags: ["Engineering", "Sustainability", "Renewable Energy"],
    registrationUrl: "#",
    isOnline: true,
  },
  {
    id: 4,
    title: "African Business Leaders Networking Event",
    type: "Networking",
    date: "2025-03-05",
    time: "06:00 PM",
    location: "Lagos, Nigeria",
    venue: "Eko Convention Centre",
    description:
      "Connect with successful African business leaders, entrepreneurs, and industry professionals in an exclusive networking event.",
    attendees: 300,
    price: "$25",
    organizer: "University of Lagos",
    image: "/images/african-people.jpg",
    tags: ["Business", "Networking", "Leadership"],
    registrationUrl: "#",
    isOnline: false,
  },
  {
    id: 5,
    title: "Agricultural Innovation Conference",
    type: "Conference",
    date: "2025-04-10",
    time: "08:00 AM",
    location: "Accra, Ghana",
    venue: "Accra International Conference Centre",
    description:
      "Discover the latest innovations in agriculture, sustainable farming practices, and food security solutions for Africa.",
    attendees: 400,
    price: "Free",
    organizer: "University of Ghana",
    image: "/images/she-smiling.jpg",
    tags: ["Agriculture", "Innovation", "Food Security"],
    registrationUrl: "#",
    isOnline: false,
  },
  {
    id: 6,
    title: "Legal Research Methodology Workshop",
    type: "Workshop",
    date: "2025-02-25",
    time: "10:00 AM",
    location: "Nairobi, Kenya",
    venue: "University of Nairobi",
    description:
      "Master legal research techniques, case law analysis, and academic writing skills for law students and researchers.",
    attendees: 80,
    price: "$15",
    organizer: "University of Nairobi",
    image: "/images/they-smashing.jpg",
    tags: ["Legal Research", "Academic Writing", "Case Law"],
    registrationUrl: "#",
    isOnline: false,
  },
];

const featuredSpeakers = [
  {
    name: "Dr. Aisha Mbeki",
    title: "Professor of Computer Science",
    university: "University of Cape Town",
    image: "/images/happy-girls.png",
    expertise: "Artificial Intelligence & Machine Learning",
  },
  {
    name: "Prof. Kwame Asante",
    title: "Director of Medical Research",
    university: "Makerere University",
    image: "/images/student.jpg",
    expertise: "Public Health & Medical Research",
  },
  {
    name: "Dr. Ahmed Hassan",
    title: "Head of Engineering Department",
    university: "Cairo University",
    image: "/images/medium-girls.jpg",
    expertise: "Renewable Energy & Sustainability",
  },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Academic Events
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Discover workshops, conferences, and networking opportunities for
              African students worldwide
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for events, conferences, or workshops..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  109
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Events
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  6
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Categories
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  1,240
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Attendees
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  15
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Countries
                </div>
              </div>
            </div>
          </div>

          {/* Event Categories */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Browse by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {eventCategories.map((category, index) => (
                <Link
                  key={index}
                  href={`/events/category/${category.name.toLowerCase()}`}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300 group"
                >
                  <div className="flex justify-center mb-3 text-scholarfrik-accent group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {category.count} events
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {category.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Upcoming Events
              </h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Types</option>
                  <option>Conferences</option>
                  <option>Workshops</option>
                  <option>Webinars</option>
                  <option>Networking</option>
                </select>
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Locations</option>
                  <option>Online</option>
                  <option>Cape Town</option>
                  <option>Lagos</option>
                  <option>Nairobi</option>
                  <option>Accra</option>
                </select>
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Prices</option>
                  <option>Free</option>
                  <option>Paid</option>
                </select>
              </div>
            </div>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-48">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-scholarfrik-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      {event.type}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        event.isOnline
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
                          : "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                      }`}
                    >
                      {event.isOnline ? "Online" : "In-Person"}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    Organized by {event.organizer}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>
                        {new Date(event.date).toLocaleDateString()} at{" "}
                        {event.time}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <Users className="h-4 w-4 mr-2" />
                      <span>{event.attendees} attendees</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-medium text-scholarfrik-accent">
                        {event.price}
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {event.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white py-2 px-4 rounded-lg font-medium transition-colors cursor-pointer">
                      Register Now
                    </button>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Speakers */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Featured Speakers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredSpeakers.map((speaker, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                    {speaker.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                    {speaker.title}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    {speaker.university}
                  </p>
                  <p className="text-xs text-scholarfrik-accent font-medium">
                    {speaker.expertise}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Host Event Section */}
          <div className="bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8 text-center mb-16">
            <h3 className="text-2xl font-bold text-white mb-4">
              Host Your Event
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Organizing an academic event? Share it with the Scholarfrik
              community and reach African students worldwide.
            </p>
            <Link
              href="/signup"
              className="bg-white text-scholarfrik-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="h-5 w-5" />
              Submit Event
            </Link>
          </div>

          {/* Event Guidelines */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Event Guidelines
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  What Events Are Welcome
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Academic conferences and symposiums</li>
                  <li>• Educational workshops and training sessions</li>
                  <li>• Professional networking events</li>
                  <li>• Career fairs and job opportunities</li>
                  <li>• Cultural exchange and celebration events</li>
                  <li>• Research collaboration meetings</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Submission Requirements
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Clear event description and objectives</li>
                  <li>• Accurate date, time, and location information</li>
                  <li>• Contact information for organizers</li>
                  <li>• Registration details and requirements</li>
                  <li>• Appropriate categorization and tags</li>
                  <li>• Compliance with academic standards</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
