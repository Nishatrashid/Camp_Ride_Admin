import { NextResponse } from "next/server";
import { FareCalculator, StandardFareStrategy, SurgeFareStrategy } from "@/lib/patterns/fare/FareStrategy";

export async function POST(request) {
  try {
    const body = await request.json();
    const strategy = body.surge
      ? new SurgeFareStrategy(body.multiplier || 1.5)
      : new StandardFareStrategy();
    const fare = new FareCalculator(strategy).calculate({
      distanceKm:Number(body.distanceKm),
      waitingMinutes:Number(body.waitingMinutes || 0)
    });
    return NextResponse.json({ fare });
  } catch (error) {
    return NextResponse.json({ error:error.message }, { status:400 });
  }
}
