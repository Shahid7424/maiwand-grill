import { Marcellus, Archivo } from "next/font/google";
import "./globals.css";

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata = {
  title: "Maiwand Grill — Authentic Afghan Cuisine | Burtonsville, MD",
  description:
    "Maiwand Grill — charcoal-grilled Afghan kabobs, 100% halal, in Burtonsville, MD since 2002. Order direct for pickup or delivery. Catering available.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${marcellus.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
