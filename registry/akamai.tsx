// Akamai logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDk2ZDYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjA1NSAwQzYuMzg0IDAgLjk2IDUuMzguOTYgMTIuMDA4UzYuMzcgMjQgMTMuMDU1IDI0Yy42MTcgMCAuNjQ1LS4zNTcuMDg2LS41My00LjkzNS0xLjUwNi04LjUzNS02LjA2OC04LjUzNS0xMS40NjIgMC01LjQ2NiAzLjY3Mi0xMC4wNyA4LjY5My0xMS41Mi41MTYtLjE0My4zNzMtLjQ4OC0uMjQ0LS40ODhtMi4zMjQgMS44MjJhOS41MiA5LjUyIDAgMCAwLTkuNTI1IDkuNTI2YzAgMS4yMTkuMjI4IDIuMzgxLjY0NCAzLjQ0My4xNzIuNDU5LjQ0NS40NTguNDAyLjAxNGExMSAxMSAwIDAgMS0uMDU2LS45NzUgOS41MiA5LjUyIDAgMCAxIDkuNTI1LTkuNTI1YzQuOTc4IDAgNi40NyAyLjIyMyA2LjY1NiAyLjA4LjIwMS0uMTU4LTEuODA3LTQuNTYzLTcuNjQ2LTQuNTYzbS40NjkgNC4wN2E4LjczIDguNzMgMCAwIDAtNS4xMDQgMS44NTZjLS4yNTguMi0uMTU3LjMyOC4xNDUuMiAyLjQ2Ny0xLjA3NyA1LjU4LTEuMTA1IDguNjM3LS4wNDQgMi4wNS43MTggMy4yNCAxLjczNyAzLjM0MSAxLjY5NC4xNTgtLjA3Mi0xLjE5MS0yLjIyMy0zLjY0NC0zLjE0MWE4LjggOC44IDAgMCAwLTMuMzc1LS41NjQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuMDU1IDBDNi4zODQgMCAuOTYgNS4zOC45NiAxMi4wMDhTNi4zNyAyNCAxMy4wNTUgMjRjLjYxNyAwIC42NDUtLjM1Ny4wODYtLjUzLTQuOTM1LTEuNTA2LTguNTM1LTYuMDY4LTguNTM1LTExLjQ2MiAwLTUuNDY2IDMuNjcyLTEwLjA3IDguNjkzLTExLjUyLjUxNi0uMTQzLjM3My0uNDg4LS4yNDQtLjQ4OG0yLjMyNCAxLjgyMmE5LjUyIDkuNTIgMCAwIDAtOS41MjUgOS41MjZjMCAxLjIxOS4yMjggMi4zODEuNjQ0IDMuNDQzLjE3Mi40NTkuNDQ1LjQ1OC40MDIuMDE0YTExIDExIDAgMCAxLS4wNTYtLjk3NSA5LjUyIDkuNTIgMCAwIDEgOS41MjUtOS41MjVjNC45NzggMCA2LjQ3IDIuMjIzIDYuNjU2IDIuMDguMjAxLS4xNTgtMS44MDctNC41NjMtNy42NDYtNC41NjNtLjQ2OSA0LjA3YTguNzMgOC43MyAwIDAgMC01LjEwNCAxLjg1NmMtLjI1OC4yLS4xNTcuMzI4LjE0NS4yIDIuNDY3LTEuMDc3IDUuNTgtMS4xMDUgOC42MzctLjA0NCAyLjA1LjcxOCAzLjI0IDEuNzM3IDMuMzQxIDEuNjk0LjE1OC0uMDcyLTEuMTkxLTIuMjIzLTMuNjQ0LTMuMTQxYTguOCA4LjggMCAwIDAtMy4zNzUtLjU2NCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AkamaiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Akamai, brand colour #0096D6. */
export function AkamaiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Akamai", style, ...props }: AkamaiLogoProps) {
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

export default AkamaiLogo;
