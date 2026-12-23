import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isPublicProductionHost } from "@/lib/site";

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (isPublicProductionHost(host)) {
    response.headers.set("X-Robots-Tag", "index, follow");
  } else {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const proxyConfig = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|favicon.svg).*)"],
};
