import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { SmoothScroll } from "../components/smooth-scroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
});

/**
 * Root Layout SEO & Open Graph (OG) Metadata
 */
export const metadata = {
  metadataBase: new URL("https://blackgoldfarmhouse.com"),
  title: {
    default: "Black Gold Farmhouse - Karachi's Premier Luxury Retreat",
    template: "%s | Black Gold Farmhouse",
  },
  description:
    "Experience Karachi's most exclusive 100% private family farmhouse retreat. Featuring pristine adult & kids waterpark pools, 24/7 heavy generator backup, indoor AC snooker lounge, and sprawling lawns.",
  keywords: [
    "Black Gold Farmhouse",
    "Luxury Farmhouse Karachi",
    "Farmhouse in Gadap Town",
    "Private Swimming Pool Farmhouse",
    "Family Picnic Farmhouse Karachi",
    "Overnight Stay Farmhouse Karachi",
    "Wedding & Event Farmhouse Karachi",
  ],
  authors: [{ name: "Black Gold Farmhouse Concierge Desk" }],
  creator: "Black Gold Farmhouse",
  publisher: "Black Gold Farmhouse",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.ico",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://blackgoldfarmhouse.com",
    siteName: "Black Gold Farmhouse",
    title: "Black Gold Farmhouse - Karachi's Premier Luxury Family Retreat",
    description:
      "Karachi's most exclusive 100% private luxury farmhouse. Pristine swimming pools, 24/7 heavy generator backup, indoor AC games lounge, and luxury suites.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Black Gold Farmhouse Official Crest Logo",
      },
      {
        url: "/images/10.jpeg",
        width: 1200,
        height: 630,
        alt: "Black Gold Farmhouse Illuminated Night Arches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Black Gold Farmhouse - Karachi's Premier Luxury Family Retreat",
    description:
      "Karachi's most exclusive 100% private luxury farmhouse. Pristine swimming pools, 24/7 heavy generator backup, indoor AC games lounge, and luxury suites.",
    images: ["/logo.png"],
    creator: "@blackgoldfarmofficial",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
          let theme = localStorage.getItem("bgf-theme") || "dark";
          if (theme === "light") {
            document.documentElement.classList.add("light");
          } else {
            document.documentElement.classList.add("dark");
          }
        `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${cormorant.variable} font-body min-h-screen flex flex-col antialiased`}
      >
        <ThemeProvider>
          <SmoothScroll />
          <SiteHeader />
          <main className="flex-grow flex flex-col">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
