import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import Link from "next/link";
import Image from "next/image";
import { Star, MapPin, GraduationCap, ExternalLink, Quote } from "lucide-react";

export const metadata: Metadata = {
  title:
    "Success Stories - Inspiring African Student Achievements | Scholarfrik",
  description:
    "Read inspiring success stories from African students who achieved their academic and career goals through Scholarfrik connections and opportunities.",
  keywords:
    "success stories, African students, achievements, inspiration, academic success, career success, student testimonials",
};

const successStories = [
  {
    id: 1,
    name: "Aisha Mbeki",
    university: "Massachusetts Institute of Technology",
    program: "Computer Science",
    location: "Cape Town, South Africa",
    achievement: "Secured Full Scholarship to MIT",
    story:
      "Through Scholarfrik, I connected with a mentor who helped me navigate the scholarship application process. The platform's study groups and resource sharing made my preparation more effective, and I successfully secured a full scholarship to MIT.",
    image: "/images/happy-girls.png",
    tags: ["Scholarship", "MIT", "Computer Science"],
    year: "2024",
    quote:
      "Scholarfrik didn't just help me find resources; it connected me with a community that believed in my potential.",
  },
  {
    id: 2,
    name: "Kwame Asante",
    university: "Oxford University",
    program: "Public Health",
    location: "Kampala, Uganda",
    achievement: "Published Research in Nature Medicine",
    story:
      "My research collaboration through Scholarfrik led to groundbreaking findings in malaria prevention. Working with researchers from three different African countries, we published our findings in Nature Medicine and secured additional funding for follow-up studies.",
    image: "/images/student.jpg",
    tags: ["Research", "Publication", "Collaboration"],
    year: "2024",
    quote:
      "The cross-continental collaboration made possible by Scholarfrik transformed my research and opened doors I never imagined.",
  },
  {
    id: 3,
    name: "Fatima Al-Hassan",
    university: "London School of Economics",
    program: "Development Studies",
    location: "Lagos, Nigeria",
    achievement: "Founded Social Impact Startup",
    story:
      "After connecting with fellow business students through Scholarfrik, I co-founded a startup focused on financial inclusion in rural Nigeria. Our company has now reached over 50,000 people and secured $2M in funding.",
    image: "/images/african-people.jpg",
    tags: ["Entrepreneurship", "Social Impact", "Funding"],
    year: "2024",
    quote:
      "Scholarfrik connected me with co-founders who shared my vision for transforming African communities.",
  },
  {
    id: 4,
    name: "Ahmed Hassan",
    university: "Stanford University",
    program: "Engineering",
    location: "Cairo, Egypt",
    achievement: "Developed Renewable Energy Solution",
    story:
      "Through Scholarfrik's research collaboration feature, I partnered with engineers across Africa to develop a low-cost solar energy solution for rural communities. The technology is now being implemented in 15 African countries.",
    image: "/images/medium-girls.jpg",
    tags: ["Innovation", "Renewable Energy", "Social Impact"],
    year: "2023",
    quote:
      "The collaborative spirit on Scholarfrik helped me turn my engineering passion into real-world impact.",
  },
  {
    id: 5,
    name: "Grace Okafor",
    university: "University of California, Berkeley",
    program: "Agriculture",
    location: "Accra, Ghana",
    achievement: "Led Sustainable Farming Initiative",
    story:
      "My study group on Scholarfrik evolved into a continent-wide initiative promoting sustainable farming practices. We've trained over 10,000 farmers and increased crop yields by 40% in participating communities.",
    image: "/images/she-smiling.jpg",
    tags: ["Agriculture", "Sustainability", "Community Impact"],
    year: "2023",
    quote:
      "Scholarfrik showed me that academic knowledge becomes powerful when shared with communities who need it most.",
  },
  {
    id: 6,
    name: "David Kimani",
    university: "Harvard Law School",
    program: "Law",
    location: "Nairobi, Kenya",
    achievement: "Established Legal Aid Network",
    story:
      "Through Scholarfrik, I connected with law students across Africa to create a legal aid network providing free services to underserved communities. We've helped over 5,000 people access justice and legal representation.",
    image: "/images/they-smashing.jpg",
    tags: ["Legal Aid", "Social Justice", "Community Service"],
    year: "2023",
    quote:
      "Scholarfrik helped me realize that legal education should serve justice, not just personal advancement.",
  },
];

const achievementCategories = [
  {
    name: "Scholarships",
    count: 45,
    description: "Students who secured funding for their education",
  },
  {
    name: "Research",
    count: 32,
    description: "Published research and academic achievements",
  },
  {
    name: "Entrepreneurship",
    count: 28,
    description: "Started successful businesses and initiatives",
  },
  {
    name: "Innovation",
    count: 24,
    description: "Developed solutions for African challenges",
  },
  {
    name: "Leadership",
    count: 19,
    description: "Took on leadership roles in their fields",
  },
  {
    name: "Community Impact",
    count: 41,
    description: "Made positive impact in their communities",
  },
];

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Success Stories
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Discover how African students are achieving their dreams and
              making a difference through Scholarfrik connections
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  189
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Success Stories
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
                  $15M
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Scholarships Secured
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  2.5M
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Lives Impacted
                </div>
              </div>
            </div>
          </div>

          {/* Achievement Categories */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Types of Achievements
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {achievementCategories.map((category, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {category.count} stories
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Success Stories */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Featured Success Stories
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {successStories.map((story) => (
                <div
                  key={story.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-48">
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-scholarfrik-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                        {story.year}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center space-x-1 bg-black/50 text-white px-2 py-1 rounded text-xs">
                        <Star className="h-3 w-3 fill-current" />
                        <span>Featured</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {story.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      {story.program} • {story.university}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      {story.location}
                    </p>

                    <div className="mb-4">
                      <h4 className="font-semibold text-scholarfrik-accent mb-2">
                        {story.achievement}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                        {story.story}
                      </p>
                    </div>

                    {/* Quote */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
                      <div className="flex items-start space-x-2">
                        <Quote className="h-4 w-4 text-scholarfrik-accent mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-600 dark:text-gray-300 italic">
                          &quot;{story.quote}&quot;
                        </p>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {story.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <button className="w-full bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer">
                      <ExternalLink className="h-4 w-4" />
                      Read Full Story
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How Scholarfrik Helps */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              How Scholarfrik Helps Students Succeed
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-scholarfrik-accent" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Academic Support
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Connect with study groups, access resources, and get academic
                  guidance from peers and mentors.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-scholarfrik-secondary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Opportunities
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Discover scholarships, research collaborations, internships,
                  and career opportunities.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Global Network
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Build connections with African students worldwide and expand
                  your professional network.
                </p>
              </div>
            </div>
          </div>

          {/* Share Your Story */}
          <div className="bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8 text-center mb-16">
            <h3 className="text-2xl font-bold text-white mb-4">
              Share Your Success Story
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Have you achieved something amazing through Scholarfrik? Inspire
              other students by sharing your journey and success.
            </p>
            <Link
              href="/signup"
              className="bg-white text-scholarfrik-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Star className="h-5 w-5" />
              Share Your Story
            </Link>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-white dark:bg-gray-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Join thousands of African students who are already building their
              academic networks and achieving their goals through Scholarfrik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer"
              >
                Join Scholarfrik
              </Link>
              <Link
                href="/contact"
                className="border-2 border-scholarfrik-accent text-scholarfrik-accent hover:bg-scholarfrik-accent hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
