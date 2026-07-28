import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

export const dynamic = "force-dynamic";

const redis = Redis.fromEnv();

export async function GET() {
  try {
    const count = await redis.get<number>("obitisi:install-count");
    return NextResponse.json({ count: Number(count ?? 0) });
  } catch {
    return NextResponse.json({ count: null }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { installationId } = await request.json() as { installationId?: string };
    if (!installationId || !/^[a-f0-9-]{20,64}$/i.test(installationId)) {
      return NextResponse.json({ error: "Invalid installation ID" }, { status: 400 });
    }

    const key = `obitisi:installation:${installationId}`;
    const claimed = await redis.set(key, 1, { nx: true });
    const count = claimed === "OK"
      ? await redis.incr("obitisi:install-count")
      : Number(await redis.get<number>("obitisi:install-count") ?? 0);
    return NextResponse.json({ count, counted: claimed === "OK" });
  } catch {
    return NextResponse.json({ error: "Impact counter is unavailable" }, { status: 503 });
  }
}
