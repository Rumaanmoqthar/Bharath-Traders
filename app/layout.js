import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TermsProvider from "./components/TermsProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: "variable",
});

export const metadata = {
  title: "Bharath Traders — Cement, Steel & Hardware, Konanur",
  description:
    "Bharath Traders, Konanur: authorised dealer for cement, TMT steel, roofing sheets, pipes and hardware since 2011. Delivery across Hassan, Mysuru and Kodagu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-champagne-50 text-mocha-900">
        <TermsProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </TermsProvider>
      </body>
    </html>
  );
}
