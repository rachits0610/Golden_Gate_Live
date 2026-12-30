import type { Metadata } from "next";
import { About } from "@/components/about/About";
//this is about

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <main>
      <About />
    </main>
  );
}
