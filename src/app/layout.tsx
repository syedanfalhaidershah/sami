import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Personal Portfolio with Next.js 15 + Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="p-4 bg-indigo-600 text-white flex justify-between">
          <h1 className="text-xl font-bold">My Portfolio</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="p-4 bg-gray-200 text-center">
          © 2025 My Portfolio
        </footer>
      </body>
    </html>
  );
}
