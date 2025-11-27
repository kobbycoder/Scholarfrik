import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Download, ExternalLink, Search, Star } from "lucide-react";

export const metadata: Metadata = {
  title:
    "Study Resources - Academic Materials for African Students | Scholarfrik",
  description:
    "Access free study materials, textbooks, research papers, and academic resources shared by African students worldwide. Find resources for your program and university.",
  keywords:
    "study resources, academic materials, textbooks, research papers, African students, free resources, study materials",
};

const resourceCategories = [
  {
    name: "Textbooks",
    count: 245,
    icon: <BookOpen className="h-5 w-5" />,
    description: "Digital textbooks and course materials",
  },
  {
    name: "Research Papers",
    count: 189,
    icon: <ExternalLink className="h-5 w-5" />,
    description: "Academic papers and research studies",
  },
  {
    name: "Lecture Notes",
    count: 312,
    icon: <BookOpen className="h-5 w-5" />,
    description: "Class notes and study guides",
  },
  {
    name: "Past Exams",
    count: 156,
    icon: <BookOpen className="h-5 w-5" />,
    description: "Previous exam papers and solutions",
  },
  {
    name: "Software Tools",
    count: 78,
    icon: <Download className="h-5 w-5" />,
    description: "Academic software and applications",
  },
  {
    name: "Video Lectures",
    count: 134,
    icon: <ExternalLink className="h-5 w-5" />,
    description: "Recorded lectures and tutorials",
  },
];

const featuredResources = [
  {
    id: 1,
    title: "Introduction to Computer Science - Complete Course Notes",
    category: "Lecture Notes",
    university: "University of Cape Town",
    program: "Computer Science",
    description:
      "Comprehensive notes covering algorithms, data structures, and programming fundamentals from UCT's CS101 course.",
    downloads: 1247,
    rating: 4.8,
    uploadedBy: "Aisha Mbeki",
    uploadDate: "2025-01-10",
    fileSize: "2.3 MB",
    image: "/images/happy-girls.png",
    tags: ["Algorithms", "Programming", "Data Structures"],
  },
  {
    id: 2,
    title: "Medical Biochemistry Study Guide",
    category: "Textbooks",
    university: "Makerere University",
    program: "Medicine",
    description:
      "Detailed study guide covering metabolic pathways, enzyme kinetics, and clinical biochemistry applications.",
    downloads: 892,
    rating: 4.9,
    uploadedBy: "Kwame Asante",
    uploadDate: "2025-01-08",
    fileSize: "5.1 MB",
    image: "/images/student.jpg",
    tags: ["Biochemistry", "Metabolism", "Clinical"],
  },
  {
    id: 3,
    title: "Engineering Mathematics Problem Sets",
    category: "Past Exams",
    university: "Cairo University",
    program: "Engineering",
    description:
      "Collection of solved engineering mathematics problems with step-by-step solutions and explanations.",
    downloads: 1563,
    rating: 4.7,
    uploadedBy: "Ahmed Hassan",
    uploadDate: "2025-01-05",
    fileSize: "3.8 MB",
    image: "/images/medium-girls.jpg",
    tags: ["Mathematics", "Calculus", "Differential Equations"],
  },
  {
    id: 4,
    title: "Business Strategy Case Studies",
    category: "Research Papers",
    university: "University of Lagos",
    program: "Business Administration",
    description:
      "Real-world business case studies from African companies with analysis frameworks and strategic insights.",
    downloads: 734,
    rating: 4.6,
    uploadedBy: "Fatima Al-Hassan",
    uploadDate: "2025-01-03",
    fileSize: "4.2 MB",
    image: "/images/african-people.jpg",
    tags: ["Strategy", "Case Studies", "African Business"],
  },
  {
    id: 5,
    title: "Sustainable Agriculture Research Collection",
    category: "Research Papers",
    university: "University of Ghana",
    program: "Agriculture",
    description:
      "Collection of research papers on sustainable farming practices, climate adaptation, and food security in Africa.",
    downloads: 445,
    rating: 4.8,
    uploadedBy: "Grace Okafor",
    uploadDate: "2025-01-01",
    fileSize: "6.7 MB",
    image: "/images/she-smiling.jpg",
    tags: ["Sustainability", "Climate", "Food Security"],
  },
  {
    id: 6,
    title: "Legal Research Methodology Guide",
    category: "Textbooks",
    university: "University of Nairobi",
    program: "Law",
    description:
      "Comprehensive guide to legal research methods, case law analysis, and academic writing for law students.",
    downloads: 623,
    rating: 4.9,
    uploadedBy: "David Kimani",
    uploadDate: "2024-12-28",
    fileSize: "3.1 MB",
    image: "/images/they-smashing.jpg",
    tags: ["Legal Research", "Case Law", "Academic Writing"],
  },
];

