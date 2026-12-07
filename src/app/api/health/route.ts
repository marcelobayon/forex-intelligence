import { NextResponse } from "next/server";
import { getCapabilities } from "@/lib/config";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "forex-intelligence",
    milestone: "1 (foundation)",
    paperOnly: true,
    capabilities: getCapabilities(),
    time: new Date().toISOString(),
  });
}
