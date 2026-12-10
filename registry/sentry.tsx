// Sentry logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNyI+PHBhdGggZmlsbD0iIzM2MmQ1OSIgZD0iTTE0OC4zNjggMTIuNDAzYTIzLjkzNSAyMy45MzUgMCAwIDAtNDEuMDAzIDBMNzMuNjQgNzAuMTY1YzUyLjQyNiAyNi4xNzQgODcuMDUgNzguMTc3IDkwLjk3NSAxMzYuNjQyaC0yMy42NzljLTMuOTE4LTUwLjExMy0zNC4wNjEtOTQuNDEtNzkuMjM4LTExNi40NDhsLTMxLjIxMyA1My45N2E4MS42IDgxLjYgMCAwIDEgNDcuMzA3IDYyLjM3NWgtNTQuMzhhMy44OTUgMy44OTUgMCAwIDEtMy4xNzgtNS42OWwxNS4wNjktMjUuNjI2YTU1IDU1IDAgMCAwLTE3LjIyMS05LjczOEwzLjE2NyAxOTEuMjc3YTIzLjI3IDIzLjI3IDAgMCAwIDguNjYyIDMxLjk4MiAyMy45IDIzLjkgMCAwIDAgMTEuNTgzIDMuMDc1aDc0LjQ3MWE5OS40MyA5OS40MyAwIDAgMC00MS4wMDMtODguNzJsMTEuODQtMjAuNWMzNS42NzkgMjQuNTA0IDU1Ljc1NCA2Ni4wMzggNTIuNzkgMTA5LjIyaDYzLjA5NGMyLjk5LTY1LjQzLTI5LjA0Ny0xMjcuNTEyLTg0LjEwNy0xNjIuOTg2bDIzLjkzNS00MS4wMDJhMy45NDcgMy45NDcgMCAwIDEgNS4zODItMS4zODRjMi43MTYgMS40ODYgMTAzLjk5MyAxNzguMjA4IDEwNS44OSAxODAuMjU4YTMuODk1IDMuODk1IDAgMCAxLTMuNDg2IDUuNzkyaC0yNC4zOTZxLjQ2IDkuNzg5IDAgMTkuNTI4aDI0LjQ5OUEyMy41MyAyMy41MyAwIDAgMCAyNTYgMjAyLjkxYTIzIDIzIDAgMCAwLTMuMTc4LTExLjY4NXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNyI+PHBhdGggZmlsbD0iIzYxNTFhMCIgZD0iTTE0OC4zNjggMTIuNDAzYTIzLjkzNSAyMy45MzUgMCAwIDAtNDEuMDAzIDBMNzMuNjQgNzAuMTY1YzUyLjQyNiAyNi4xNzQgODcuMDUgNzguMTc3IDkwLjk3NSAxMzYuNjQyaC0yMy42NzljLTMuOTE4LTUwLjExMy0zNC4wNjEtOTQuNDEtNzkuMjM4LTExNi40NDhsLTMxLjIxMyA1My45N2E4MS42IDgxLjYgMCAwIDEgNDcuMzA3IDYyLjM3NWgtNTQuMzhhMy44OTUgMy44OTUgMCAwIDEtMy4xNzgtNS42OWwxNS4wNjktMjUuNjI2YTU1IDU1IDAgMCAwLTE3LjIyMS05LjczOEwzLjE2NyAxOTEuMjc3YTIzLjI3IDIzLjI3IDAgMCAwIDguNjYyIDMxLjk4MiAyMy45IDIzLjkgMCAwIDAgMTEuNTgzIDMuMDc1aDc0LjQ3MWE5OS40MyA5OS40MyAwIDAgMC00MS4wMDMtODguNzJsMTEuODQtMjAuNWMzNS42NzkgMjQuNTA0IDU1Ljc1NCA2Ni4wMzggNTIuNzkgMTA5LjIyaDYzLjA5NGMyLjk5LTY1LjQzLTI5LjA0Ny0xMjcuNTEyLTg0LjEwNy0xNjIuOTg2bDIzLjkzNS00MS4wMDJhMy45NDcgMy45NDcgMCAwIDEgNS4zODItMS4zODRjMi43MTYgMS40ODYgMTAzLjk5MyAxNzguMjA4IDEwNS44OSAxODAuMjU4YTMuODk1IDMuODk1IDAgMCAxLTMuNDg2IDUuNzkyaC0yNC4zOTZxLjQ2IDkuNzg5IDAgMTkuNTI4aDI0LjQ5OUEyMy41MyAyMy41MyAwIDAgMCAyNTYgMjAyLjkxYTIzIDIzIDAgMCAwLTMuMTc4LTExLjY4NXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTEgMi41MDVjLS44NzMtMS40NDgtMi45NzItMS40NDgtMy44NDQgMEw2LjkwNCA3LjkyYTE1LjQ4IDE1LjQ4IDAgMCAxIDguNTMgMTIuODExaC0yLjIyMUExMy4zIDEzLjMgMCAwIDAgNS43ODQgOS44MTRsLTIuOTI2IDUuMDZhNy42NSA3LjY1IDAgMCAxIDQuNDM1IDUuODQ4SDIuMTk0YS4zNjUuMzY1IDAgMCAxLS4yOTgtLjUzNGwxLjQxMy0yLjQwMmE1LjIgNS4yIDAgMCAwLTEuNjE0LS45MTNMLjI5NiAxOS4yNzVhMi4xOCAyLjE4IDAgMCAwIC44MTIgMi45OTkgMi4yNCAyLjI0IDAgMCAwIDEuMDg2LjI4OGg2Ljk4M2E5LjMyIDkuMzIgMCAwIDAtMy44NDUtOC4zMThsMS4xMS0xLjkyMmExMS40NyAxMS40NyAwIDAgMSA0Ljk1IDEwLjI0aDUuOTE1YTE3LjI0IDE3LjI0IDAgMCAwLTcuODg1LTE1LjI4bDIuMjQ0LTMuODQ1YS4zNy4zNyAwIDAgMSAuNTA0LS4xM2MuMjU1LjE0IDkuNzUgMTYuNzA4IDkuOTI4IDE2LjlhLjM2NS4zNjUgMCAwIDEtLjMyNy41NDNoLTIuMjg3cS4wNDMuOTE4IDAgMS44MzFoMi4yOTdhMi4yMDYgMi4yMDYgMCAwIDAgMS45MjItMy4zMXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SentryLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sentry, brand colour #362D59. */
export function SentryLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sentry", style, ...props }: SentryLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default SentryLogo;
