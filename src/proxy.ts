import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
    const response = NextResponse.next();
    const pathname = request.nextUrl.pathname;

    // Only in production: dev chunks keep their URL while their content
    // changes, so "immutable" would make the browser hydrate new HTML with
    // stale JavaScript (React hydration mismatch). In dev, keep Next's own
    // no-store defaults.
    if (process.env.NODE_ENV === "production") {
        if (pathname.startsWith("/_next/static") || pathname.match(/\.(?:png|jpg|jpeg|gif|webp|svg|ico|woff2?)$/)) {
            response.headers.set("Cache-Control", "public, max-age=31536000, immutable");
        } else {
            response.headers.set("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400");
        }
    } else if (request.headers.get("accept")?.includes("text/html")) {
        // A browser may still hold dev chunks cached as "immutable" from an
        // earlier session; since dev chunk URLs are stable, it would keep
        // hydrating fresh HTML with stale JavaScript. Drop the origin cache
        // on document loads so dev always starts from the current chunks.
        response.headers.set("Clear-Site-Data", '"cache"');
    }

    return response;
}

export const config = {
    matcher: ["/:path*"],
};
