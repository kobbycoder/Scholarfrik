import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  Plus,
  Calendar,
  MapPin,
  BookOpen,
  MessageCircle,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Study Groups - Connect & Collaborate with African Students | Scholarfrik",
  description:
    "Join or create study groups with African students worldwide. Collaborate on assignments, prepare for exams, and share academic resources in focused learning communities.",
  keywords:
    "study groups, African students, collaboration, academic support, peer learning, study partners, group study",
};

const studyGroups = [
  {
    id: 1,
    name: "Computer Science Study Group",
    subject: "Data Structures & Algorithms",
    university: "University of Cape Town",
    members: 4,
    maxMembers: 5,
    description:
      "Weekly study sessions for CS students preparing for technical interviews and exams.",
    schedule: "Every Saturday, 2:00 PM",
    location: "Online",
    level: "Undergraduate",
    image: "/images/happy-girls.png",
    tags: ["Programming", "Algorithms", "Interview Prep"],
    createdBy: "Aisha Mbeki",
  },
  {
    id: 2,
    name: "Medical Students Network",
    subject: "Anatomy & Physiology",
    university: "Makerere University",
    members: 3,
    maxMembers: 5,
    description:
      "Collaborative study group for medical students sharing resources and case studies.",
    schedule: "Every Tuesday & Thursday, 7:00 PM",
    location: "Kampala, Uganda",
    level: "Undergraduate",
    image: "/images/student.jpg",
    tags: ["Medicine", "Anatomy", "Case Studies"],
    createdBy: "Kwame Asante",
  },
  {
    id: 3,
    name: "Business Strategy Group",
    subject: "Strategic Management",
    university: "University of Lagos",
    members: 5,
    maxMembers: 5,
    description:
      "Full group analyzing business cases and preparing for management exams.",
    schedule: "Every Sunday, 3:00 PM",
    location: "Lagos, Nigeria",
    level: "Graduate",
    image: "/images/african-people.jpg",
    tags: ["Business", "Strategy", "Case Analysis"],
    createdBy: "Fatima Al-Hassan",
    isFull: true,
  },
  {
    id: 4,
    name: "Engineering Study Circle",
    subject: "Mechanical Engineering",
    university: "Cairo University",
    members: 2,
    maxMembers: 5,
    description:
      "Focus on renewable energy projects and engineering design principles.",
    schedule: "Every Wednesday, 6:00 PM",
    location: "Cairo, Egypt",
    level: "Undergraduate",
    image: "/images/medium-girls.jpg",
    tags: ["Engineering", "Renewable Energy", "Design"],
    createdBy: "Ahmed Hassan",
  },
  {
    id: 5,
    name: "Agricultural Innovation",
    subject: "Sustainable Agriculture",
    university: "University of Ghana",
    members: 3,
    maxMembers: 5,
    description:
      "Exploring sustainable farming practices and agricultural technology.",
    schedule: "Every Friday, 4:00 PM",
    location: "Accra, Ghana",
    level: "Undergraduate",
    image: "/images/she-smiling.jpg",
    tags: ["Agriculture", "Sustainability", "Innovation"],
    createdBy: "Grace Okafor",
  },
  {
    id: 6,
    name: "Legal Studies Forum",
    subject: "International Law",
    university: "University of Nairobi",
    members: 4,
    maxMembers: 5,
    description:
      "Discussion group for law students interested in international legal frameworks.",
    schedule: "Every Monday, 5:00 PM",
    location: "Nairobi, Kenya",
    level: "Graduate",
    image: "/images/they-smashing.jpg",
    tags: ["Law", "International", "Human Rights"],
    createdBy: "David Kimani",
  },
];

const benefits = [
  {
    icon: <Users className="h-6 w-6" />,
    title: "Peer Learning",
    description:
      "Learn from fellow students and share your knowledge with others",
  },
  {
    icon: <BookOpen className="h-6 w-6" />,
    title: "Resource Sharing",
    description:
      "Access study materials, notes, and resources from group members",
  },
  {
    icon: <MessageCircle className="h-6 w-6" />,
    title: "Active Discussions",
    description:
      "Engage in meaningful academic discussions and problem-solving",
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    title: "Structured Study",
    description: "Follow organized study schedules and stay accountable",
  },
];

export default function StudyGroupsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Study Groups
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Join focused study groups with African students worldwide.
              Collaborate, share resources, and achieve your academic goals
              together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="h-5 w-5" />
                Create Study Group
              </Link>
              <Link
                href="/signup"
                className="border-2 border-scholarfrik-accent text-scholarfrik-accent hover:bg-scholarfrik-accent hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer"
              >
                Browse Groups
              </Link>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Why Join Study Groups?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-scholarfrik-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-scholarfrik-accent">
                      {benefit.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Study Groups */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Available Study Groups
              </h2>
              <div className="flex items-center space-x-4">
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Subjects</option>
                  <option>Computer Science</option>
                  <option>Medicine</option>
                  <option>Engineering</option>
                  <option>Business</option>
                  <option>Law</option>
                  <option>Agriculture</option>
                </select>
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Levels</option>
                  <option>Undergraduate</option>
                  <option>Graduate</option>
                  <option>PhD</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {studyGroups.map((group) => (
                <div
                  key={group.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-32">
                    <Image
                      src={group.image}
                      alt={group.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-scholarfrik-accent text-white px-2 py-1 rounded text-xs font-medium">
                        {group.level}
                      </span>
                    </div>
                    {group.isFull && (
                      <div className="absolute top-3 right-3">
                        <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                          Full
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {group.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      {group.subject}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                      {group.university}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                      {group.description}
                    </p>

                    {/* Group Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Users className="h-4 w-4 mr-2" />
                        <span>
                          {group.members}/{group.maxMembers} members
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>{group.schedule}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{group.location}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {group.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <button
                      disabled={group.isFull}
                      className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                        group.isFull
                          ? "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                          : "bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white cursor-pointer"
                      }`}
                    >
                      {group.isFull ? "Group Full" : "Join Group"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              How Study Groups Work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Find or Create
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Browse existing study groups or create your own based on your
                  academic needs and interests.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Connect & Collaborate
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Join the group, introduce yourself, and start collaborating
                  with fellow students on assignments and projects.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Study Together
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Attend regular study sessions, share resources, and support
                  each other in achieving academic success.
                </p>
              </div>
            </div>
          </div>

          {/* Success Stories */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Success Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-scholarfrik-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    &quot;Our CS study group helped me ace my algorithms
                    exam!&quot;
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                    &quot;We met weekly to solve coding problems together. The
                    collaborative approach made complex concepts much easier to
                    understand.&quot;
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    - Aisha Mbeki, University of Cape Town
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-scholarfrik-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    &quot;Medical study group connected me with students across
                    Africa&quot;
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                    &quot;Sharing case studies and medical knowledge with
                    students from different countries broadened my perspective
                    significantly.&quot;
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    - Kwame Asante, Makerere University
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Join a Study Group?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Connect with African students who share your academic goals and
              start collaborating today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-white text-scholarfrik-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Join Scholarfrik
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-scholarfrik-primary transition-colors cursor-pointer"
              >
                Need Help?
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
