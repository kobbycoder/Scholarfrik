import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Plus,
  Users,
  BookOpen,
  Globe,
  Award,
  Calendar,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Research Collaboration - Connect with African Researchers | Scholarfrik",
  description:
    "Find research partners, collaborate on academic projects, and advance knowledge with African researchers worldwide. Join our research collaboration network.",
  keywords:
    "research collaboration, African researchers, academic partnerships, research projects, PhD students, academic networking, research opportunities",
};

const researchProjects = [
  {
    id: 1,
    title: "Sustainable Agriculture in Sub-Saharan Africa",
    field: "Agricultural Sciences",
    university: "University of Ghana",
    researcher: "Dr. Grace Okafor",
    description:
      "Investigating sustainable farming practices and their impact on food security across West Africa.",
    status: "Active",
    collaborators: 3,
    maxCollaborators: 5,
    image: "/images/she-smiling.jpg",
    tags: ["Sustainability", "Food Security", "West Africa"],
    requirements: "PhD in Agriculture or related field",
    duration: "2 years",
  },
  {
    id: 2,
    title: "AI Applications in African Healthcare",
    field: "Computer Science",
    university: "University of Cape Town",
    researcher: "Prof. Aisha Mbeki",
    description:
      "Developing AI solutions for diagnostic imaging and patient care in resource-limited settings.",
    status: "Recruiting",
    collaborators: 2,
    maxCollaborators: 4,
    image: "/images/happy-girls.png",
    tags: ["Artificial Intelligence", "Healthcare", "Machine Learning"],
    requirements: "PhD in CS with ML experience",
    duration: "3 years",
  },
  {
    id: 3,
    title: "Renewable Energy Systems for Rural Communities",
    field: "Engineering",
    university: "Cairo University",
    researcher: "Dr. Ahmed Hassan",
    description:
      "Designing and implementing solar and wind energy systems for off-grid communities.",
    status: "Active",
    collaborators: 4,
    maxCollaborators: 6,
    image: "/images/medium-girls.jpg",
    tags: ["Renewable Energy", "Rural Development", "Engineering"],
    requirements: "MSc/PhD in Engineering",
    duration: "2.5 years",
  },
  {
    id: 4,
    title: "Digital Financial Inclusion in East Africa",
    field: "Economics",
    university: "University of Nairobi",
    researcher: "Prof. David Kimani",
    description:
      "Analyzing the impact of mobile money and digital banking on economic development.",
    status: "Recruiting",
    collaborators: 1,
    maxCollaborators: 3,
    image: "/images/they-smashing.jpg",
    tags: ["Economics", "Fintech", "Development"],
    requirements: "PhD in Economics or Finance",
    duration: "18 months",
  },
  {
    id: 5,
    title: "Public Health Interventions in Urban Africa",
    field: "Public Health",
    university: "Makerere University",
    researcher: "Dr. Kwame Asante",
    description:
      "Evaluating community health programs and their effectiveness in urban African settings.",
    status: "Active",
    collaborators: 5,
    maxCollaborators: 5,
    image: "/images/student.jpg",
    tags: ["Public Health", "Urban Health", "Interventions"],
    requirements: "PhD in Public Health",
    duration: "2 years",
    isFull: true,
  },
  {
    id: 6,
    title: "Legal Frameworks for Digital Rights in Africa",
    field: "Law",
    university: "University of Lagos",
    researcher: "Prof. Fatima Al-Hassan",
    description:
      "Examining data protection laws and digital rights frameworks across African countries.",
    status: "Recruiting",
    collaborators: 2,
    maxCollaborators: 4,
    image: "/images/african-people.jpg",
    tags: ["Law", "Digital Rights", "Data Protection"],
    requirements: "PhD in Law or related field",
    duration: "2 years",
  },
];

