import { Awards } from "@/components/sections/Awards";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import { FloatingChatbot } from "@/components/sections/FloatingChatbot";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Journal } from "@/components/sections/Journal";
import { Photography } from "@/components/sections/Photography";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Awards />
        <Photography />
        <Testimonials />
        <Journal />
        <Contact />
        <FAQ />
      </main>
      <Footer />
      <FloatingChatbot />
    </>
  );
}
