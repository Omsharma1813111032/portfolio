import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { getJournalPosts } from "@/lib/data";

export function Journal() {
  const posts = getJournalPosts();

  return (
    <section id="journal" className="section-space">
      <Container>
        <h2 className="mb-8 font-heading text-4xl text-text-primary">
          Take A Look
          <br />
          At My <span className="text-lime-300">Journal</span>
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <MotionReveal key={`${post.title}-${index.toString()}`} delay={index * 0.04}>
              <a
                href={post.link}
                target={post.link === "#" ? undefined : "_blank"}
                rel={post.link === "#" ? undefined : "noreferrer"}
                className="group block overflow-hidden rounded-xl border border-border bg-surface"
              >
                <div className="relative h-48 bg-[#0d1628]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <p className="mb-2 text-xs uppercase tracking-[0.15em] text-accent">{post.source}</p>
                  <h3 className="text-sm font-semibold text-text-primary">{post.title}</h3>
                </div>
              </a>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
