import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import Link from "next/link";
import { Check, Star, Users, Shield, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing & Membership Plans - Scholarfrik",
  description:
    "Choose the perfect Scholarfrik membership plan for your academic networking needs. Free and premium plans available for African students worldwide.",
  keywords:
    "pricing, membership, plans, premium, free, African students, networking, study groups, scholarships",
};

const features = [
  {
    name: "Profile Creation",
    description: "Create a comprehensive academic profile",
    free: true,
    premium: true,
  },
  {
    name: "Student Search",
    description: "Find students by program, university, or location",
    free: true,
    premium: true,
  },
  {
    name: "Basic Messaging",
    description: "Send messages to other students",
    free: "5 messages/day",
    premium: "Unlimited",
  },
  {
    name: "Join Study Groups",
    description: "Participate in existing study groups",
    free: true,
    premium: true,
  },
  {
    name: "Create Study Groups",
    description: "Start your own study groups",
    free: false,
    premium: true,
  },
  {
    name: "Advanced Search Filters",
    description: "Filter by research interests, achievements, etc.",
    free: false,
    premium: true,
  },
  {
    name: "Research Collaboration",
    description: "Connect with research partners",
    free: false,
    premium: true,
  },
  {
    name: "Scholarship Alerts",
    description: "Get notified about relevant opportunities",
    free: false,
    premium: true,
  },
  {
    name: "Priority Support",
    description: "24/7 customer support",
    free: false,
    premium: true,
  },
  {
    name: "Exclusive Events",
    description: "Access to premium webinars and workshops",
    free: false,
    premium: true,
  },
];

const testimonials = [
  {
    name: "Aisha Mbeki",
    university: "University of Cape Town",
    program: "Computer Science",
    text: "The premium features helped me find my research mentor and secure a scholarship. Worth every penny!",
    rating: 5,
  },
  {
    name: "Kwame Asante",
    university: "Makerere University",
    program: "Medicine",
    text: "The study groups feature is amazing. I've connected with medical students across Africa.",
    rating: 5,
  },
  {
    name: "Fatima Al-Hassan",
    university: "University of Lagos",
    program: "Business Administration",
    text: "Premium membership gave me access to exclusive networking events that changed my career path.",
    rating: 5,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8 lg:py-12">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Choose Your Plan
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Start connecting with African students worldwide. Upgrade anytime
              to unlock advanced features and exclusive opportunities.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className="text-gray-600 dark:text-gray-300">Monthly</span>
              <div className="relative">
                <input type="checkbox" className="sr-only" />
                <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full shadow-inner"></div>
                <div className="absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform"></div>
              </div>
              <span className="text-gray-600 dark:text-gray-300">
                Annual{" "}
                <span className="text-scholarfrik-accent font-semibold">
                  (Save 20%)
                </span>
              </span>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
            {/* Free Plan */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 relative">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Free Membership
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Perfect for getting started and exploring the platform
                </p>
                <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  $0
                  <span className="text-lg font-normal text-gray-500 dark:text-gray-400">
                    /month
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Always free, no credit card required
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <Check
                        className={`h-5 w-5 ${
                          feature.free
                            ? "text-green-500"
                            : "text-gray-300 dark:text-gray-600"
                        }`}
                      />
                      <span className="text-gray-900 dark:text-white font-medium">
                        {feature.name}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {feature.free === true
                        ? "Included"
                        : feature.free === false
                        ? "Not included"
                        : feature.free}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/signup"
                className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors text-center block cursor-pointer"
              >
                Get Started Free
              </Link>
            </div>

            {/* Premium Plan */}
            <div className="bg-gradient-to-br from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl shadow-xl p-8 relative">
              {/* Popular Badge */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-scholarfrik-accent text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                  <Star className="h-4 w-4" />
                  <span>Most Popular</span>
                </div>
              </div>

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Premium Membership
                </h3>
                <p className="text-white/90 mb-6">
                  Unlock advanced features and exclusive opportunities
                </p>
                <div className="text-4xl font-bold text-white mb-2">
                  $9.99
                  <span className="text-lg font-normal text-white/80">
                    /month
                  </span>
                </div>
                <p className="text-sm text-white/80">
                  Billed annually: $95.99/year (Save $24)
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-white" />
                      <span className="text-white font-medium">
                        {feature.name}
                      </span>
                    </div>
                    <span className="text-sm text-white/80">
                      {feature.premium === true ? "Included" : feature.premium}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/signup?plan=premium"
                className="w-full bg-white text-scholarfrik-primary py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center block cursor-pointer"
              >
                Start Premium Trial
              </Link>
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Why Choose Premium?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-scholarfrik-accent" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Advanced Networking
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Create study groups, find research partners, and access
                  exclusive networking events with premium students.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-scholarfrik-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-scholarfrik-secondary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Priority Access
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Get early access to scholarship opportunities, academic
                  events, and new platform features.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Enhanced Security
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Verified profiles, priority support, and advanced privacy
                  controls for secure networking.
                </p>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              What Our Premium Members Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 italic">
                    &quot;{testimonial.text}&quot;
                  </p>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonial.program} • {testimonial.university}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Can I cancel anytime?
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Yes, you can cancel your premium subscription at any time.
                  You&apos;ll continue to have access to premium features until
                  the end of your billing period.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Is there a student discount?
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Yes! We offer special pricing for students. Contact our
                  support team with your student ID for additional discounts.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  What payment methods do you accept?
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  We accept all major credit cards, PayPal, and bank transfers.
                  All payments are processed securely.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Do you offer refunds?
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  We offer a 30-day money-back guarantee for all premium
                  subscriptions. Contact support for assistance.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Connect with African Students?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Join thousands of African students who are already building their
              academic networks and advancing their careers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-white text-scholarfrik-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Start Free Today
              </Link>
              <Link
                href="/signup?plan=premium"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-scholarfrik-primary transition-colors cursor-pointer"
              >
                Try Premium Free
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
