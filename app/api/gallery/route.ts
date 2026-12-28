import { NextRequest, NextResponse } from "next/server";
import galleryManifest from "@/data/gallery-manifest.json";

const manifest = galleryManifest as Record<string, string[]>;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const folder = searchParams.get("folder");

  if (!folder) {
    return NextResponse.json(
      { error: "Folder parameter is required" },
      { status: 400 }
    );
  }

  const sanitizedFolder = folder.replace(/\.\./g, "").replace(/^\//, "").trim();
  const images = manifest[sanitizedFolder] ?? [];

  return NextResponse.json(
    { images },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    }
  );
}

