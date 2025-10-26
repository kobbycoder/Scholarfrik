import Container from "@/components/shared/Container";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactHerosection = () => {
  return (
    <div className="min-h-[80vh] bg-white py-4">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Image and Contact Details */}
          <div>
            {/* Image */}
            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-8">
              <Image
                src="/images/african-people.jpg"
                alt="Contact us"
                fill
                className="object-cover"
              />
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-scholarfrik-accent flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-gray-900" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Email</p>
                  <p className="text-gray-600">contact@scholafrik.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-scholarfrik-accent flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-gray-900" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Phone</p>
                  <p className="text-gray-600">+1 (555) 000-0000</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-scholarfrik-accent flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-gray-900" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Office</p>
                  <p className="text-gray-600">
                    Building A, University District
                    <br />
                    Accra, Ghana
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div>
            <div className="mb-8">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Get in touch
              </h1>
              <p className="text-lg text-gray-600">
                Our friendly team would love to hear from you.
              </p>
            </div>

            <form className="space-y-6">
              {/* First Name */}
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  First name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="First name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent transition-all duration-200 outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent transition-all duration-200 outline-none"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone number
                </label>
                <div className="flex gap-2">
                  <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent transition-all duration-200 outline-none">
                    <option>GH</option>
                    <option>NG</option>
                    <option>ZA</option>
                    <option>KE</option>
                    <option>EG</option>
                  </select>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+233 XX XXX XXXX"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent transition-all duration-200 outline-none"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Leave us a message..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent transition-all duration-200 resize-none outline-none"
                />
              </div>

              {/* Privacy Policy */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="privacy"
                  name="privacy"
                  className="mt-1 h-4 w-4 text-scholarfrik-accent border-gray-300 rounded focus:ring-scholarfrik-accent"
                />
                <label htmlFor="privacy" className="text-sm text-gray-600">
                  I agree to the{" "}
                  <a
                    href="/privacy"
                    className="text-scholarfrik-accent hover:underline"
                  >
                    privacy policy
                  </a>{" "}
                  .
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-scholarfrik-secondary text-white px-8 py-4 rounded-lg font-semibold hover:bg-scholarfrik-secondary/90 transition-colors duration-300"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactHerosection;
