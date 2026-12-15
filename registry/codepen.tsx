// Codepen logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkNvZGVQZW48L3RpdGxlPjxwYXRoIGQ9Ik0xMjcuNiAwaDEuMnEzLjMuMyA1LjkgMmwxMTUuNyA3Ni44YTEyIDEyIDAgMCAxIDMuMiAzbC4yLjIuMS4zYTEyIDEyIDAgMCAxIDIuMSA2LjZ2NzhhMTIgMTIgMCAwIDEtMS44IDYuNGwtLjEuMi0uMi4yYTEyIDEyIDAgMCAxLTMuMiAzLjNsLTExNS45IDc2LjlhMTIgMTIgMCAwIDEtNiAyaC0uNWwtLjMuMWgtLjlhMTIgMTIgMCAwIDEtNi0yLjFMNS43IDE3Ny4yYTEyIDEyIDAgMCAxLTIuNy0yLjRsLS44LTFhMTIgMTIgMCAwIDEtMi4xLTdWODkuM2ExMiAxMiAwIDAgMSAxLjUtNmwuMi0uNC4xLS4xYTEyIDEyIDAgMCAxIDMuOC00TDEyMS4yIDIuMmExMiAxMiAwIDAgMSA1LjYtMmguNHpNNzAgMTQyLjZsLTM2LjIgMjQuMyA4MiA1NC40di00Ny45em0xMTUuOCAwTDE0MCAxNzMuNHY0Ny45bDgyLTU0LjR6bS01Ny45LTM5TDkxLjggMTI4bDM2LjIgMjQuNCAzNi4yLTI0LjR6bS0xMDMuOCA4LjJ2MzIuNEw0OC40IDEyOHptMjA3LjYgMEwyMDcuNiAxMjhsMjQuMiAxNi4yem0tMTE2LTc3LjFMMzQgODlsMzYuMiAyNC4zTDExNiA4Mi41em0yNC4zIDB2NDcuOWw0NS44IDMwLjhMMjIyLjEgODl6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkNvZGVQZW48L3RpdGxlPjxwYXRoIGQ9Ik0xMjcuNTcgMGguNjNsLjI5LjAxLjMzLjAyYzIuMTQuMTQgNC4xNC44NCA1LjgzIDEuOTZsMTE1LjczIDc2LjhhMTIgMTIgMCAwIDEgMy4xOCAyLjk0bC4yMi4zLjE2LjIzYTEyIDEyIDAgMCAxIDIuMDYgNi42OHY3Ny44N2ExMiAxMiAwIDAgMS0xLjggNi41MWwtLjEzLjIxLS4xMy4yMWExMiAxMiAwIDAgMS0zLjIyIDMuMjRsLTExNS44OCA3Ni45YTEyIDEyIDAgMCAxLTYgMi4wOWwtLjUyLjAyaC0uODVsLS4zMi0uMDJhMTIgMTIgMCAwIDEtNS45Ni0yLjA3TDUuNjUgMTc3LjIzYTEyIDEyIDAgMCAxLTIuNzktMi40M2wtLjAzLS4wNGExMiAxMiAwIDAgMS0uNzItLjk1bC0uMDUtLjA3QTEyIDEyIDAgMCAxIDAgMTY2Ljg1Vjg5LjJhMTIgMTIgMCAwIDEgMS40NS01LjkybC4yNS0uNDQuMS0uMTdhMTIgMTIgMCAwIDEgMy44NS0zLjg5TDEyMS4xNyAyLjExYTEyIDEyIDAgMCAxIDUuNTktMi4wNWwuNDYtLjA0ek03MC4wNiAxNDIuNmwtMzYuMTMgMjQuMyA4MS45NSA1NC40di00Ny44N3ptMTE1Ljg4IDAtNDUuODIgMzAuODN2NDcuODZsODEuOTUtNTQuMzh6TTEyOCAxMDMuNjIgOTEuNzcgMTI4IDEyOCAxNTIuMzcgMTY0LjIzIDEyOHptLTEwMy43OCA4LjE0djMyLjQ3TDQ4LjM1IDEyOHptMjA3LjU0LjAyTDIwNy42NSAxMjhsMjQuMSAxNi4yMnptLTExNS44OC03Ny4xLTgxLjk2IDU0LjQgMzYuMTQgMjQuMzEgNDUuODItMzAuODJ6bTI0LjI0LjAydjQ3Ljg3bDQ1LjgyIDMwLjgyIDM2LjE0LTI0LjN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48dGl0bGU+Q29kZVBlbjwvdGl0bGU+PHBhdGggZD0iTTEyNy42IDBoMS4ycTMuMy4zIDUuOSAybDExNS43IDc2LjhhMTIgMTIgMCAwIDEgMy4yIDNsLjIuMi4xLjNhMTIgMTIgMCAwIDEgMi4xIDYuNnY3OGExMiAxMiAwIDAgMS0xLjggNi40bC0uMS4yLS4yLjJhMTIgMTIgMCAwIDEtMy4yIDMuM2wtMTE1LjkgNzYuOWExMiAxMiAwIDAgMS02IDJoLS41bC0uMy4xaC0uOWExMiAxMiAwIDAgMS02LTIuMUw1LjcgMTc3LjJhMTIgMTIgMCAwIDEtMi43LTIuNGwtLjgtMWExMiAxMiAwIDAgMS0yLjEtN1Y4OS4zYTEyIDEyIDAgMCAxIDEuNS02bC4yLS40LjEtLjFhMTIgMTIgMCAwIDEgMy44LTRMMTIxLjIgMi4yYTEyIDEyIDAgMCAxIDUuNi0yaC40ek03MCAxNDIuNmwtMzYuMiAyNC4zIDgyIDU0LjR2LTQ3Ljl6bTExNS44IDBMMTQwIDE3My40djQ3LjlsODItNTQuNHptLTU3LjktMzlMOTEuOCAxMjhsMzYuMiAyNC40IDM2LjItMjQuNHptLTEwMy44IDguMnYzMi40TDQ4LjQgMTI4em0yMDcuNiAwTDIwNy42IDEyOGwyNC4yIDE2LjJ6bS0xMTYtNzcuMUwzNCA4OWwzNi4yIDI0LjNMMTE2IDgyLjV6bTI0LjMgMHY0Ny45bDQ1LjggMzAuOEwyMjIuMSA4OXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type CodepenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Codepen. */
export function CodepenLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Codepen", style, ...props }: CodepenLogoProps) {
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

export default CodepenLogo;
