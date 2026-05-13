// app/routes/search.tsx
import { json, type LoaderFunction, type MetaFunction } from "@remix-run/node";
import FileUpload from "components/FileUpload/FileUpload";

export const meta: MetaFunction = ({ data, location }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;
  return [
    { title: "File Upload | 10turtle" },
    { name: "title", content: "File Upload | 10turtle" },
    {
      name: "description",
      content:
        "Find relevant content, services, and information quickly with the 10turtle search page. Easily locate what you're looking for.",
    },
    {
      name: "keywords",
      content:
        "search, 10turtle, File Upload, find services, design services, graphic design, branding, creative solutions, 10turtle website search",
    },
    { property: "og:title", content: "File Upload | 10turtle" },
    { name: "robots", content: "noindex,nofollow" },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/fileUpload.png",
    },
    {
      property: "og:description",
      content:
        "Find relevant content, services, and information quickly with the 10turtle search page. Easily locate what you're looking for.",
    },
    { name: "twitter:title", content: "File Upload | 10turtle" },
    {
      name: "twitter:description",
      content:
        "Find relevant content, services, and information quickly with the 10turtle search page. Easily locate what you're looking for.",
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: `https://10turtle.com${pathname}`,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "en-AE",
      href: `https://10turtle.ae${pathname}`,
    },
  ];
};
export const loader: LoaderFunction = async ({ request }) => {
  const url = new URL(request.url);
  const domain = {
    url: url.toString(),
    domain: url.hostname,
    pathname: url.pathname,
  };
  return json({
    domain,
  });
};
export default function FileUploadPage() {
  return (
    <>
      <FileUpload />
    </>
  );
}

export function ErrorBoundary({ error }: { error: Error }) {
  console.error("Error in SearchPage:", error);
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong: {error.message}</p>
    </div>
  );
}
