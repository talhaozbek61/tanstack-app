import Container from "@/components/container";

import { Button } from "@/components/ui/button";

import { TypographyH1, TypographyLarge } from "@/components/ui/typography";

import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <Container className="min-h-screen flex flex-col items-center justify-center gap-4">
      <TypographyH1>Hello TanStack!</TypographyH1>
      <TypographyLarge className="mx-auto max-w-2xl">
        Hello visitors! I'm trying to learn the TanStack here.
      </TypographyLarge>

      {/* Links */}
      <Button
        className="bg-cyan-950 hover:scale-95 duration-500 font-semibold rounded-full"
        asChild
      >
        <Link to="/users">Let's get started!</Link>
      </Button>
    </Container>
  );
}
