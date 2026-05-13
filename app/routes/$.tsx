// app/routes/$.tsx
import { LoaderFunctionArgs, redirect } from "@remix-run/node";
import Custom404 from "./404";
import { getRedirectUrl, logRedirectDebug } from "../../utils/redirectUtils";

export function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  console.log("🚨 CATCH-ALL ROUTE HIT:", pathname);

  // Check if the current pathname needs to be redirected
  const redirectUrl = getRedirectUrl(pathname, request.url);

  logRedirectDebug("CATCH_ALL", pathname, redirectUrl);

  if (redirectUrl) {
    console.log("🔄 Performing redirect from catch-all route");
    return redirect(redirectUrl, {
      status: 301,
      headers: {
        "Cache-Control": "public, max-age=31536000",
      },
    });
  }

  console.log("404 - No redirect found, showing 404 page");
  return new Response("Not Found", {
    status: 404,
  });
}

// Export your existing 404 component to be shown for all unmatched routes
export default function CatchAllRoute() {
  return <Custom404 />;
}
