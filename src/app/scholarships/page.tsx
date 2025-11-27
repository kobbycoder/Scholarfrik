import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import Link from "next/link";
import Image from "next/image";
import {
  DollarSign,
  Calendar,
  MapPin,
  ExternalLink,
  Search,
  Star,
  Award,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Scholarships - Funding Opportunities for African Students | Scholarfrik",
  description:
    "Discover scholarship opportunities, grants, and funding programs for African students worldwide. Find financial support for your academic journey.",
  keywords:
    "scholarships, funding, grants, African students, financial aid, study abroad, academic funding, student support",
};

const scholarshipCategories = [
  {
    name: "Undergraduate",
    count: 45,
    icon: <Award className="h-5 w-5" />,
    description: "Bachelor's degree funding",
  },
  {
    name: "Graduate",
    count: 38,
    icon: <Award className="h-5 w-5" />,
    description: "Master's and PhD funding",
  },
  {
    name: "Study Abroad",
    count: 52,
    icon: <MapPin className="h-5 w-5" />,
    description: "International study programs",
  },
  {
    name: "Research",
    count: 28,
    icon: <Star className="h-5 w-5" />,
    description: "Research project funding",
  },
  {
    name: "Merit-Based",
    count: 67,
    icon: <Star className="h-5 w-5" />,
    description: "Academic excellence awards",
  },
  {
    name: "Need-Based",
    count: 41,
    icon: <DollarSign className="h-5 w-5" />,
    description: "Financial need support",
  },
];

const featuredScholarships = [
  {
    id: 1,
    title: "Mastercard Foundation Scholars Program",
    organization: "Mastercard Foundation",
    amount: "Full Tuition + Living Expenses",
    deadline: "2025-03-15",
    description:
      "Comprehensive scholarship program for African students pursuing undergraduate and graduate studies at partner universities worldwide.",
    eligibility:
      "African students with demonstrated financial need and academic excellence",
    level: "Undergraduate & Graduate",
    country: "Multiple Countries",
    image: "/images/happy-girls.png",
    tags: ["Full Funding", "Merit-Based", "International"],
    applicationUrl: "#",
    isUrgent: false,
  },
  {
    id: 2,
    title: "Chevening Scholarships",
    organization: "UK Government",
    amount: "Full Tuition + £1,200 Monthly",
    deadline: "2025-02-28",
    description:
      "UK government's global scholarship program for outstanding students with leadership potential to study in the UK.",
    eligibility:
      "Citizens of Chevening-eligible countries with 2+ years work experience",
    level: "Graduate",
    country: "United Kingdom",
    image: "/images/student.jpg",
    tags: ["UK", "Leadership", "Full Funding"],
    applicationUrl: "#",
    isUrgent: true,
  },
  {
    id: 3,
    title: "African Development Bank Scholarship",
    organization: "African Development Bank",
    amount: "Up to $25,000 per year",
    deadline: "2025-04-10",
    description:
      "Scholarship for African students pursuing studies in agriculture, health, engineering, and other development-related fields.",
    eligibility: "African citizens enrolled in accredited universities",
    level: "Graduate",
    country: "Africa",
    image: "/images/medium-girls.jpg",
    tags: ["Development", "Agriculture", "Engineering"],
    applicationUrl: "#",
    isUrgent: false,
  },
  {
    id: 4,
    title: "Commonwealth Scholarships",
    organization: "Commonwealth Scholarship Commission",
    amount: "Full Tuition + Living Allowance",
    deadline: "2025-02-15",
    description:
      "Scholarships for students from Commonwealth countries to study in the UK, focusing on development impact.",
    eligibility: "Citizens of Commonwealth countries with academic excellence",
    level: "Graduate",
    country: "United Kingdom",
    image: "/images/african-people.jpg",
    tags: ["Commonwealth", "Development", "UK"],
    applicationUrl: "#",
    isUrgent: true,
  },
  {
    id: 5,
    title: "Erasmus Mundus Joint Masters",
    organization: "European Union",
    amount: "€1,400 Monthly + Tuition",
    deadline: "2025-01-31",
    description:
      "EU-funded program offering full scholarships for international students to study joint master's programs in Europe.",
    eligibility: "International students with bachelor's degree",
    level: "Graduate",
    country: "European Union",
    image: "/images/she-smiling.jpg",
    tags: ["EU", "Joint Masters", "International"],
    applicationUrl: "#",
    isUrgent: true,
  },
  {
    id: 6,
    title: "African Union Scholarship",
    organization: "African Union Commission",
    amount: "Full Funding",
    deadline: "2025-03-30",
    description:
      "Scholarship program for African students to pursue studies in science, technology, and innovation across Africa.",
    eligibility: "African citizens with strong academic record",
    level: "Graduate",
    country: "Africa",
    image: "/images/they-smashing.jpg",
    tags: ["Science", "Technology", "Innovation"],
    applicationUrl: "#",
    isUrgent: false,
  },
];

