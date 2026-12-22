import type { Metadata } from "next";
import { PortfolioPage } from "./components/PortfolioPage";

export const metadata: Metadata = {
  title: "Vachiravit Tuntipoonpon — Business Analyst Portfolio",
  description: "Business Analyst portfolio featuring product workflows, data insights, documentation, and team projects.",
};

export default function Home() {
  return <PortfolioPage />;
}

