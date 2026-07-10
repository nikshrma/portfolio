import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type EditorialHeadingProps<T extends ElementType = "h2"> = {
  as?: T;
  align?: "left" | "right";
  className?: string;
  contentClassName?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export default function EditorialHeading<T extends ElementType = "h2">({
  as,
  align = "left",
  className,
  contentClassName,
  style,
  children,
}: EditorialHeadingProps<T>) {
  const Component = (as ?? "h2") as ElementType;

  return (
    <Component className={cn("inline-block", className)} style={style}>
      <span
        className={cn(
          "relative inline-block pb-[0.24em] after:content-[''] after:absolute after:bottom-0 after:h-[2px] after:w-[88%] after:bg-primary after:scale-x-0 after:transition-transform after:duration-[300ms] after:ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:after:transition-none",
          align === "right"
            ? "after:right-0 after:origin-right hover:after:scale-x-100"
            : "after:left-0 after:origin-left hover:after:scale-x-100",
          contentClassName
        )}
      >
        {children}
      </span>
    </Component>
  );
}
