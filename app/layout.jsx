import Link from "next/link";
import Header from "../components/Header";
import "./globals.css";

export const metadata = {
  title: "Gaimservices — Graphic Design & Branding",
  description:
    "Graphic design, visual identities and motion graphics for businesses and organizations.",
  icons: { icon: "/assets/logo.webp" },
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" className="site-container flex-1">
          {children}
        </main>
        <footer className="site-footer">
          <div className="site-container footer-inner">
            <Link className="footer-brand" href="/">
              gaimservices
            </Link>
            <div
              className="social-links"
              role="group"
              aria-label="Social media"
            >
              <a href="https://www.instagram.com/gaimservices/">
                Instagram <span className="arrow" aria-hidden="true" />
              </a>
              <a href="https://www.behance.net/gaimboi">
                Behance <span className="arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
