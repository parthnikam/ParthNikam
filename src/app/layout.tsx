import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "../components/Sidebar";

const socials = [
  { name: "GitHub", href: "https://github.com/ParthNikam" },
  { name: "LinkedIn", href: "https://linkedin.com/in/parthnikam108" },
  { name: "X", href: "https://x.com/prthnkm" },
  { name: "Email", href: "mailto:108parthnikam@gmail.com" }];

export const metadata: Metadata = {
  title: "Parth Nikam",
  description: "Parth Nikam's Portfolio Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Titillium+Web:ital,wght@0,200;0,300;0,400;0,600;0,700;0,900;1,200;1,300;1,400;1,600;1,700&display=swap" rel="stylesheet"/>
      </head>
      <body className="font-sans antialiased" style={{ fontFamily: "'Titillium Web', sans-serif" }}>
        <div className="light min-h-screen w-full overflow-x-clip bg-background text-foreground antialiased px-4 py-6 sm:px-6 sm:py-12">
          <div className="mx-auto w-full max-w-4xl">
            <div className="grid grid-cols-1 items-start gap-2 lg:mt-16 lg:grid-cols-[8rem_minmax(0,1fr)]">
              <Sidebar className="lg:fixed lg:left-[max(1.5rem,calc((100vw_-_56rem)/2))] lg:top-28" />
              <main className="w-full min-w-0 lg:col-start-2">
                {children}
              </main>
            </div>
            <footer className="mt-12 border-t border-border py-5">
              <nav aria-label="Social links" className="flex items-center gap-x-5 overflow-x-auto">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-foreground transition-colors hover:text-muted-foreground"
                  >
                    {social.name}
                  </a>
                ))}
              </nav>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
