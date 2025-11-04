import { NextRequest, NextResponse } from "next/server";
const COOKIE_MAX_AGE = 24 * 60 * 60;

const SLOGIN_URL = "https://ultrafx.io/vedantsri/v1/api/auth/slogin";
const LOGIN_URL  = "https://ultrafx.io/vedantsri/v1/api/auth/login";

export async function POST(req: NextRequest) {

  const { token, role } = await req.json();

  if (!token ) {
    return NextResponse.json({ error: "Missing token/role" }, { status: 400 });
  }
  const res = NextResponse.json({ ok: true });

  res.cookies.set("token", token, {
    httpOnly: true, 
    sameSite: "lax", 
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  if (role) {
    res.cookies.set("role", String(role), {
      httpOnly: false,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
          maxAge: COOKIE_MAX_AGE,

    });
  } else {
    // Clear any existing role cookie for student login
    res.cookies.set("role", "", { path: "/", maxAge: 0 });
  }

  return res;
}
  // res.cookies.set("role", String(role), {
  //   httpOnly: false, sameSite: "lax", secure: process.env.NODE_ENV === "production",path: "/"
  //   // maxAge: COOKIE_MAX_AGE, path: "/",
  // });
  // return res;
// }

// export async function DELETE() {
//   const res = NextResponse.json({ ok: true });
//   res.cookies.set("token", "", { path: "/", maxAge: 0 });
//   res.cookies.set("role", "", { path: "/", maxAge: 0 });
//   return res;
// }
  export async function DELETE() {
    const res = NextResponse.json({ ok: true });
  const isProd = process.env.NODE_ENV === "production";
    // clear both cookies
    res.cookies.set("token", "", {
      httpOnly: true,
      sameSite: "lax",
      secure: isProd, //  at production time make it true
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });

    res.cookies.set("role", "", {
      httpOnly: false,
      sameSite: "lax",
      secure: isProd, //  at production time make it true
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });

    return res;
  }