// LoopBack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHBhdGggZmlsbD0iIzNmNWRmZiIgZD0iTTI1NS4yNjggNzUuNTQzYTUuODUgNS44NSAwIDAgMC0yLjkyNS01LjA0N0wxMzAuMTk0Ljc4NGE1Ljg1IDUuODUgMCAwIDAtNS44NTEgMEwyLjkyNiA3MS43MzJBNS44NSA1Ljg1IDAgMCAwIDAgNzYuODE2TC43MzEgMjE3LjQ0YTUuODUgNS44NSAwIDAgMCAyLjkyNiA1LjA0N2wxMjIuMTQ5IDY5LjY4M2E1Ljg1IDUuODUgMCAwIDAgNS44NTEgMGwxMjEuNDE3LTcwLjk0OGE1Ljg1IDUuODUgMCAwIDAgMi45MjYtNS4wODR6bS0xMjcuNTc1LTIuNjkxIDUxLjI4IDI5LjI1Ny4xNjEgNTEuNDYzLTIwLjIxLTExLjUyNy0uMDk0LTI4LjE5Ny0zMS4wMTMtMTcuNjkzLTMwLjg1OSAxOC4wMy4wODggMjguMTgyLTYuODgzIDQuMDA4LTEzLjI0NiA4LjUwNi0uMTY4LTUyLjI3NXptLTguODggNTYuODE3LTE0LjUxOSA4LjQ2My0uMDUtMTYuNzU3ek0zNi41NzEgMTY4LjI4di00Mi43NTJsMzIuOTE1LTE5LjI2Ni4wNzMgMjMuMzE4LTEyLjc2NCA3LjQ2LjEwMyAxOS41ODggMTcuMDEzIDkuNyA3Ny42NzgtNDUuMzUuMDY1IDIzLjMxOC03Ny42MTIgNDUuMzV6bTkxLjczNiA1MS44OC00My40NjEtMjQuODEgMTkuMTItMTIuMjg4IDI0LjIxNyAxMy44MSAyNC40NDQtMTQuMjg1IDIwLjIzOSAxMS41NDJ6bTU0LjEyNi0zMS4wNjQtNDUuMTIyLTI1LjcyNCAyMC4wNDEtMTEuNzYxIDI0LjkyNyAxNC4xOSAxNi45MS05Ljg4Mi0uMTAyLTE5LjU4OC0xMi43Ny03LjMxNC0uMDczLTIzLjI2NyAzMy4xODQgMTguOTUydjQyLjc1MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtNi4zMzMgMTguNDEzIDIuNTEyLTEuNjE1IDMuMTc5IDEuODE0IDMuMjA5LTEuODc2IDIuNjU2IDEuNTE1LTUuODQ5IDMuNDE4ek01LjI3MyA2LjIzOWw2LjY4Ny0zLjkwNyA2LjczIDMuODM5LjAyMiA2Ljc1NS0yLjY1NC0xLjUxMy0uMDExLTMuNzAxLTQuMDcxLTIuMzIyLTQuMDUgMi4zNjcuMDExIDMuNjk4LS45MDMuNTI2LTEuNzM5IDEuMTE4em0zLjYwOCAyLjQ2MyAxLjkxMyAxLjA4OS0xLjkwNiAxLjExem00LjMzNyA1LjUxNCAyLjYzNC0xLjU0NCAzLjI3MSAxLjg2MiAyLjIyMS0xLjI5Ni0uMDEzLTIuNTcxLTEuNjc3LS45NTctLjAxLTMuMDU0IDQuMzU1IDIuNDg1LjAwMSA1LjYxMS00Ljg1OSAyLjg0MXptLTEzLjE4OS42NjFMMCA5LjI0OWw0LjMyMi0yLjUyNS4wMDkgMy4wNjEtMS42NzUuOTc5LjAxMyAyLjU3IDIuMjM0IDEuMjc0TDE1LjA5OCA4LjY2bC4wMDkgMy4wNjItMTAuMTg5IDUuOTQ0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LoopbackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LoopBack, brand colour #3F5DFF. */
export function LoopbackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LoopBack", style, ...props }: LoopbackLogoProps) {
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

export default LoopbackLogo;
