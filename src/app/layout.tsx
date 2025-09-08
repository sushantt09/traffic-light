import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "My Next.js App",
  description: "Demo with Home and About page",
};

export default function RootLayout({ children}: any) {
  console.log({children})
  return (
    <html lang="en">
      <body>
        <nav className="p-4 bg-amber-900 flex gap-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
        </nav>
        {children}
        <footer className="fixed bottom-0 h-12 w-full bg-amber-900 text-white flex items-center justify-center">
          testing.com © All media rights reserved.
        </footer>
      </body>
    </html>
  );
}
