import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import {
  ChevronDown,
  HelpCircle,
  Users,
  Shield,
  Globe,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "FAQ - Frequently Asked Questions | Scholarfrik",
  description:
    "Find answers to common questions about Scholarfrik, our features, membership plans, and how to connect with African students worldwide.",
  keywords:
    "FAQ, help, support, African students, networking, study groups, membership, Scholarfrik questions",
};

const faqCategories = [
  {
    title: "Getting Started",
    icon: <HelpCircle className="h-5 w-5" />,
    questions: [
      {
        question: "What is Scholarfrik?",
        answer:
          "Scholarfrik is a platform connecting African students worldwide for academic collaboration, study groups, research partnerships, and professional networking. We help students find peers, share resources, and build lasting academic connections.",
      },
      {
        question: "How do I create an account?",
        answer:
          "Click the 'Join Scholarfrik' button on our homepage, fill out the signup form with your personal and academic information, verify your email, and you're ready to start connecting with fellow African students.",
      },
      {
        question: "Is Scholarfrik free to use?",
        answer:
          "Yes! Scholarfrik offers a free membership with access to basic features including profile creation, student search, and joining study groups. We also offer premium memberships with advanced features for enhanced networking and collaboration.",
      },
      {
        question: "Which countries are supported?",
        answer:
          "Scholarfrik supports students from all African countries and African students studying anywhere in the world. Our platform is designed to connect the global African student community regardless of location.",
      },
    ],
  },
  {
    title: "Features & Functionality",
    icon: <Users className="h-5 w-5" />,
    questions: [
      {
        question: "How do I find students in my program?",
        answer:
          "Use our search feature to filter students by academic program, university, location, or research interests. You can also browse by university or join program-specific study groups to connect with peers.",
      },
      {
        question: "Can I create study groups?",
        answer:
          "Yes! You can create study groups for specific courses or subjects, invite fellow students, and collaborate on assignments, exam preparation, and project work. Study groups can have up to 5 members for optimal collaboration.",
      },
      {
        question: "How do I connect with research partners?",
        answer:
          "Graduate students can use our research collaboration feature to find partners with similar research interests, share resources, collaborate on publications, and form academic partnerships across institutions.",
      },
      {
        question: "Is there a messaging system?",
        answer:
          "Yes, Scholarfrik includes a secure messaging system for direct communication between students. You can send messages, share files, and coordinate study sessions or research collaborations.",
      },
    ],
  },
  {
    title: "Privacy & Safety",
    icon: <Shield className="h-5 w-5" />,
    questions: [
      {
        question: "Is my personal information safe?",
        answer:
          "Absolutely. We use industry-standard encryption and security measures to protect your data. Your academic information is only visible to other verified students, and you control what information is shared publicly.",
      },
      {
        question: "Can I control who sees my profile?",
        answer:
          "Yes, you have full control over your privacy settings. You can choose to make your profile visible to all students, only students in your program, or keep it private and only share with specific connections.",
      },
      {
        question: "How do you verify student accounts?",
        answer:
          "We verify accounts through email confirmation and academic institution validation. Premium members can undergo additional verification for enhanced trust and credibility on the platform.",
      },
      {
        question: "What if I encounter inappropriate behavior?",
        answer:
          "Scholarfrik has a zero-tolerance policy for harassment or inappropriate behavior. You can report users through our reporting system, and our moderation team will investigate and take appropriate action.",
      },
    ],
  },
  {
    title: "Membership & Pricing",
    icon: <BookOpen className="h-5 w-5" />,
    questions: [
      {
        question: "What's included in the free membership?",
        answer:
          "Free members get access to basic profile creation, student search, joining study groups, and limited messaging. This is perfect for students who want to explore the platform and make initial connections.",
      },
      {
        question: "What are the benefits of premium membership?",
        answer:
          "Premium members get unlimited messaging, advanced search filters, priority support, exclusive study groups, research collaboration tools, and access to scholarship opportunities and academic events.",
      },
      {
        question: "How do I upgrade to premium?",
        answer:
          "You can upgrade to premium anytime from your dashboard. We offer monthly and annual plans with significant savings on the yearly option. Payment is secure and processed through our trusted payment partners.",
      },
      {
        question: "Do you offer student discounts?",
        answer:
          "Yes! We offer special student pricing and seasonal discounts. Follow our blog and social media for announcements about special offers and promotional pricing.",
      },
    ],
  },
  {
    title: "Technical Support",
    icon: <Globe className="h-5 w-5" />,
    questions: [
      {
        question: "What devices are supported?",
        answer:
          "Scholarfrik works on all devices - desktop computers, tablets, and mobile phones. We have responsive web design and are working on native mobile apps for iOS and Android.",
      },
      {
        question: "I'm having trouble logging in. What should I do?",
        answer:
          "First, check that you're using the correct email and password. If you've forgotten your password, use the 'Forgot Password' link on the login page. If issues persist, contact our support team.",
      },
      {
        question: "How do I update my profile information?",
        answer:
          "Go to your dashboard and click on 'Edit Profile'. You can update your academic information, add achievements, courses, and networking goals. Changes are saved automatically.",
      },
      {
        question: "Can I delete my account?",
        answer:
          "Yes, you can delete your account at any time from your account settings. This will permanently remove your profile and data from our platform. We recommend downloading any important information before deletion.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Find answers to common questions about Scholarfrik and how to make
              the most of your student networking experience
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for answers..."
                className="w-full px-6 py-4 pr-12 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <HelpCircle className="h-6 w-6 text-gray-400" />
              </div>
            </div>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-12">
            {faqCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
              >
                <div className="flex items-center space-x-3 mb-8">
                  <div className="text-scholarfrik-accent">{category.icon}</div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {category.title}
                  </h2>
                </div>

                <div className="space-y-6">
                  {category.questions.map((faq, faqIndex) => (
                    <details
                      key={faqIndex}
                      className="group border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-300"
                    >
                      <summary className="flex items-center justify-between p-6 cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-300">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                          {faq.question}
                        </h3>
                        <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400 group-open:rotate-180 transition-transform duration-300 flex-shrink-0" />
                      </summary>
                      <div className="p-6 pt-0">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Support */}
          <div className="mt-16 bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Still Have Questions?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Can&apos;t find what you&apos;re looking for? Our support team is
              here to help you get the most out of Scholarfrik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-white text-scholarfrik-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Contact Support
              </a>
              <a
                href="mailto:support@scholarfrik.com"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-scholarfrik-primary transition-colors cursor-pointer"
              >
                Email Us
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
              <Users className="h-8 w-8 text-scholarfrik-accent mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Getting Started Guide
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                New to Scholarfrik? Follow our step-by-step guide to set up your
                profile and start connecting.
              </p>
              <a
                href="/signup"
                className="text-scholarfrik-accent hover:underline text-sm font-medium"
              >
                Get Started →
              </a>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
              <Shield className="h-8 w-8 text-scholarfrik-accent mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Safety & Privacy
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Learn about our safety measures and how to protect your privacy
                while networking with students.
              </p>
              <a
                href="/privacy"
                className="text-scholarfrik-accent hover:underline text-sm font-medium"
              >
                Privacy Policy →
              </a>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
              <BookOpen className="h-8 w-8 text-scholarfrik-accent mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Community Guidelines
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Understand our community standards and how to be a positive
                member of the Scholarfrik network.
              </p>
              <a
                href="/terms"
                className="text-scholarfrik-accent hover:underline text-sm font-medium"
              >
                Read Guidelines →
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
