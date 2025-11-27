import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { verifyUserPassword, handleGoogleSignIn } from "@/actions/user";

export const authConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const user = await verifyUserPassword(
            credentials.email as string,
            credentials.password as string
          );

          if (!user) {
            return null;
          }

          return {
            id: user.id,
            email: user.email,
            name: `${user.first_name} ${user.last_name}`,
            profileCompleted: user.profile_completed,
            isVerified: user.is_verified,
          };
        } catch (error) {
          console.error("Error in authorize:", error);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        try {
          const result = await handleGoogleSignIn({
            email: user.email || "",
            name: profile?.name || user.name || "",
            provider: account.provider,
            providerAccountId: account.providerAccountId,
            accessToken: account.access_token,
            refreshToken: account.refresh_token,
            expiresAt: account.expires_at,
            tokenType: account.token_type,
            scope: account.scope,
            idToken: account.id_token,
          });

          if (!result.success || !result.user) {
            console.error("Google sign-in failed:", result.error);
            return false;
          }

          // Update user object with data from database
          user.id = result.user.id;
          user.profileCompleted = result.user.profile_completed;
          user.isVerified = result.user.is_verified;

          return true;
        } catch (error) {
          console.error("Error in Google signIn:", error);
          return false;
        }
      }

      return true;
    },
    async jwt({ token, user, account, trigger, session }) {
      // Handle initial sign in
      if (user) {
        token.id = user.id || "";
        token.name = user.name;
        token.email = user.email;
        token.profileCompleted = user.profileCompleted ?? false;
        token.isVerified = user.isVerified ?? false;
      }

      // Handle session update (when update() is called)
      if (trigger === "update" && session) {
        if (session.profileCompleted !== undefined) {
          token.profileCompleted = session.profileCompleted;
        }
      }

      if (account?.provider === "google") {
        token.accessToken = account.access_token;
      }

      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id || "";
        session.user.name = token.name;
        session.user.email = token.email || "";
        session.user.profileCompleted = token.profileCompleted ?? false;
        session.user.isVerified = token.isVerified ?? false;
      }

      return session;
    },
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
} satisfies NextAuthConfig;
