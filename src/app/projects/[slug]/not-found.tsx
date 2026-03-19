import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ProjectNotFound() {
  return (
    <main className="section-space">
      <Container className="text-center">
        <h1 className="font-heading text-4xl text-text-primary">Project not found</h1>
        <p className="mx-auto mt-3 max-w-md text-text-secondary">
          The project URL is invalid or the case study is unavailable right now.
        </p>
        <Link href="/" className="mt-7 inline-block">
          <Button>Back to Home</Button>
        </Link>
      </Container>
    </main>
  );
}
