import { Container } from "@/components/ui/Container";
import { getSiteContent } from "@/lib/data";

export function Footer() {
  const { hero } = getSiteContent();

  return (
    <footer className="relative overflow-hidden pb-14 pt-20">
      <div className="pointer-events-none absolute inset-x-[-10%] bottom-[-250px] h-[540px] rounded-[50%] border border-lime-300/80" />
      <div className="pointer-events-none absolute inset-x-[-7%] bottom-[-290px] h-[540px] rounded-[50%] border border-[#ff8a63]/70" />

      <Container className="relative text-center">
        <p className="font-heading text-xl text-text-primary">{hero.name}</p>
        <p className="mt-2 text-sm text-text-secondary">Frontend Engineer • Product-minded Developer</p>
        <div className="mt-4 flex items-center justify-center gap-3 text-xs text-text-secondary">
          <a href="#" className="hover:text-accent">LinkedIn</a>
          <a href="#" className="hover:text-accent">GitHub</a>
          <a href="#" className="hover:text-accent">Twitter</a>
        </div>
      </Container>
    </footer>
  );
}
