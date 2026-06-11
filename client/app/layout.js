import { Fraunces, Inter_Tight } from "next/font/google";
import { AuthContextProvider } from "../context/AuthContext";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata = {
  title: "HistoBot — your guide through history",
  description:
    "An AI companion built for the curious. Ask about any era, person, or event and get a clear, scholarly answer in seconds.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${interTight.variable}`}>
      <body className="font-body antialiased bg-gray-950 text-white">
        <AuthContextProvider>{children}</AuthContextProvider>
      </body>
    </html>
  );
}