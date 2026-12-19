// src/app/page.jsx
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export const metadata = {
  title: "Salman Farsi | Developer · Engineer · Content Creator",
  description:
    "Frontend Developer (React & Next.js), Diploma CST student at Government Graphic Arts Institute, Dhaka.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Header />
      <Hero />
      <AboutSection />
      <Projects />
      <Contact />
    </main>
  );
}