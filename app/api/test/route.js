import { connect } from "@/app/config/dbconfig";
import { NextResponse } from "next/server";

export async function GET() {
  await connect();
  return NextResponse.json({ status: "ok" });
}