const collaborationTypes = [
  {
    icon: <Users className="h-6 w-6" />,
    title: "Joint Research",
    description:
      "Collaborate on research projects with shared objectives and resources",
  },
  {
    icon: <BookOpen className="h-6 w-6" />,
    title: "Publication Partnerships",
    description:
      "Co-author papers and publications with researchers in your field",
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Cross-Cultural Studies",
    description:
      "Conduct comparative studies across different African countries",
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "Grant Applications",
    description: "Apply for funding opportunities as collaborative teams",
  },
];

const benefits = [
  "Access to diverse research methodologies and perspectives",
  "Shared resources and expertise across institutions",
  "Increased publication opportunities and impact",
  "Cross-cultural research insights",
  "Enhanced funding opportunities through collaboration",
  "Professional networking and career development",
];

export default function ResearchCollaborationPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Research Collaboration
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Connect with African researchers worldwide. Collaborate on
              groundbreaking projects, share knowledge, and advance academic
              research together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="h-5 w-5" />
                Start Research Project
              </Link>
              <Link
                href="/signup"
                className="border-2 border-scholarfrik-accent text-scholarfrik-accent hover:bg-scholarfrik-accent hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="h-5 w-5" />
                Find Collaborators
              </Link>
            </div>
          </div>

          {/* Collaboration Types */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Types of Collaboration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {collaborationTypes.map((type, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-scholarfrik-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-scholarfrik-accent">{type.icon}</div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {type.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {type.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Benefits of Research Collaboration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-scholarfrik-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Active Research Projects */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Active Research Projects
              </h2>
              <div className="flex items-center space-x-4">
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Fields</option>
                  <option>Agricultural Sciences</option>
                  <option>Computer Science</option>
                  <option>Engineering</option>
                  <option>Economics</option>
                  <option>Public Health</option>
                  <option>Law</option>
                </select>
                <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>All Status</option>
                  <option>Recruiting</option>
                  <option>Active</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {researchProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-40">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          project.status === "Active"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                            : "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                    {project.isFull && (
                      <div className="absolute top-4 right-4">
                        <span className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400 px-3 py-1 rounded-full text-sm font-medium">
                          Full
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      {project.field} • {project.university}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Led by {project.researcher}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Project Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Users className="h-4 w-4 mr-2" />
                        <span>
                          {project.collaborators}/{project.maxCollaborators}{" "}
                          collaborators
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>Duration: {project.duration}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{project.university}</span>
                      </div>
                    </div>

                    {/* Requirements */}
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                        Requirements:
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {project.requirements}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.tags.map((tag) => (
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
                      disabled={project.isFull}
                      className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                        project.isFull
                          ? "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                          : "bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white cursor-pointer"
                      }`}
                    >
                      {project.isFull ? "Project Full" : "Express Interest"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              How Research Collaboration Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Find Collaborators
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Search for researchers in your field or browse active research
                  projects looking for collaborators.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Connect & Discuss
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Reach out to potential collaborators, discuss research ideas,
                  and align on project objectives and methodologies.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Collaborate & Publish
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Work together on research, share resources, and co-author
                  publications that advance knowledge in your field.
                </p>
              </div>
            </div>
          </div>

          {/* Success Stories */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Collaboration Success Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-scholarfrik-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    &quot;Our collaboration led to a Nature publication&quot;
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                    &quot;Working with researchers from three different African
                    universities, we published groundbreaking research on
                    sustainable agriculture that was featured in Nature.&quot;
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    - Dr. Grace Okafor, University of Ghana
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-scholarfrik-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    &quot;Cross-continental research partnership&quot;
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                    &quot;Through Scholarfrik, I connected with AI researchers
                    across Africa. Our collaborative project secured $500K in
                    funding and is now impacting healthcare delivery.&quot;
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    - Prof. Aisha Mbeki, University of Cape Town
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Start Collaborating?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Join African researchers worldwide in advancing knowledge and
              making meaningful contributions to your field.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-white text-scholarfrik-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Join Research Network
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-scholarfrik-primary transition-colors cursor-pointer"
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
