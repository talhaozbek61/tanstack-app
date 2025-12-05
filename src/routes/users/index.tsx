import { createFileRoute, Link } from "@tanstack/react-router";

import Container from "@/components/container";
import { TypographyList } from "@/components/ui/typography";

export const Route = createFileRoute("/users/")({
  loader: async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();

    return { users };
  },

  component: RouteComponent,
});

function RouteComponent() {
  const { users } = Route.useLoaderData();

  return (
    <Container className="py-24 lg:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users.map((user: User) => (
          <Link
            key={user.id.toString()}
            className="font-semibold uppercase p-4 bg-gray-900 rounded-md hover:scale-[98%] duration-500"
            to="/users/$userId"
            params={{ userId: user.id.toString() }}
          >
            {user.name}
          </Link>
        ))}
      </div>
    </Container>
  );
}

type User = {
  id: Number;
  name: String;
};
