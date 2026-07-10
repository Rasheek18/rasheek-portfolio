import { cn } from "@/lib/utils";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export function Container({ children, className, id }: ContainerProps) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-6xl px-6 md:px-10", className)}>
      {children}
    </section>
  );
}
