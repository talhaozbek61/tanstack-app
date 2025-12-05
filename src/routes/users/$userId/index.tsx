import { createFileRoute, Link } from "@tanstack/react-router";

import { ArrowLeft } from "lucide-react";

import Container from "@/components/container";
import { TypographyMuted } from "@/components/ui/typography";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/users/$userId/")({
  loader: async ({ params }) => {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/users/${params.userId}`
    );
    const user = await res.json();

    return { user };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { user } = Route.useLoaderData();
  // console.log(user);

  const { name, email, phone, website } = user;

  return (
    <Container className="py-24 lg:py-32 relative">
      <Card className="w-full gap-2">
        <CardHeader>
          <CardTitle className="uppercase">{name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-0.5">
          <TypographyMuted>{website}</TypographyMuted>
          <TypographyMuted>{phone}</TypographyMuted>
          <TypographyMuted>{email}</TypographyMuted>
        </CardContent>
      </Card>

      <Button
        size="icon-lg"
        className="absolute -left-3 top-20 lg:top-28 rounded-full bg-cyan-950 hover:scale-95 duration-500 font-semibold"
      >
        <Link to="/users">
          <ArrowLeft className="size-5" />
        </Link>
      </Button>
    </Container>
  );
}
