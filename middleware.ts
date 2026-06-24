import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";
import { NextResponse } from "next/server";

const { auth } = NextAuth(authConfig);

const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password", "/child-login"];
const parentRoutes = ["/dashboard", "/children", "/reports", "/settings", "/onboarding", "/manage"];
const childRoutes = ["/home", "/library", "/favorites", "/downloads", "/profile", "/achievements", "/rewards", "/games", "/audio", "/read", "/continue", "/book"];

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;
  const isLoggedIn = !!session?.user;
  const role = session?.user?.role;

  const isAuthRoute = authRoutes.some((r) => pathname.startsWith(r));
  const isParentRoute = parentRoutes.some((r) => pathname.startsWith(r));
  const isChildRoute = childRoutes.some((r) => pathname.startsWith(r));

  if (isLoggedIn && isAuthRoute) {
    const redirect = role === "parent" ? "/dashboard" : "/home";
    return NextResponse.redirect(new URL(redirect, req.url));
  }

  if (!isLoggedIn && (isParentRoute || isChildRoute)) {
    const redirect = isChildRoute ? "/child-login" : "/login";
    return NextResponse.redirect(new URL(redirect, req.url));
  }

  if (isLoggedIn && isParentRoute && role !== "parent") {
    return NextResponse.redirect(new URL("/home", req.url));
  }

  if (isLoggedIn && isChildRoute && role !== "child") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password/:path*",
    "/child-login",
    "/dashboard/:path*",
    "/children/:path*",
    "/reports/:path*",
    "/settings/:path*",
    "/onboarding/:path*",
    "/manage/:path*",
    "/home/:path*",
    "/library/:path*",
    "/favorites/:path*",
    "/downloads/:path*",
    "/profile/:path*",
    "/achievements/:path*",
    "/rewards/:path*",
    "/games/:path*",
    "/audio/:path*",
    "/read/:path*",
    "/book/:path*",
  ],
};
