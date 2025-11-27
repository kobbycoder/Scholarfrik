"use server";

import { BASE_URL } from "@/constants";
import type { Program, AcademicYear, University, City } from "@/types";

/**
 * Fetch all active programs from the database
 */
export async function getPrograms(): Promise<Program[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/lookup/programs`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch programs");
    }

    const data = await response.json();
    return data.programs || [];
  } catch (error) {
    console.error("Error fetching programs:", error);
    return [];
  }
}

/**
 * Fetch all active academic years from the database
 */
export async function getAcademicYears(): Promise<AcademicYear[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/lookup/academic-years`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch academic years");
    }

    const data = await response.json();
    return data.academicYears || [];
  } catch (error) {
    console.error("Error fetching academic years:", error);
    return [];
  }
}

/**
 * Fetch all active universities from the database
 */
export async function getUniversities(): Promise<University[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/lookup/universities`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch universities");
    }

    const data = await response.json();
    return data.universities || [];
  } catch (error) {
    console.error("Error fetching universities:", error);
    return [];
  }
}

/**
 * Fetch all active cities from the database
 */
export async function getCities(): Promise<City[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/lookup/cities`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch cities");
    }

    const data = await response.json();
    return data.cities || [];
  } catch (error) {
    console.error("Error fetching cities:", error);
    return [];
  }
}

/**
 * Fetch all lookup data at once for efficiency
 */
export async function getAllLookupData() {
  try {
    const [programs, academicYears, universities, cities] = await Promise.all([
      getPrograms(),
      getAcademicYears(),
      getUniversities(),
      getCities(),
    ]);

    return {
      programs,
      academicYears,
      universities,
      cities,
    };
  } catch (error) {
    console.error("Error fetching lookup data:", error);
    return {
      programs: [],
      academicYears: [],
      universities: [],
      cities: [],
    };
  }
}
