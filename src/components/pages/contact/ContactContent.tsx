import Container from "@/components/shared/Container";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { ChevronDownIcon } from "lucide-react";
import Image from "next/image";

const ContactContent = () => {
  const faqs = [
    {
      question: "How do I join Scholafrik?",
      answer:
        "Signing up for Scholafrik is easy! Simply click the 'Join Scholafrik' button on the homepage and create your account with your email and basic information. Our registration process takes less than 5 minutes.",
    },
    {
      question: "Is Scholafrik only for African students?",
      answer:
        "While Scholafrik is designed to connect African students worldwide, our platform welcomes any student interested in building academic partnerships and networking with the African student community. We embrace diversity and cross-cultural learning.",
    },
    {
      question: "How do I find study partners?",
      answer:
        "Use our search functionality to filter students by program, university, research interests, or location. You can then view their profiles, see their networking goals, and send them a connection request to start collaborating.",
    },
    {
      question: "Are there any fees to use Scholafrik?",
      answer:
        "No! Scholafrik is completely free for students. Our mission is to make academic networking accessible to all African students, regardless of their financial situation.",
    },
    {
      question: "Can I create or join study groups?",
      answer:
        "Absolutely! You can create your own study group or join existing ones through our platform. Study groups help you collaborate, share resources, and prepare for exams together.",
    },
    {
      question: "How secure is my personal information?",
      answer:
        "We take your privacy seriously. Your personal information is encrypted and stored securely. You have full control over what information is visible to other students in your profile settings.",
    },
  ];

  return (
    <div className="bg-scholarfrik-primary py-8 lg:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* FAQs Section */}
          <div>
            <div className="mb-6 lg:mb-8">
              <h2
                className="text-2xl lg:text-3xl font-semibold tracking-tight"
                style={{ color: "var(--text-on-dark)" }}
              >
                Frequently Asked Questions
              </h2>
              <p
                className="mt-2 text-base"
                style={{ color: "var(--text-on-dark)" }}
              >
                Find answers to common questions about Scholafrik
              </p>
            </div>
            <div className="space-y-2 bg-white/5 backdrop-blur-sm rounded-2xl shadow-lg p-2">
              {faqs.map((faq) => (
                <Disclosure
                  key={faq.question}
                  as="div"
                  className="p-4 mb-2 bg-scholarfrik-secondary-dark rounded-xl"
                >
                  <DisclosureButton className="group flex w-full items-center justify-between">
                    <span
                      className="text-sm lg:text-base font-medium"
                      style={{ color: "var(--text-on-dark)" }}
                    >
                      {faq.question}
                    </span>
                    <ChevronDownIcon
                      className="size-5"
                      style={{ color: "var(--text-on-dark)" }}
                    />
                  </DisclosureButton>
                  <DisclosurePanel
                    className="mt-2 text-sm/6"
                    style={{ color: "var(--text-on-dark)" }}
                  >
                    {faq.answer}
                  </DisclosurePanel>
                </Disclosure>
              ))}
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            <Image
              src={"/images/african-people.jpg"}
              alt="African students networking"
              width={650}
              height={800}
              className="object-cover rounded-2xl shadow-2xl h-full w-full"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactContent;
