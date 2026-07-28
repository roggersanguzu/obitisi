import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const redis = async (commands: (string | number)[][]) => {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Impact counter storage is not configured");
  const response = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Impact counter storage is unavailable");
  return response.json() as Promise<Array<{ result: unknown }>>;
};

export async function GET() {
  try {
    const result = await redis([["GET", "obitisi:install-count"]]);
    return NextResponse.json({ count: Number(result[0]?.result ?? 0) });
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
    const claimed = await redis([["SET", key, "1", "NX"]]);
    if (claimed[0]?.result === "OK") {
      await redis([["INCR", "obitisi:install-count"]]);
    }
    const total = await redis([["GET", "obitisi:install-count"]]);
    return NextResponse.json({ count: Number(total[0]?.result ?? 0), counted: claimed[0]?.result === "OK" });
  } catch {
    return NextResponse.json({ error: "Impact counter is unavailable" }, { status: 503 });
  }
}
