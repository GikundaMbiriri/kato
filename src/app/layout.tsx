import type { Metadata } from "next";
import { cabin, cabinCondensed, yellowtail } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "KATO Directory 2027–2028",
  description:
    "The official Kenya Association of Tour Operators Directory — connecting the world to Kenya and Kenya to the world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cabin.variable} ${cabinCondensed.variable} ${yellowtail.variable} h-full antialiased`}
    >
      <body className={`${cabin.className} flex min-h-full flex-col`}>
        {children}
      </body>
    </html>
  );
}
