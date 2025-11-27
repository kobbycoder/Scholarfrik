import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { updateUserProfile } from "@/actions/user";

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { program, university, location, year } = await request.json();

    // Validate required fields
    if (!program || !university || !location || !year) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Update user's academic information using server action
    const success = await updateUserProfile(
      session.user.id,
      program,
      university,
      location,
      year
    );

    if (!success) {
      return NextResponse.json(
        { error: "Failed to complete profile" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Profile completed successfully",
    });
  } catch (error) {
    console.error("Profile completion error:", error);
    return NextResponse.json(
      { error: "Failed to complete profile" },
      { status: 500 }
    );
  }
}
