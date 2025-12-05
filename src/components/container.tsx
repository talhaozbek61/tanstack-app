import { cn } from "@/lib/utils";

export default function Container({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <section className="px-4 lg:px-6">
      <div
        className={cn("mx-auto max-w-2xl lg:max-w-7xl", className)}
        {...props}
      >
        {children}
      </div>
    </section>
  );
}
