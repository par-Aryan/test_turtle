import { LoaderFunction, redirect } from "@remix-run/node";

export const loader: LoaderFunction = async ({ request }) => {
  const url = new URL(request.url);
  // Preserve any query parameters when redirecting
  const searchParams = url.search;
  return redirect(`/work${searchParams}`, 301);
};