const universities = [
  "University of Cape Town",
  "Makerere University",
  "Cairo University",
  "University of Lagos",
  "University of Ghana",
  "University of Nairobi",
  "University of Ibadan",
  "Stellenbosch University",
  "University of Dar es Salaam",
  "Addis Ababa University",
];

const programs = [
  "Computer Science",
  "Medicine",
  "Engineering",
  "Business Administration",
  "Law",
  "Agriculture",
  "Education",
  "Nursing",
  "Architecture",
  "Psychology",
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Study Resources
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Access free study materials, textbooks, and academic resources
              shared by African students worldwide
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for study materials, textbooks, or resources..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  1,114
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Resources
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  10
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Universities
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
                  5,501
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Downloads
                </div>
              </div>
            </div>
          </div>

          {/* Resource Categories */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Browse by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {resourceCategories.map((category, index) => (
                <Link
                  key={index}
                  href={`/resources/category/${category.name
                    .toLowerCase()
                    .replace(" ", "-")}`}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300 group"
                >
                  <div className="flex justify-center mb-3 text-scholarfrik-accent group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {category.count} resources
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
                Featured Resources
              </h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Universities</option>
                  {universities.map((uni) => (
                    <option key={uni} value={uni}>
                      {uni}
                    </option>
                  ))}
                </select>
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Programs</option>
                  {programs.map((program) => (
                    <option key={program} value={program}>
                      {program}
                    </option>
                  ))}
                </select>
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>Most Downloaded</option>
                  <option>Highest Rated</option>
                  <option>Most Recent</option>
                </select>
              </div>
            </div>
          </div>

          {/* Featured Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {featuredResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-32">
                  <Image
                    src={resource.image}
                    alt={resource.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-scholarfrik-accent text-white px-2 py-1 rounded text-xs font-medium">
                      {resource.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <div className="flex items-center space-x-1 bg-black/50 text-white px-2 py-1 rounded text-xs">
                      <Star className="h-3 w-3 fill-current" />
                      <span>{resource.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    {resource.university} • {resource.program}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                    {resource.description}
                  </p>

                  {/* Resource Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Download className="h-4 w-4" />
                        <span>{resource.downloads} downloads</span>
                      </div>
                      <span>{resource.fileSize}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <span>By {resource.uploadedBy}</span>
                      <span>
                        {new Date(resource.uploadDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {resource.tags.map((tag) => (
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
                    <button className="flex-1 bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer">
                      <Download className="h-4 w-4" />
                      Download
                    </button>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Upload Section */}
          <div className="bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8 text-center mb-16">
            <h3 className="text-2xl font-bold text-white mb-4">
              Share Your Resources
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Help fellow African students by sharing your study materials,
              notes, and academic resources.
            </p>
            <Link
              href="/signup"
              className="bg-white text-scholarfrik-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="h-5 w-5" />
              Upload Resources
            </Link>
          </div>

          {/* Guidelines */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Resource Guidelines
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  What You Can Share
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Your own lecture notes and study guides</li>
                  <li>• Past exam papers (with permission)</li>
                  <li>• Open-source textbooks and materials</li>
                  <li>• Research papers you&apos;ve authored</li>
                  <li>• Educational software and tools</li>
                  <li>• Video lectures and tutorials</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Important Guidelines
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Respect copyright and intellectual property</li>
                  <li>
                    • Only share materials you have permission to distribute
                  </li>
                  <li>• Provide clear descriptions and tags</li>
                  <li>• Ensure files are virus-free and properly formatted</li>
                  <li>• Report inappropriate or copyrighted content</li>
                  <li>• Help maintain quality standards</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
