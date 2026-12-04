import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://skyreviews.us/student-reviews/submit",
  },
};

export default function SubmitReviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
