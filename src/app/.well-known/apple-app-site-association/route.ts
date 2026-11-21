import { NextResponse } from "next/server";

/**
 * Apple Universal Links association file.
 * Team ID from Xcode DEVELOPMENT_TEAM; bundle id is iOS Runner product id.
 */
const body = {
  applinks: {
    apps: [],
    details: [
      {
        appID: "5US3YSUK3T.com.pickfoo.app",
        paths: ["/go", "/go/*"],
      },
    ],
  },
};

export function GET() {
  return NextResponse.json(body, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
