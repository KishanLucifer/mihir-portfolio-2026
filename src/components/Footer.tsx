import Link from "next/link";

export default function Footer() {
  return (
    <>
      <footer className="bg-slate-900 dark:bg-slate-950 text-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-serif font-bold text-lg mb-4">Wildlife</h3>
              <p className="text-sm text-background/80">
                Professional wildlife photography showcasing the beauty of
                nature.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-background/80">
                <li>
                  <Link
                    href="/"
                    className="hover:text-background transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gallery"
                    className="hover:text-background transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-background transition-colors">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Collections</h4>
              <ul className="space-y-2 text-sm text-background/80">
                <li>
                  <Link
                    href="/gallery"
                    className="hover:text-background transition-colors">
                    Birds
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gallery"
                    className="hover:text-background transition-colors">
                    Wild Animals
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gallery"
                    className="hover:text-background transition-colors">
                    Reptiles
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-background/80">
                <li>Email: contact@wildlife.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>pathname: Kenya</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm text-background/70">
            <p>&copy; 2024 Wildlife Photography. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
