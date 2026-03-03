import type { Metadata } from "next";
import { SITE_NAME, SITE_DESC } from "./constants";

export const baseMetadata: Metadata = {
  metadataBase: new URL("https://pbfindia.org"),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESC,
  keywords: [
    "Paul Brunton",
    "Overself",
    "Meditation India",
    "Philosophic Inquiry",
    "Paul Brunton Foundation",
    "Indian Philosophy",
    "Ramana Maharshi",
    "Non-Sectarian Meditation",
    "Contemplative Education",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://pbfindia.org",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESC,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function pageMetadata(title: string, description?: string): Metadata {
  return {
    title,
    description: description ?? SITE_DESC,
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: description ?? SITE_DESC,
    },
  };
}
