import localFont from "next/font/local";
import { Yellowtail } from "next/font/google";

export const cabin = localFont({
  src: [
    {
      path: "../../public/fonts/Cabin-VariableFont_wdth,wght.ttf",
      style: "normal",
    },
    {
      path: "../../public/fonts/Cabin-Italic-VariableFont_wdth,wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-cabin",
  display: "swap",
});

export const cabinCondensed = localFont({
  src: [
    {
      path: "../../public/fonts/static/Cabin_Condensed-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/static/Cabin_Condensed-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/static/Cabin_Condensed-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/static/Cabin_Condensed-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-cabin-condensed",
  display: "swap",
});

export const yellowtail = Yellowtail({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yellowtail",
  display: "swap",
});
