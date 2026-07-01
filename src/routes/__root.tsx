import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Try again or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-md border border-input px-4 py-2 text-sm font-medium"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Updated title
      {
        title:
          "Mahaveer Power Solutions | Utility-Scale EPC, Transmission & Renewable Infrastructure",
      },
      // Updated description
      {
        name: "description",
        content:
          "Mahaveer Power Solutions is a leading EPC contractor delivering utility-scale solar parks, wind infrastructure, 220kV–400kV transmission lines, AIS/GIS substations, ROW liaisoning and turnkey grid connectivity solutions across India.",
      },
      { name: "author", content: "Mahaveer Power Solutions" },
      // Theme color
      { name: "theme-color", content: "#07172C" },
      // Open Graph
      {
        property: "og:title",
        content:
          "Mahaveer Power Solutions | Utility-Scale EPC, Transmission & Renewable Infrastructure",
      },
      {
        property: "og:description",
        content:
          "Mahaveer Power Solutions is a leading EPC contractor delivering utility-scale solar parks, wind infrastructure, 220kV–400kV transmission lines, AIS/GIS substations, ROW liaisoning and turnkey grid connectivity solutions across India.",
      },
      { property: "og:type", content: "website" },
      // Replace CDN image with local hero image
      { property: "og:image", content: "/hero.png" },
      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content:
          "Mahaveer Power Solutions | Utility-Scale EPC, Transmission & Renewable Infrastructure",
      },
      {
        name: "twitter:description",
        content:
          "Mahaveer Power Solutions is a leading EPC contractor delivering utility-scale solar parks, wind infrastructure, 220kV–400kV transmission lines, AIS/GIS substations, ROW liaisoning and turnkey grid connectivity solutions across India.",
      },
      { name: "twitter:image", content: "/hero.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // SVG favicon
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      // Apple touch icon
      { rel: "apple-touch-icon", href: "/favicon.svg" },
      // Canonical URL
      { rel: "canonical", href: "https://mahaveerpower.com" },
      // Preload critical images
      { rel: "preload", href: "/hero.png", as: "image" },
      { rel: "preload", href: "/logo.png", as: "image" },
      // Fonts
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      {/* Dark navy background to prevent white flash */}
      <div className="flex min-h-dvh flex-col bg-[#07172C]">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}