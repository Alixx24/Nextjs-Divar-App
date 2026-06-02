import { NextResponse } from "next/server";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("XSRF-TOKEN")?.value;

    // if (!token) {
    //   return NextResponse.redirect(new URL("/login", request.url));
    // }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user`, {
        method: "GET",
        headers: {
          "X-XSRF-TOKEN": decodeURIComponent(token),
          ACCEPT: "application/json",
        },
        credentials: "include",
      });

      if (!res.ok) {
        return NextResponse.redirect(new URL("/login", request.url));
      }

      const user = await res.json();

      if (user.user_type !== 1 || !user.mobile_verified_at) {
        return NextResponse.redirect(new URL("/home", request.url));
      }

      return NextResponse.next();
    } catch (error) {
      console.error("Error in middleware:", error);
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};
