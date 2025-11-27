import { DefaultSession, DefaultUser } from "next-auth";
import { DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      profileCompleted: boolean;
      isVerified: boolean;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    profileCompleted?: boolean;
    isVerified?: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: string;
    profileCompleted: boolean;
    isVerified: boolean;
  }
}
