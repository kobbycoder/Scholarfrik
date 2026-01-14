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

    // Get suggested pages (pages user doesn't follow, ordered by followers)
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
        p.created_at
      FROM pages p
      WHERE p.is_active = TRUE
        AND p.is_public = TRUE
        AND NOT EXISTS (
          SELECT 1 FROM page_followers pf
          WHERE pf.page_id = p.id AND pf.user_id = ${session.user.id}
        )
      ORDER BY p.followers_count DESC, p.created_at DESC
      LIMIT ${limit}
    `;

    return NextResponse.json({ pages });
  } catch (error) {
    console.error("Error fetching suggested pages:", error);
    return NextResponse.json(
      { error: "Failed to fetch suggested pages" },
      { status: 500 }
    );
  }
}
