import Container from "@/components/shared/Container";
import {
  Users,
  MapPin,
  Star,
  GraduationCap,
  Globe,
  MessageCircle,
  Heart,
  Share2,
  Target,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const HomeContent = () => {
  const featuredStudents = [
    {
      id: 1,
      name: "Aisha Mbeki",
      program: "Computer Science",
      university: "University of Cape Town",
      location: "Cape Town, South Africa",
      year: "3rd Year",
      image: "/images/happy-girls.png",
      networkingGoals: ["Study Groups", "Mentorship"],
      achievements: "Google Developer Scholar",
      description:
        "Passionate about AI and machine learning, looking to connect with fellow CS students for study groups and research projects.",
    },
    {
      id: 2,
      name: "Kwame Asante",
      program: "Medicine",
      university: "Makerere University",
      location: "Kampala, Uganda",
      year: "4th Year",
      image: "/images/student.jpg",
      networkingGoals: ["Clinical Discussions", "Career Guidance"],
      achievements: "Medical Research Grant Recipient",
      description:
        "Interested in cardiology and public health. Seeking study partners and mentors in medical field.",
    },
    {
      id: 3,
      name: "Fatima Al-Hassan",
      program: "Business Administration",
      university: "University of Lagos",
      location: "Lagos, Nigeria",
      year: "2nd Year",
      image: "/images/african-people.jpg",
      networkingGoals: ["Entrepreneurship", "Academic Debates"],
      achievements: "Young Entrepreneur Award",
      description:
        "Building a startup while studying. Looking for business-minded peers and mentors.",
    },
    {
      id: 4,
      name: "Ahmed Hassan",
      program: "Engineering",
      university: "Cairo University",
      location: "Cairo, Egypt",
      year: "5th Year",
      image: "/images/medium-girls.jpg",
      networkingGoals: ["Project Collaboration", "Industry Insights"],
      achievements: "Engineering Excellence Award",
      description:
        "Mechanical engineering student passionate about renewable energy. Seeking collaboration partners.",
    },
    {
      id: 5,
      name: "Grace Okafor",
      program: "Agriculture",
      university: "University of Ghana",
      location: "Accra, Ghana",
      year: "3rd Year",
      image: "/images/she-smiling.jpg",
      networkingGoals: ["Research Collaboration", "Sustainable Practices"],
      achievements: "Agricultural Innovation Prize",
      description:
        "Focused on sustainable farming practices. Looking to connect with agriculture students globally.",
    },
    {
      id: 6,
      name: "David Kimani",
      program: "Law",
      university: "University of Nairobi",
      location: "Nairobi, Kenya",
      year: "4th Year",
      image: "/images/they-smashing.jpg",
      networkingGoals: ["Legal Discussions", "Case Studies"],
      achievements: "Moot Court Champion",
      description:
        "Interested in international law and human rights. Seeking study groups and legal discussions.",
    },
  ];

  const networkingGoals = [
    "Form Study Groups",
    "Research Collaboration",
    "Academic Mentorship",
    "Share Study Resources",
    "Course Discussion Groups",
    "Career Guidance",
    "Cultural Exchange",
    "Language Learning",
    "Scholarship Opportunities",
    "Internship Networks",
    "Professional Development",
    "Academic Competitions",
    "Study Abroad Support",
    "Peer Tutoring",
  ];

  const successStories = [
    {
      story:
        "Found my research mentor through Scholafrik! She&apos;s a PhD student in Ghana studying sustainable agriculture. Her guidance helped me secure a research grant and publish my first paper.",
      author: "Grace from Nigeria",
      connection: "Research Mentorship",
    },
    {
      story:
        "Met my study group here - 4 students from different African countries studying medicine. We share resources, discuss cases, and help each other prepare for exams. It&apos;s been life-changing!",
      author: "Kwame from Uganda",
      connection: "Study Group Formation",
    },
    {
      story:
        "Connected with fellow engineering students across Africa. We collaborated on a renewable energy project and won a continental innovation competition. Now we&apos;re starting a startup together!",
      author: "Ahmed from Egypt",
      connection: "Project Collaboration",
    },
  ];

  return (
    <div className="py-4 lg:py-8">
      {" "}
      <Container>
        {/* Header Section */}
        <div className="text-center mb-8 lg:mb-12">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Connect with Fellow African Students
          </h2>
          <p
            className="text-base sm:text-lg max-w-3xl mx-auto px-4"
            style={{ color: "var(--text-secondary)" }}
          >
            Discover students pursuing similar academic goals, share resources,
            form study groups, and build lasting academic partnerships across
            Africa and beyond.
          </p>
        </div>

        {/* Featured Students Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12 lg:mb-16">
          {featuredStudents.map((student) => (
            <div
              key={student.id}
              className="group bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              {/* Student Image */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <Image
                  src={student.image}
                  alt={`${student.name} profile`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="bg-scholarfrik-accent text-gray-900 dark:text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium">
                    {student.year}
                  </span>
                </div>
              </div>

              {/* Student Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {student.name}
                </h3>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mb-1 sm:mb-2">
                  <GraduationCap className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-xs sm:text-sm">{student.program}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mb-1 sm:mb-2">
                  <Globe className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-xs sm:text-sm">
                    {student.university}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mb-3">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-xs sm:text-sm">{student.location}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                  {student.description}
                </p>

                {/* Networking Goals */}
                <div className="mb-3 sm:mb-4">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {student.networkingGoals.slice(0, 2).map((goal) => (
                      <span
                        key={`${student.id}-${goal}`}
                        className="bg-scholarfrik-secondary/10 text-scholarfrik-secondary px-2 py-1 rounded text-xs"
                      >
                        {goal}
                      </span>
                    ))}
                    {student.networkingGoals.length > 2 && (
                      <span className="text-gray-500 text-xs">
                        +{student.networkingGoals.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500" />
                    <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                      {student.achievements}
                    </span>
                  </div>
                  <button className="flex items-center gap-1 text-scholarfrik-accent hover:text-scholarfrik-accent/80 font-medium text-xs sm:text-sm transition-colors cursor-pointer">
                    Connect
                    <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Networking Goals Section */}
        <div className="bg-scholarfrik-primary dark:bg-gray-900 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 mb-12 lg:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h3
              className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4"
              style={{ color: "var(--text-on-dark)" }}
            >
              What Can You Connect For?
            </h3>
            <p
              style={{ color: "var(--text-on-dark)" }}
              className="text-sm sm:text-base"
            >
              Choose your networking goals and find students with similar
              interests
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {networkingGoals.map((goal) => (
              <div key={goal} className="text-center group">
                <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-scholarfrik-secondary rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                    <Target className="h-5 w-5 sm:h-6 sm:w-6 text-gray-900 dark:text-white" />
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white text-xs leading-tight">
                    {goal}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-12 lg:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h3
              className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Success Stories
            </h3>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-sm sm:text-base"
            >
              Real connections made through Scholafrik
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {successStories.map((story) => (
              <div
                key={`${story.author}-${story.connection}`}
                className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start gap-3 mb-3 sm:mb-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-scholarfrik-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-gray-900 dark:text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                      {story.author}
                    </h4>
                    <p className="text-xs sm:text-sm text-scholarfrik-accent">
                      {story.connection}
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm italic leading-relaxed">
                  &ldquo;{story.story}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8 lg:p-12">
          <h3
            className="text-2xl lg:text-3xl font-bold mb-4"
            style={{ color: "var(--text-on-dark)" }}
          >
            Ready to Connect with African Students?
          </h3>
          <p
            className="mb-6 max-w-2xl mx-auto"
            style={{ color: "var(--text-on-dark)" }}
          >
            Join thousands of African students who are forming study groups,
            sharing resources, collaborating on projects, and building lasting
            academic partnerships across the continent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <button className="bg-white text-scholarfrik-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer">
                <Users className="h-5 w-5" />
                Join Scholafrik
              </button>
            </Link>
            <Link href="/signup">
              <button className="border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-scholarfrik-primary transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer">
                <Share2 className="h-5 w-5" />
                Find Study Groups
              </button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default HomeContent;
