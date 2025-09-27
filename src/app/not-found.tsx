import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Container from "@/components/shared/Container";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-scholarfrik-gray-50 to-scholarfrik-gray-100 flex items-center justify-center">
      <Container>
        <div className="text-center">
          {/* 404 SVG Image - You can replace this with your custom SVG */}
          <div className="mb-8 flex justify-center">
            <Image
              src="/images/svg/404.svg" // Replace with your 404 SVG path
              alt="404 Error - Page Not Found"
              width={400}
              height={300}
              className="max-w-full h-auto"
              priority
            />
          </div>

          {/* Error Text */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-scholarfrik-gray-700 mb-4">
              Oops! Page Not Found
            </h2>
            <p className="text-lg text-scholarfrik-gray-600 max-w-md mx-auto">
              The page you&apos;re looking for seems to have wandered off into
              the digital wilderness. Don&apos;t worry, even the best explorers
              sometimes take a wrong turn!
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/">
              <Button
                className="bg-scholarfrik-secondary cursor-pointer hover:bg-scholarfrik-secondary-dark text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                size="lg"
              >
                Go Back Home
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                className="border-scholarfrik-primary cursor-pointer text-scholarfrik-primary hover:bg-scholarfrik-primary hover:text-white px-8 py-3 rounded-lg font-medium transition-all duration-200"
                size="lg"
              >
                Learn About Us
              </Button>
            </Link>
          </div>

          {/* Additional Help */}
          <div className="mt-12 p-6 bg-white/50 backdrop-blur-sm rounded-lg border border-scholarfrik-gray-200 max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-scholarfrik-primary mb-2">
              Need Help?
            </h3>
            <p className="text-scholarfrik-gray-600 text-sm">
              If you believe this is an error, please{" "}
              <Link
                href="/contact"
                className="text-scholarfrik-secondary hover:underline"
              >
                contact our support team
              </Link>{" "}
              and we&apos;ll help you find what you&apos;re looking for.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
