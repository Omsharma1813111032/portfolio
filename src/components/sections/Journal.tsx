import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

const posts = [
  { title: "Technology and Product Clarity", image: "/images/blog-1.svg" },
  { title: "Why Motion Matters in UX", image: "/images/blog-2.svg" },
  { title: "AI + Frontend Delivery", image: "/images/blog-3.svg" },
  { title: "Debugging Interface Complexity", image: "/images/blog-2.svg" },
  { title: "Performance in Modern Apps", image: "/images/blog-1.svg" },
  { title: "Building for Recruiter Impact", image: "/images/blog-3.svg" },
];

export function Journal() {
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
              <article className="group overflow-hidden rounded-xl border border-border bg-surface">
                <div className="relative h-40">
                  <Image src={post.image} alt={post.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="p-4 text-sm font-semibold text-text-primary">{post.title}</h3>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
