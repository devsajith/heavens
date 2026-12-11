import type { Metadata } from "next";
import NotFoundContent from "./components/NotFoundContent";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Heavens Munnar Holiday Resort",
  description: "The page or trail you are looking for cannot be found. Return to Heavens Munnar Holiday Resort to explore room stays and sightseeing packages.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return <NotFoundContent />;
}
