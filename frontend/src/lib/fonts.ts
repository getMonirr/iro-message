import {
  Cinzel_Decorative,
  Epilogue,
  Hind_Siliguri,
  Noto_Serif_Bengali,
} from "next/font/google";

// English display + body. Bangla display + body. Switched per locale in globals.css (:lang(bn)).
const display = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});
const body = Epilogue({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-epilogue",
  display: "swap",
});
const bnBody = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});
const bnDisplay = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-noto-serif-bengali",
  display: "swap",
});

export const fontVariables = [display, body, bnBody, bnDisplay]
  .map((f) => f.variable)
  .join(" ");
