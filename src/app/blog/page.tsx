import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  User,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Globe,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Blog - African Student Success Stories & Academic Resources | Scholarfrik",
  description:
    "Discover inspiring success stories from African students worldwide, academic resources, scholarship opportunities, and study abroad tips. Join the conversation.",
  keywords:
    "African students, success stories, academic resources, scholarships, study abroad, African universities, student networking",
};

const blogPosts = [
  {
    id: 1,
    title: "How Aisha from Nigeria Secured a Full Scholarship to MIT",
    excerpt:
      "Discover the journey of Aisha Mbeki, a computer science student who overcame financial barriers to study at one of the world's top universities.",
    content:
      "Aisha's story of perseverance and academic excellence serves as inspiration for thousands of African students pursuing their dreams abroad.",
    author: "Scholarfrik Team",
    date: "2025-01-15",
    readTime: "5 min read",
    category: "Success Stories",
    image: "/images/happy-girls.png",
    featured: true,
  },
  {
    id: 2,
    title: "Top 10 Scholarships for African Students in 2025",
    excerpt:
      "Comprehensive guide to the best scholarship opportunities available for African students seeking to study internationally.",
    content:
      "From government-funded programs to private foundations, discover funding opportunities that can make your international education dreams a reality.",
    author: "Scholarfrik Team",
    date: "2025-01-12",
    readTime: "8 min read",
    category: "Scholarships",
    image: "/images/student.jpg",
    featured: true,
  },
  {
    id: 3,
    title: "Building Study Groups Across African Universities",
    excerpt:
      "Learn how students from different African countries collaborate effectively through online study groups and peer learning.",
    content:
      "Explore the benefits of cross-cultural study groups and how they enhance academic performance and cultural understanding.",
    author: "Scholarfrik Team",
    date: "2025-01-10",
    readTime: "6 min read",
    category: "Study Tips",
    image: "/images/african-people.jpg",
    featured: false,
  },
  {
    id: 4,
    title: "Research Collaboration: Connecting African PhD Students",
    excerpt:
      "How graduate students across Africa are forming research partnerships and advancing academic knowledge together.",
    content:
      "Discover successful research collaborations and learn how to find the right research partners for your academic projects.",
    author: "Scholarfrik Team",
    date: "2025-01-08",
    readTime: "7 min read",
    category: "Research",
    image: "/images/medium-girls.jpg",
    featured: false,
  },
  {
    id: 5,
    title: "Study Abroad Preparation: Essential Checklist for African Students",
    excerpt:
      "Everything you need to know before embarking on your international education journey.",
    content:
      "From visa applications to cultural adaptation, get practical advice for a smooth transition to studying abroad.",
    author: "Scholarfrik Team",
    date: "2025-01-05",
    readTime: "10 min read",
    category: "Study Abroad",
    image: "/images/she-smiling.jpg",
    featured: false,
  },
  {
    id: 6,
    title: "Mentorship Programs: Learning from African Academic Leaders",
    excerpt:
      "How mentorship programs are helping African students navigate their academic and career paths.",
    content:
      "Explore the impact of mentorship in academic success and learn how to find the right mentor for your goals.",
    author: "Scholarfrik Team",
    date: "2025-01-03",
    readTime: "6 min read",
    category: "Mentorship",
    image: "/images/they-smashing.jpg",
    featured: false,
  },
];

const categories = [
  {
    name: "Success Stories",
    count: 12,
    icon: <GraduationCap className="h-4 w-4" />,
  },
  { name: "Scholarships", count: 8, icon: <BookOpen className="h-4 w-4" /> },
  { name: "Study Tips", count: 15, icon: <BookOpen className="h-4 w-4" /> },
  { name: "Research", count: 6, icon: <Globe className="h-4 w-4" /> },
  { name: "Study Abroad", count: 10, icon: <Globe className="h-4 w-4" /> },
  { name: "Mentorship", count: 5, icon: <User className="h-4 w-4" /> },
];

export default function BlogPage() {
  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Scholarfrik Blog
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Inspiring stories, practical resources, and expert advice for
              African students worldwide
            </p>
          </div>

          {/* Featured Posts */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Featured Stories
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-48">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-scholarfrik-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {new Date(post.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <span>{post.readTime}</span>
                    </div>
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-flex items-center text-scholarfrik-accent hover:text-scholarfrik-accent/80 font-medium transition-colors"
                    >
                      Read More
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Browse by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={`/blog/category/${category.name
                    .toLowerCase()
                    .replace(" ", "-")}`}
                  className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center hover:shadow-lg transition-shadow duration-300 group"
                >
                  <div className="flex justify-center mb-2 text-scholarfrik-accent group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {category.count} articles
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* All Posts */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Latest Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                >
                  <div className="relative h-32">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-scholarfrik-accent text-white px-2 py-1 rounded text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 text-sm">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-xs mb-3 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-16 bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Stay Updated</h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Get the latest success stories, scholarship opportunities, and
              study tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="bg-white text-scholarfrik-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
