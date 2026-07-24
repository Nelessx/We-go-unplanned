export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://we-go-unplanned.vercel.app";

export const site = {
  name: "We Go Unplanned",
  shortName: "Unplanned",
  title: "We Go Unplanned | Official Links",
  description:
    "Official links for We Go Unplanned — motorcycle travel, moments, and unplanned adventures. Follow us on YouTube, Instagram, Facebook, and TikTok.",
  url: SITE_URL,
  tagline: "Travel • Moments • Unplanned Adventures",
  subtitle: "Follow our journey across every platform",
  ogImage: "/og-image.png",
  logo: "/wegounplanned.jpg",
} as const;

export type SocialKey = "youtube" | "instagram" | "facebook" | "tiktok";

export interface SocialLink {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
  /** Solid brand colour — used as the icon tint + accent line */
  color: string;
  /** rgba used for the subtle coloured hover glow / wash */
  glow: string;
}

export const socialLinks: SocialLink[] = [
  {
    key: "youtube",
    label: "YouTube",
    handle: "@WeGoUnplanned",
    href: "https://www.youtube.com/@WeGoUnplanned",
    color: "#ff4d4d",
    glow: "rgba(255, 77, 77, 0.32)",
  },
  {
    key: "instagram",
    label: "Instagram",
    handle: "@we.go.unplanned",
    href: "https://www.instagram.com/we.go.unplanned",
    color: "#f062a4",
    glow: "rgba(221, 42, 123, 0.32)",
  },
  {
    key: "facebook",
    label: "Facebook",
    handle: "We Go Unplanned",
    href: "https://www.facebook.com/profile.php?id=61569887511355",
    color: "#4d9bff",
    glow: "rgba(45, 136, 255, 0.32)",
  },
  {
    key: "tiktok",
    label: "TikTok",
    handle: "@unplannedcapture45",
    href: "https://www.tiktok.com/@unplannedcapture45",
    color: "#4de8e0",
    glow: "rgba(77, 232, 224, 0.28)",
  },
];
