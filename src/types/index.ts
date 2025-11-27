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

// Lookup data interfaces
export interface Program {
  id: string;
  name: string;
  category: string;
}

export interface AcademicYear {
  id: string;
  name: string;
  level: string;
}

export interface University {
  id: string;
  name: string;
  abbreviation: string | null;
  country_name: string;
  city_name: string | null;
}

export interface City {
  id: string;
  name: string;
  country_name: string;
  country_code: string;
}

// Re-export modal types for convenience
export * from "./modal";
