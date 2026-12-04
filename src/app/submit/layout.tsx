import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Share Your Sky States Story | SkyReviews",
  description:
    "Submit your Sky States LLC student review, alumni story, or podcast experience to share with prospective learners.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://skyreviews.us/submit",
  },
};

export default function SubmitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
