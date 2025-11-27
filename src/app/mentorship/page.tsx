import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  Star,
  MessageCircle,
  MapPin,
  Award,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Mentorship Program - Academic Guidance for African Students | Scholarfrik",
  description:
    "Connect with experienced mentors and provide guidance to fellow African students. Join our mentorship program for academic and career development.",
  keywords:
    "mentorship, academic guidance, African students, career development, student mentoring, academic support, professional development",
};

const mentorshipTypes = [
  {
    name: "Academic Mentoring",
    count: 45,
    icon: <BookOpen className="h-5 w-5" />,
    description: "Subject-specific academic guidance",
  },
  {
    name: "Career Guidance",
    count: 38,
    icon: <Award className="h-5 w-5" />,
    description: "Professional development and career advice",
  },
  {
    name: "Research Mentoring",
    count: 28,
    icon: <Star className="h-5 w-5" />,
    description: "Research methodology and publication support",
  },
  {
    name: "Study Abroad",
    count: 32,
    icon: <MapPin className="h-5 w-5" />,
    description: "International study preparation and support",
  },
  {
    name: "Scholarship Guidance",
    count: 41,
    icon: <Award className="h-5 w-5" />,
    description: "Funding opportunities and application support",
  },
  {
    name: "Life Coaching",
    count: 24,
    icon: <Users className="h-5 w-5" />,
    description: "Personal development and life skills",
  },
];

const featuredMentors = [
  {
    id: 1,
    name: "Dr. Aisha Mbeki",
    title: "Professor of Computer Science",
    university: "University of Cape Town",
    location: "Cape Town, South Africa",
    expertise: "Artificial Intelligence, Machine Learning",
    experience: "15 years",
    mentees: 23,
    rating: 4.9,
    description:
      "Passionate about helping African students excel in technology and innovation. Specializes in AI research and startup development.",
    image: "/images/happy-girls.png",
    tags: ["AI/ML", "Research", "Startups"],
    availability: "Available",
  },
  {
    id: 2,
    name: "Prof. Kwame Asante",
    title: "Director of Medical Research",
    university: "Makerere University",
    location: "Kampala, Uganda",
    expertise: "Public Health, Medical Research",
    experience: "20 years",
    mentees: 18,
    rating: 4.8,
    description:
      "Dedicated to advancing medical research in Africa. Helps students navigate research careers and publication processes.",
    image: "/images/student.jpg",
    tags: ["Medicine", "Research", "Publications"],
    availability: "Available",
  },
  {
    id: 3,
    name: "Dr. Ahmed Hassan",
    title: "Head of Engineering Department",
    university: "Cairo University",
    location: "Cairo, Egypt",
    expertise: "Renewable Energy, Engineering",
    experience: "18 years",
    mentees: 31,
    rating: 4.9,
    description:
      "Expert in sustainable engineering solutions. Mentors students in renewable energy projects and engineering innovation.",
    image: "/images/medium-girls.jpg",
    tags: ["Engineering", "Sustainability", "Innovation"],
    availability: "Available",
  },
  {
    id: 4,
    name: "Prof. Fatima Al-Hassan",
    title: "Business School Dean",
    university: "University of Lagos",
    location: "Lagos, Nigeria",
    expertise: "Business Strategy, Entrepreneurship",
    experience: "22 years",
    mentees: 27,
    rating: 4.8,
    description:
      "Successful entrepreneur and business leader. Guides students in business development and strategic planning.",
    image: "/images/african-people.jpg",
    tags: ["Business", "Entrepreneurship", "Strategy"],
    availability: "Available",
  },
  {
    id: 5,
    name: "Dr. Grace Okafor",
    title: "Agricultural Research Director",
    university: "University of Ghana",
    location: "Accra, Ghana",
    expertise: "Sustainable Agriculture, Food Security",
    experience: "16 years",
    mentees: 19,
    rating: 4.9,
    description:
      "Leading expert in sustainable agriculture. Mentors students in agricultural innovation and food security research.",
    image: "/images/she-smiling.jpg",
    tags: ["Agriculture", "Sustainability", "Food Security"],
    availability: "Available",
  },
  {
    id: 6,
    name: "Prof. David Kimani",
    title: "Law School Professor",
    university: "University of Nairobi",
    location: "Nairobi, Kenya",
    expertise: "International Law, Human Rights",
    experience: "19 years",
    mentees: 25,
    rating: 4.8,
    description:
      "Renowned legal scholar and human rights advocate. Guides students in legal careers and social justice work.",
    image: "/images/they-smashing.jpg",
    tags: ["Law", "Human Rights", "Social Justice"],
    availability: "Available",
  },
];

