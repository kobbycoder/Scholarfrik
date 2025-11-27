import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { provider, providerAccountId } = await request.json();

    if (!provider || !providerAccountId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const accounts = await sql`
      SELECT id 
      FROM oauth_accounts 
      WHERE provider = ${provider} 
      AND provider_account_id = ${providerAccountId}
    `;

    return NextResponse.json({
      isLinked: accounts.length > 0,
    });
  } catch (error) {
    console.error("Error checking OAuth account:", error);
    return NextResponse.json(
      { error: "Failed to check account" },
      { status: 500 }
    );
  }
}
