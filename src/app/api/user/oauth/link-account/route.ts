import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const {
      userId,
      provider,
      providerAccountId,
      accessToken,
      refreshToken,
      expiresAt,
      tokenType,
      scope,
      idToken,
    } = await request.json();

    if (!userId || !provider || !providerAccountId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if account is already linked
    const existingAccounts = await sql`
      SELECT id 
      FROM oauth_accounts 
      WHERE provider = ${provider} 
      AND provider_account_id = ${providerAccountId}
    `;

    if (existingAccounts.length > 0) {
      return NextResponse.json({
        success: true,
        message: "Account already linked",
      });
    }

    // Link the account
    await sql`
      INSERT INTO oauth_accounts (
        user_id, 
        provider, 
        provider_account_id,
        access_token,
        refresh_token,
        expires_at,
        token_type,
        scope,
        id_token
      ) VALUES (
        ${userId},
        ${provider},
        ${providerAccountId},
        ${accessToken || null},
        ${refreshToken || null},
        ${expiresAt || null},
        ${tokenType || null},
        ${scope || null},
        ${idToken || null}
      )
    `;

    return NextResponse.json({
      success: true,
      message: "Account linked successfully",
    });
  } catch (error) {
    console.error("Error linking OAuth account:", error);
    return NextResponse.json(
      { error: "Failed to link account" },
      { status: 500 }
    );
  }
}
