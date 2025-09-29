export interface NavigationProps {
  label: string;
  href: string;
}

export type Language = "en" | "fr" | "pt";

export interface SomeReasonProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface TrendingCommunitiesProps {
  title: string;
  description: string;
  numberOfStudents: string;
}
