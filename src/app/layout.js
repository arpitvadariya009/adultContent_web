import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Kuku Streaming",
  description: "Watch your favorite shows and reels",
};

import { ThemeProvider } from "@/context/ThemeContext";
import { ReelsProvider } from "@/context/ReelsContext";
import { getReelsData } from "@/lib/data";

export default async function RootLayout({ children }) {
  // Fetch data on the server
  const initialReels = await getReelsData();

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/icon/app_icon.jpg" />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
            <ReelsProvider initialReels={initialReels}>
                {children}
            </ReelsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
