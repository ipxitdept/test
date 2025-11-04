import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = new Set<string>(["/login", "/favicon.ico"]);
const roleHome: Record<string, string> = {
  "0": "/dashboard/admin",
  "1": "/teacher",
  "2": "/dashboard",
  "4": "/admin/dashboard",
  // students have no role, so no entry here
};

function isAllowed(path: string, role?: string) {
  if (!role) return false;
  if (role === "0") return true; // admin
  if (role === "1") {
    return (
      path.startsWith("/teacher") ||
      path.startsWith("/tests") ||
      path.startsWith("/question-bank") ||
      path.startsWith("/syllabus") ||
      path.startsWith("/test-analytics") ||
      path.startsWith("/dashboard")
    );
  }
  if (role === "2") {
    if (path.startsWith("/teacher") || path.startsWith("/dashboard/admin")) return false;
    return path.startsWith("/dashboard") || path.startsWith("/student") || !PUBLIC_PATHS.has(path);
  }
  if (role === "4") {
    return (
      path.startsWith("/admin") ||
      path.startsWith("/cash-flow") ||
      path.startsWith("/dashboard") ||
      path.startsWith("/logs") ||
      path.startsWith("/notify") ||
      path.startsWith("/staff") ||
      path.startsWith("/teacher") ||
      path.startsWith("/users")
    );
  }
  return false;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  if (
    pathname.startsWith("/_next") ||
    pathname.match(/\.(png|jpg|jpeg|gif|svg|webp|ico|css|js|map)$/)
  ) {
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;
  const role = req.cookies.get("role")?.value;

  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("fromRoot", "1");
    return NextResponse.redirect(url);
  }

  // if (PUBLIC_PATHS.has(pathname)) {
  //   if (token && role && pathname === "/login") {
  //     const url = req.nextUrl.clone();
  //     url.pathname = roleHome[role] ?? "/dashboard";
  //     return NextResponse.redirect(url);
  //   }
  //   if (token && !role && pathname === "/login") {
  //     const url = req.nextUrl.clone();
  //     url.pathname = "/students/dashboard";
  //     return NextResponse.redirect(url);
  //   }
  //   return NextResponse.next();
  // }

    if (PUBLIC_PATHS.has(pathname)) {
    const fromRoot = req.nextUrl.searchParams.get("fromRoot");

    if (pathname === "/login") {
      // only auto-redirect to role home when this request did NOT originate from '/'
      if (!fromRoot) {
        if (token && role) {
          const url = req.nextUrl.clone();
          url.pathname = roleHome[role] ?? "/dashboard";
          return NextResponse.redirect(url);
        }
        // token only = student
        if (token && !role) {
          const url = req.nextUrl.clone();
          url.pathname = "/students/dashboard";
          return NextResponse.redirect(url);
        }
      }
    }

    return NextResponse.next();
  }

  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    if (role) {
      const res = NextResponse.redirect(url);
      res.cookies.set("role", "", { path: "/login", maxAge: 0 });
      return res;
    }
    return NextResponse.redirect(url);
  }

  if (!role) {
    // No role but token - treat as student, allow only '/students' routes
    if (!pathname.startsWith("/students")) {
      const url = req.nextUrl.clone();
      url.pathname = "/students/dashboard";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // Normal role-based check
  if (!isAllowed(pathname, role)) {
    const url = req.nextUrl.clone();
    url.pathname = roleHome[role ?? "2"] ?? "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|css|js|map)$).*)"],
};
