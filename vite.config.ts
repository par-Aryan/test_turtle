import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import dotenv from "dotenv";

dotenv.config();

declare module "@remix-run/node" {
  interface Future {
    v3_singleFetch: true;
  }
}

export default defineConfig({
  plugins: [
    remix({
      future: {
        v3_fetcherPersist: true,
        v3_relativeSplatPath: true,
        v3_throwAbortReason: true,
        v3_singleFetch: true,
        v3_lazyRouteDiscovery: true,
      },
      routes(defineRoutes) {
        return defineRoutes((route) => {
          route("/", "routes/_index.tsx");
          // route("/gig/:slug", "routes/gig/$slug.tsx");
          // route("/services", "routes/services/_index.tsx");
          // route("/services/:slug", "routes/services/$slug.tsx");
          route("/blog", "routes/blog/_index.tsx");
          route("/blog/:slug", "routes/blog/$slug.tsx");
          // route("/news", "routes/news/_index.tsx");
          // route("/news/:slug", "routes/news/$slug.tsx");
          // route("/scope", "routes/scope/_index.tsx");
          // route("/scope/:slug", "routes/scope/$slug.tsx");
          route("/pdfview", "routes/pdfview/_index.tsx");
          route("/pdfview/:slug", "routes/pdfview/$slug.tsx");
          route("/work", "routes/work/_index.tsx");
          route("/work/page", "routes/work/page/_index.tsx");
          route("/work/page/:pageNumber", "routes/work/page/$pageNumber.tsx");
          route("/work/:slug", "routes/work/$slug.tsx");
          route("/work/category", "routes/work/category/_index.tsx");
          route("/work/category/:slug", "routes/work/category/$slug.tsx");
          // Define the static service page
          route("/service", "routes/service/_index.tsx", { index: true });

          // Define the dynamic maingig page
          route(
            "/service/:mainserviceId",
            "routes/service/$mainserviceId/_index.tsx",
            { index: true },
          );

          // Define the dynamic subgig page
          route(
            "/service/:mainserviceId/:subserviceId",
            "routes/service/$mainserviceId/$subserviceId/_index.tsx",
            { index: true },
          );

          // Define the dynamic subgig detail page
          route(
            "/service/:mainserviceId/:subserviceId/:detailId",
            "routes/service/$mainserviceId/$subserviceId/$detailId.tsx",
          );
        });
      },
    }),
    tsconfigPaths(),
  ],

  server: {
    allowedHosts: ["shreya.zooq.app"],
  },

  define: {
    // Expose client-side variables to the browser
    "process.env.PUBLIC_IMAGE_URL": JSON.stringify(
      process.env.PUBLIC_IMAGE_URL,
    ),
    "process.env.VITE_LINKPREVIEW_API": JSON.stringify(
      process.env.VITE_LINKPREVIEW_API,
    ),
    "process.env.VITE_CHATBOT_API": JSON.stringify(
      process.env.VITE_CHATBOT_API,
    ),
    "process.env.VITE_NODE_ENV": JSON.stringify(process.env.VITE_NODE_ENV),
    "process.env.VITE_BASE_URL": JSON.stringify(process.env.VITE_BASE_URL),
    "process.env.BASE_URL_BLOG": JSON.stringify(process.env.BASE_URL_BLOG),
    "process.env.MAINTENANCE_UNTIL": JSON.stringify(
      process.env.MAINTENANCE_UNTIL,
    ),
    "process.env.MAINTENANCE_MODE": JSON.stringify(
      process.env.MAINTENANCE_MODE,
    ),
    "process.env.PUBLIC_REACT_APP_IMAGE_URL": JSON.stringify(
      process.env.PUBLIC_REACT_APP_IMAGE_URL,
    ),
    // Server-only variables are automatically available via process.env
    // No need to define BASE_URL or BASE_URL_BLOG here unless you want them client-side
  },
});
