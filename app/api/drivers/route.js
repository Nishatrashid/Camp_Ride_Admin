import { NextResponse } from "next/server";
import { DriverService } from "@/services/DriverService";

export async function GET() {
  try {
    const data = await new DriverService().getAll();
    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error:error.message }, { status:500 });
  }
}
