import { NextResponse } from "next/server";
import { generateToken } from "@/lib/auth";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = generateToken();
    const response = NextResponse.json({ success: true });
    response.cookies.set("token", token, { httpOnly: true });
    return response;
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}