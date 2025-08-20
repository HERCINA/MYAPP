import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Small Site",
  description: "Small site with next.js and tailwind"
};
export default function
  RootLayout({ children }:
    { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-gray-100 text-gray-800 flex flex-col min-h-screen">
        <header className="bg-blue-600 p-4 flex  justify-between ">
          <div>
            <h1 className="text-xl font-semibold">My App</h1>
          </div>
          <div className="space-x-7">
            <Link href="/" className="text-white hover:underline">Home</Link>
            <Link href="/about" className="text-white hover:underline">About Us</Link>
            <Link href="/contac" className="text-white hover:underline">Contact</Link>
          </div>
        </header>
        <main className="flex-grow container p-4 mx-auto">{children}</main>


         {/* Footer */}
      <footer className="bg-gray-800 text-white p-4 mt-8">
        <div className="container mx-auto text-center text-sm">
          &copy; {new Date().getFullYear()} My App. All rights reserved.
        </div>
      </footer>
      </body>
    </html>
  );
}