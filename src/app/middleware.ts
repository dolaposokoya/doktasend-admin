// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Simulate auth check (replace with real logic)
  const isLoggedIn = request.cookies.get("auth-token")?.value;

  const { pathname } = request.nextUrl;

  // Paths that should NOT trigger middleware (public pages)
  const publicPaths = ["/signin", "/signup"];
console.log("isLoggedIn",isLoggedIn)
  // 1️⃣ If user not logged in and tries to access protected routes → redirect to /signin
  if (!isLoggedIn && !publicPaths.includes(pathname)) {
    const signinUrl = new URL("/signin", request.url);
    return NextResponse.redirect(signinUrl);
  }

  // 2️⃣ If user *is* logged in and goes to /signin or /signup → redirect to dashboard
  if (isLoggedIn && publicPaths.includes(pathname)) {
    // const dashboardUrl = new URL("/", request.url);
    const dashboardUrl = new URL("/signin", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  // 3️⃣ Otherwise continue as normal
  return NextResponse.next();
}

// Define which routes middleware should run on
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
