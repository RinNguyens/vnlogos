// MongoDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDU0OSI+PHRpdGxlPk1vbmdvREI8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMWVjNjQiIGQ9Ik0xNzUuNjIyIDYxLjEwOEMxNTIuNjEyIDMzLjgwNyAxMzIuNzk3IDYuMDc4IDEyOC43NDkuMzJhMS4wMyAxLjAzIDAgMCAwLTEuNDkyIDBjLTQuMDQ4IDUuNzU5LTIzLjg2MyAzMy40ODctNDYuODc0IDYwLjc4OC0xOTcuNTA3IDI1MS44OTYgMzEuMTA4IDQyMS44OSAzMS4xMDggNDIxLjg5bDEuOTE3IDEuMjhjMS43MDQgMjYuMjM0IDUuOTY2IDYzLjk4OCA1Ljk2NiA2My45ODhoMTcuMDQ1czQuMjYtMzcuNTQgNS45NjUtNjMuOTg3bDEuOTE4LTEuNDk0Yy4yMTMuMjE0IDIyOC44MjgtMTY5Ljc4IDMxLjMyLTQyMS42NzdtLTQ3LjcyNiA0MTguMDVzLTEwLjIyNy04Ljc0NC0xMi45OTctMTMuMjIydi0uNDI4bDEyLjM1OC0yNzQuMjkyYzAtLjg1MyAxLjI3OS0uODUzIDEuMjc5IDBsMTIuMzU3IDI3NC4yOTJ2LjQyOGMtMi43NyA0LjQ3OC0xMi45OTcgMTMuMjIzLTEyLjk5NyAxMy4yMjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMTkzIDkuNTU1Yy0xLjI2NC01LjU4LTQuMjUyLTcuNDE0LTQuNTczLTguMTE1LS4yOC0uMzk0LS41My0uOTU0LS43MzUtMS40NC0uMDM2LjQ5NS0uMDU1LjY4NS0uNTIzIDEuMTg0LS43MjMuNTY2LTQuNDM4IDMuNjgyLTQuNzQgMTAuMDItLjI4MiA1LjkxMiA0LjI3IDkuNDM1IDQuODg4IDkuODg0bC4wNy4wNUE3NCA3NCAwIDAgMSAxMS45MSAyNGguNDgxYTI5IDI5IDAgMCAxIC41MS0zLjA3Yy40MTctLjI5Ni42MDQtLjQ2My44NS0uNjkzYTExLjM0IDExLjM0IDAgMCAwIDMuNjM5LTguNDY0Yy4wMS0uODE0LS4xMDMtMS42NjItLjE5Ny0yLjIxOG0tNS4zMzYgOC4xOTVzMC04LjI5MS4yNzUtOC4yOWMuMjEzIDAgLjQ5IDEwLjY5NS40OSAxMC42OTUtLjM4MS0uMDQ1LS43NjUtMS43Ni0uNzY1LTIuNDA1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MongodbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MongoDB, brand colour #47A248. */
export function MongodbLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MongoDB", style, ...props }: MongodbLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default MongodbLogo;
