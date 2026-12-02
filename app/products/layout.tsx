import type { Metadata } from "next";

const title = "Cabro Paving Blocks, Kerbs & Culverts in Kenya";
const description =
  "60mm and 80mm cabro paving blocks, kerbs, grass pavers, culverts and fencing posts made in our own factory. Delivered and installed across Kenya. Ask for a free quote on WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Premium Cabro` },
  description,
  alternates: { canonical: "/products" },
  openGraph: { title, description, url: "/products" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
