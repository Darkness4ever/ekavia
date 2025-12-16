import { cn } from "../../utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: keyof HTMLElementTagNameMap;
}

export function Card({
  className,
  children,
  as: Comp = "div",
  ...props
}: CardProps) {
  return (
    <Comp
      className={cn(
        "rounded-2xl bg-surface shadow-card border border-white/60 backdrop-blur-sm",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}
