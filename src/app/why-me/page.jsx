// src/app/why-me/page.jsx
import Header from "@/components/Header";
import WhyMe from "@/components/WhyMe";
import Contact from "@/components/Contact";

export const metadata = {
  title: "Why Me · Md. Salman Farsi",
  description:
    "Academic honors, NSDA Level-3 certifications, pending bootcamp/industrial attachment certificates, and life moments.",
};

export default function WhyMePage() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Header />
      <WhyMe />
      <Contact />
    </main>
  );
}