const mentorshipBenefits = [
  {
    title: "Personalized Guidance",
    description:
      "Get one-on-one support tailored to your academic and career goals",
  },
  {
    title: "Industry Insights",
    description:
      "Learn from professionals with real-world experience in your field",
  },
  {
    title: "Network Expansion",
    description:
      "Connect with mentors' professional networks and opportunities",
  },
  {
    title: "Skill Development",
    description:
      "Develop both technical and soft skills through structured mentoring",
  },
  {
    title: "Career Advancement",
    description:
      "Get guidance on career paths, job applications, and professional growth",
  },
  {
    title: "Research Support",
    description:
      "Receive assistance with research projects, publications, and academic writing",
  },
];

const successStories = [
  {
    name: "Sarah Mwangi",
    program: "Computer Science",
    university: "University of Nairobi",
    mentor: "Dr. Aisha Mbeki",
    achievement: "Secured internship at Google",
    quote:
      "Dr. Mbeki's guidance helped me develop the technical skills and confidence to land my dream internship at Google.",
  },
  {
    name: "Emmanuel Osei",
    program: "Medicine",
    university: "University of Ghana",
    mentor: "Prof. Kwame Asante",
    achievement: "Published first research paper",
    quote:
      "Prof. Asante's mentorship was instrumental in helping me publish my first research paper in a peer-reviewed journal.",
  },
  {
    name: "Zara Hassan",
    program: "Engineering",
    university: "Cairo University",
    mentor: "Dr. Ahmed Hassan",
    achievement: "Founded renewable energy startup",
    quote:
      "Dr. Hassan's guidance helped me turn my engineering project into a successful startup that's now helping rural communities.",
  },
];

export default function MentorshipPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Mentorship Program
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Connect with experienced mentors and provide guidance to fellow
              African students for academic and career success
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  208
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Mentors
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-scholarfrik-accent">
                  1,247
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Mentees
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
                  4.8
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Avg Rating
                </div>
              </div>
            </div>
          </div>

          {/* Mentorship Types */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Types of Mentorship
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {mentorshipTypes.map((type, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex justify-center mb-3 text-scholarfrik-accent">
                    {type.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                    {type.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {type.count} mentors
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {type.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Mentors */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Featured Mentors
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredMentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-48">
                    <Image
                      src={mentor.image}
                      alt={mentor.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-scholarfrik-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                        {mentor.experience} experience
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          mentor.availability === "Available"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
                        }`}
                      >
                        {mentor.availability}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {mentor.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                      {mentor.title}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                      {mentor.university} • {mentor.location}
                    </p>

                    <div className="mb-4">
                      <p className="text-sm font-medium text-scholarfrik-accent mb-2">
                        {mentor.expertise}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                        {mentor.description}
                      </p>
                    </div>

                    {/* Mentor Stats */}
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{mentor.mentees} mentees</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-current text-yellow-400" />
                        <span>{mentor.rating}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {mentor.tags.map((tag) => (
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
                        <MessageCircle className="h-4 w-4" />
                        Request Mentorship
                      </button>
                      <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer">
                        View Profile
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Benefits of Mentorship
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mentorshipBenefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-scholarfrik-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="h-8 w-8 text-scholarfrik-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Success Stories */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Mentorship Success Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {successStories.map((story, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg"
                >
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                    {story.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                    {story.program} • {story.university}
                  </p>
                  <p className="text-sm text-scholarfrik-accent font-medium mb-3">
                    Mentored by {story.mentor}
                  </p>
                  <div className="mb-3">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Achievement:
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {story.achievement}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 italic">
                    &quot;{story.quote}&quot;
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              How Mentorship Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Find Your Mentor
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Browse our database of experienced mentors and find someone
                  who matches your academic and career goals.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Connect & Plan
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Send a mentorship request, discuss your goals, and create a
                  structured mentoring plan together.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Grow Together
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Meet regularly, work on your goals, and benefit from
                  personalized guidance and professional insights.
                </p>
              </div>
            </div>
          </div>

          {/* Become a Mentor */}
          <div className="bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8 text-center mb-16">
            <h3 className="text-2xl font-bold text-white mb-4">
              Become a Mentor
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Share your knowledge and experience with the next generation of
              African leaders. Make a difference in a student&apos;s academic and
              career journey.
            </p>
            <Link
              href="/signup"
              className="bg-white text-scholarfrik-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Users className="h-5 w-5" />
              Become a Mentor
            </Link>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-white dark:bg-gray-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Start Your Mentorship Journey?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Whether you&apos;re looking for guidance or ready to mentor others,
              Scholarfrik&apos;s mentorship program connects African students for
              mutual growth and success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer"
              >
                Find a Mentor
              </Link>
              <Link
                href="/signup"
                className="border-2 border-scholarfrik-accent text-scholarfrik-accent hover:bg-scholarfrik-accent hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer"
              >
                Become a Mentor
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
