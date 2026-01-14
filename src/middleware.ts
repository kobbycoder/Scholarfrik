import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isAuthenticated = !!req.auth;
  const user = req.auth?.user;

  // Define protected routes
  const protectedRoutes = [
    "/dashboard",
    "/discover",
    "/profile",
    "/search",
    "/study-groups",
    "/messages",
  ];

  // Define public auth routes (should redirect if already logged in)
  const authRoutes = ["/login", "/signup"];

  // Define routes that require profile completion
  const requiresProfileCompletion = protectedRoutes;

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
  const isProfileCompletionRoute = pathname === "/complete-profile";

  // Redirect to login if accessing protected route without authentication
  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users from home page to discover
  if (isAuthenticated && pathname === "/") {
    return NextResponse.redirect(new URL("/discover", req.url));
  }

  // Redirect to dashboard if accessing auth routes while authenticated
  if (isAuthRoute && isAuthenticated) {
    // Check if profile is completed
    if (!user?.profileCompleted && !isProfileCompletionRoute) {
      return NextResponse.redirect(new URL("/complete-profile", req.url));
    }
    return NextResponse.redirect(new URL("/discover", req.url));
  }

  // Redirect to profile completion if profile is not completed and trying to access protected routes
  if (
    isAuthenticated &&
    !user?.profileCompleted &&
    requiresProfileCompletion.some((route) => pathname.startsWith(route)) &&
    !isProfileCompletionRoute
  ) {
    return NextResponse.redirect(new URL("/complete-profile", req.url));
  }

  // Allow access to profile completion route only if authenticated and profile not completed
  if (isProfileCompletionRoute) {
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    if (user?.profileCompleted) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api routes (except auth)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$|api/(?!auth)).*)",
  ],
};
