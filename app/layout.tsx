import type { Metadata, Viewport } from "next";
import { DEVELOPER } from "@/lib/developer";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const title = `${SITE_NAME} — Sprint planning for projects, tasks and teams`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["Sprint Pilot", "Sprint Pilot AI Pro", "Raj Barmaiya", "meetraj.online", "sprint planning", "sprint board", "kanban board", "task management", "project management", "agile", "open source"],
  authors: [{ name: DEVELOPER.name, url: DEVELOPER.portfolio }],
  creator: DEVELOPER.name,
  openGraph: { type: "website", siteName: SITE_NAME, title, description: SITE_DESCRIPTION },
  twitter: { card: "summary", title, description: SITE_DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: "#0f0e15",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before first paint: dark is the default; switch to light only if the user chose it.
const themeScript = `try{if(localStorage.getItem("theme")==="light"){document.documentElement.classList.remove("dark");document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#f7f6fa")}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink">{children}</body>
    </html>
  );
}