const successStories = [
  {
    name: "Aisha Mbeki",
    university: "MIT",
    program: "Computer Science",
    scholarship: "Mastercard Foundation Scholars Program",
    amount: "Full Funding",
    image: "/images/happy-girls.png",
    quote:
      "The Mastercard Foundation scholarship made my dream of studying at MIT possible. It's not just financial support, but a community of African scholars worldwide.",
  },
  {
    name: "Kwame Asante",
    university: "Oxford University",
    program: "Public Health",
    scholarship: "Chevening Scholarship",
    amount: "Full Funding",
    image: "/images/student.jpg",
    quote:
      "Through Chevening, I gained access to world-class education and a global network of leaders. It transformed my career trajectory completely.",
  },
  {
    name: "Fatima Al-Hassan",
    university: "London School of Economics",
    program: "Development Studies",
    scholarship: "Commonwealth Scholarship",
    amount: "Full Funding",
    image: "/images/african-people.jpg",
    quote:
      "The Commonwealth Scholarship enabled me to study development at LSE and return to Nigeria with skills to contribute to my country's growth.",
  },
];

export default function ScholarshipsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Scholarships & Funding
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Discover scholarship opportunities, grants, and funding programs
              for African students worldwide
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for scholarships, grants, or funding opportunities..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  271
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Scholarships
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  $2.3M
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Value
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  45
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Countries
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  1,247
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Recipients
                </div>
              </div>
            </div>
          </div>

          {/* Scholarship Categories */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Browse by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {scholarshipCategories.map((category, index) => (
                <Link
                  key={index}
                  href={`/scholarships/category/${category.name.toLowerCase()}`}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300 group"
                >
                  <div className="flex justify-center mb-3 text-scholarfrik-accent group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {category.count} scholarships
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
                Featured Scholarships
              </h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Levels</option>
                  <option>Undergraduate</option>
                  <option>Graduate</option>
                  <option>PhD</option>
                </select>
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Countries</option>
                  <option>United Kingdom</option>
                  <option>United States</option>
                  <option>Canada</option>
                  <option>European Union</option>
                  <option>Africa</option>
                </select>
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Amounts</option>
                  <option>Full Funding</option>
                  <option>Partial Funding</option>
                  <option>Tuition Only</option>
                </select>
              </div>
            </div>
          </div>

          {/* Scholarships Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {featuredScholarships.map((scholarship) => (
              <div
                key={scholarship.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-48">
                  <Image
                    src={scholarship.image}
                    alt={scholarship.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-scholarfrik-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      {scholarship.level}
                    </span>
                  </div>
                  {scholarship.isUrgent && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Urgent
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {scholarship.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    {scholarship.organization}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                    {scholarship.description}
                  </p>

                  {/* Scholarship Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <DollarSign className="h-4 w-4 mr-2" />
                      <span className="font-medium text-scholarfrik-accent">
                        {scholarship.amount}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>
                        Deadline:{" "}
                        {new Date(scholarship.deadline).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{scholarship.country}</span>
                    </div>
                  </div>

                  {/* Eligibility */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      Eligibility:
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {scholarship.eligibility}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {scholarship.tags.map((tag) => (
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
                      Apply Now
                    </button>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Success Stories */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Success Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {successStories.map((story, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                    <Image
                      src={story.image}
                      alt={story.name}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                    {story.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                    {story.program} • {story.university}
                  </p>
                  <p className="text-sm text-scholarfrik-accent font-medium mb-3">
                    {story.scholarship}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 italic">
                    &quot;{story.quote}&quot;
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Application Tips */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Application Tips
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Before You Apply
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Research the scholarship thoroughly</li>
                  <li>• Check eligibility requirements carefully</li>
                  <li>• Prepare all required documents in advance</li>
                  <li>• Write compelling personal statements</li>
                  <li>• Get strong recommendation letters</li>
                  <li>• Meet application deadlines</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Application Process
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Complete online application forms</li>
                  <li>• Submit academic transcripts</li>
                  <li>• Provide proof of financial need</li>
                  <li>• Write essays and personal statements</li>
                  <li>• Submit recommendation letters</li>
                  <li>• Prepare for interviews if required</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Stay Updated on New Opportunities
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Get notified about new scholarships, application deadlines, and
              funding opportunities tailored for African students.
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
