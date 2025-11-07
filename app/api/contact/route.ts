import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const formData = await req.formData();
  const payload = Object.fromEntries(formData.entries());

  // In a real implementation, forward to CRM/email here.
  console.log("New consult request", payload);

  return NextResponse.redirect("/thank-you", { status: 303 });
}
