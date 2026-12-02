import { Lora, Nunito_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["500", "600", "700"],
});

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "600", "700", "800"],
});

export const metadata = {
  title: "Pure Home: Cozy Home Decor, Interiors & DIY Blog",
  description:
    "A home blog for real homes, not showrooms. Small budgets, rented flats, family houses, one idea at a time, tested in rooms people actually live in.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lora.variable} ${nunito.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
