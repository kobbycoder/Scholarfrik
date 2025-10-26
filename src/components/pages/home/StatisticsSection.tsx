import Container from "@/components/shared/Container";
import { Users, GraduationCap, Globe, Heart } from "lucide-react";
import Image from "next/image";

const StatisticsSection = () => {
  const stats = [
    {
      icon: Users,
      number: "15,000",
      label: "+ African Students",
      description: "Connected across the continent",
    },
    {
      icon: GraduationCap,
      number: "200",
      label: "+ Study Groups",
      description: "Active collaborative learning",
    },
    {
      icon: Globe,
      number: "50",
      label: "+ Universities",
      description: "From across Africa",
    },
    {
      icon: Heart,
      number: "5,000",
      label: "+ Connections Made",
      description: "Meaningful academic partnerships",
    },
  ];

  return (
    <div className="py-4 lg:py-8">
      <Container>
        <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mx-4 sm:mx-0">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/images/african-people.jpg"
              alt="Students in educational environment"
              fill
              className="object-cover"
            />
            {/* Teal overlay */}
            <div className="absolute inset-0 bg-scholarfrik-secondary/60" />
          </div>

          {/* Content */}
          <div className="relative z-10 py-6 sm:py-8 lg:py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {stats.map((stat) => {
                const IconComponent = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    {/* Icon with orange background */}
                    <div className="flex justify-center mb-3 sm:mb-4">
                      <div className="relative">
                        {/* Orange blob background */}
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                          <IconComponent
                            className="h-6 w-6 sm:h-8 sm:w-8"
                            style={{ color: "var(--text-primary)" }}
                          />
                        </div>
                        {/* White outline */}
                        <div className="absolute inset-0 w-12 h-12 sm:w-16 sm:h-16 border-2 border-white rounded-full"></div>
                      </div>
                    </div>

                    {/* Number */}
                    <div
                      className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2"
                      style={{ color: "var(--text-on-dark)" }}
                    >
                      {stat.number}
                    </div>

                    {/* Label */}
                    <div
                      className="text-xs sm:text-sm lg:text-base font-medium"
                      style={{ color: "var(--text-on-dark)" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top and bottom borders */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-yellow-200"></div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-200"></div>
        </div>
      </Container>
    </div>
  );
};

export default StatisticsSection;
