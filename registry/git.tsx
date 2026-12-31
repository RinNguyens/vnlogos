// Git logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2RlNGMzNiIgZD0iTTI1MS4xNyAxMTYuNiAxMzkuNCA0LjgyYTE2LjUgMTYuNSAwIDAgMC0yMy4zMSAwbC0yMy4yMSAyMy4yIDI5LjQ0IDI5LjQ1YTE5LjU3IDE5LjU3IDAgMCAxIDI0LjggMjQuOTZsMjguMzcgMjguMzhhMTkuNjEgMTkuNjEgMCAxIDEtMTEuNzUgMTEuMDZsLTI2LjQ2LTI2LjQ2djY5LjYzYTIwIDIwIDAgMCAxIDUuMTggMy43MSAxOS42MiAxOS42MiAwIDEgMS0yNy43NCAwIDIwIDIwIDAgMCAxIDYuNDItNC4yOFY5NC4yYTE5IDE5IDAgMCAxLTYuNDItNC4yOSAxOS42IDE5LjYgMCAwIDEtNC4yMy0yMS40NEw4MS40NyAzOS40NCA0LjgzIDExNi4wOGExNi41IDE2LjUgMCAwIDAgMCAyMy4zMkwxMTYuNiAyNTEuMTdhMTYuNSAxNi41IDAgMCAwIDIzLjMyIDBsMTExLjI1LTExMS4yNWExNi41IDE2LjUgMCAwIDAgMC0yMy4zMyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAuMDYgMC4wNiA3Ny44OCA3Ny44OCI+PHBhdGggZD0iTTQyLjUzNiA3Ni40NzdhNSA1IDAgMCAxLTcuMDcyIDBMMS41MjQgNDIuNTM2YTUgNSAwIDAgMSAwLTcuMDcyTDI0Ljg1NyAxMi4xM2w4Ljg3IDguODdhNiA2IDAgMCAwIDMuMTI2IDcuNTQ2djIxLjYxNWE2IDYgMCAxIDAgNSAwVjI5LjEyNmw4LjEzNyA4LjEzN2E2LjAwMSA2LjAwMSAwIDEgMCAzLjUzNi0zLjUzNWwtOC41NDgtOC41NDhhNi4wMDEgNi4wMDEgMCAwIDAtNy43MTYtNy43MTZsLTguODctOC44NyA3LjA3MS03LjA3YTUgNSAwIDAgMSA3LjA3MiAwbDMzLjk0IDMzLjk0YTUgNSAwIDAgMSAwIDcuMDcyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjUxLjIgMTE2LjYgMTM5LjQgNC44YTE2LjUgMTYuNSAwIDAgMC0yMy4zIDBMOTIuOSAyOGwyOS40IDI5LjVhMTkuNiAxOS42IDAgMCAxIDI0LjggMjVsMjguNCAyOC4zYTE5LjYgMTkuNiAwIDEgMS0xMS44IDExbC0yNi40LTI2LjR2NjkuN2EyMCAyMCAwIDAgMSA1LjIgMy43IDE5LjYgMTkuNiAwIDEgMS0yNy44IDAgMjAgMjAgMCAwIDEgNi40LTQuM1Y5NC4yYTE5IDE5IDAgMCAxLTYuNC00LjMgMjAgMjAgMCAwIDEtNC4yLTIxLjRsLTI5LTI5TDQuOCAxMTZhMTYuNSAxNi41IDAgMCAwIDAgMjMuM2wxMTEuOCAxMTEuOGExNi41IDE2LjUgMCAwIDAgMjMuMyAwbDExMS4zLTExMS4zYTE2LjUgMTYuNSAwIDAgMCAwLTIzLjMiLz48L3N2Zz4K\") center / contain no-repeat";

export type GitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Git, brand colour #DE4C36. */
export function GitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Git", style, ...props }: GitLogoProps) {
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

export default GitLogo;
