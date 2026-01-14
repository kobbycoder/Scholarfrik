import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { sql } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get("limit") || "5", 10);

    // Get pages user follows
    const pages = await sql`
      SELECT 
        p.id,
        p.name,
        p.description,
        p.profile_picture_url,
        p.cover_picture_url,
        p.followers_count,
        p.category,
        p.slug,
        p.created_at,
        pf.created_at as followed_at
      FROM page_followers pf
      INNER JOIN pages p ON pf.page_id = p.id
      WHERE pf.user_id = ${session.user.id}
        AND p.is_active = TRUE
      ORDER BY pf.created_at DESC
      LIMIT ${limit}
    `;

    return NextResponse.json({ pages });
  } catch (error) {
    console.error("Error fetching user's pages:", error);
    return NextResponse.json(
      { error: "Failed to fetch user's pages" },
      { status: 500 }
    );
  }
}
