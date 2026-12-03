// Three.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHRpdGxlPnRocmVlanM8L3RpdGxlPjxwYXRoIGQ9Ik0uMDg3IDMuNTg1Qy0uNDQ2IDEuNDI3IDEuNTU1LS41IDMuNjkxLjExNmw2Mi4yMyAxNy45MTZhMi45NCAyLjk0IDAgMCAxIDEuNTc4LjQ1NWwxMjIuNzMgMzUuMzM0Yy41MDguMDEgMS4wMS4xNTUgMS40NDYuNDE2bDYyLjIzNCAxNy45MThjMi4xMzguNjE2IDIuODA3IDMuMzE2IDEuMjAzIDQuODU4bC0xODcuOCAxODAuNjQ5Yy0xLjYwMyAxLjU0Mi00LjI3NC43Ny00LjgwNy0xLjM5TDMxLjM1MyAxMzAuMTZhMyAzIDAgMCAxLS4wOTgtLjM5NlptNTMuMzA2IDE5MS43MSAxMy41MiA1NC43MzMgNDAuNzE0LTM5LjE2NXptNDEuOTM4LTQzLjI4NC0zOS40MTkgMzcuOTk1IDUyLjUxMiAxNS4wNzZ6bTUuODUxLS40MDYgMTMuMDUyIDUyLjkwMyAzOS4zMTEtMzcuODE0em0tNjMuMDctMTguMTc0IDEzLjEwOSA1My4wNzMgMzkuMzcyLTM3Ljk1em0xMDMuNzA0LTI2LjI3OC00MC4wNTEgMzguNjA2IDUzLjM3MyAxNS4zOHptNS42MTItMS4zNzMgMTMuMzIyIDUzLjk4NCA0MC4xNjEtMzguNjMxek03OS44NDcgODkuMjM5bC00MC4xMzcgMzguNjQgNTMuNDcxIDE1LjQwN3ptNS41OS0xLjQ1NyAxMy4wOTQgNTMuMDcgMzkuNDE5LTM3Ljk5NnpNMjIuMzg1IDY5Ljc1OSAzNS43MSAxMjMuNzFsNDAuMTA4LTM4LjYxMnptMTY2LjE5Mi03LjQ5LTM5LjQxOSAzNy45OTUgNTIuNTEyIDE1LjA3NnptNS42MzMtMS4yOSAxMy4yOCA1My44MjYgNDAuMDA4LTM4LjQ4NHptLTY3Ljg2LTE2LjUwNkw4Ny4xMDkgODIuMjVsNTIuMjY1IDE1LjAwM3ptNS42MDEtMS40MTkgMTMuMTEyIDUzLjEzNCAzOS40My0zOC4wMDd6TTY0LjMzOCAyNi40OCAyNC45MTkgNjQuNDc2IDc3LjQzMSA3OS41NXptNS42MzgtMS4yNjkgMTMuMDYxIDUyLjkzNyAzOS4zMjMtMzcuODU1ek02Ljg5NCA3LjA1bDEzLjMyMyA1My45MzUgNDAuMDIyLTM4LjU3N3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHRpdGxlPnRocmVlanM8L3RpdGxlPjxwYXRoIGQ9Ik0uMDg3IDMuNTg1Qy0uNDQ2IDEuNDI3IDEuNTU1LS41IDMuNjkxLjExNmw2Mi4yMyAxNy45MTZhMi45NCAyLjk0IDAgMCAxIDEuNTc4LjQ1NWwxMjIuNzMgMzUuMzM0Yy41MDguMDEgMS4wMS4xNTUgMS40NDYuNDE2bDYyLjIzNCAxNy45MThjMi4xMzguNjE2IDIuODA3IDMuMzE2IDEuMjAzIDQuODU4bC0xODcuOCAxODAuNjQ5Yy0xLjYwMyAxLjU0Mi00LjI3NC43Ny00LjgwNy0xLjM5TDMxLjM1MyAxMzAuMTZhMyAzIDAgMCAxLS4wOTgtLjM5NlptNTMuMzA2IDE5MS43MSAxMy41MiA1NC43MzMgNDAuNzE0LTM5LjE2NXptNDEuOTM4LTQzLjI4NC0zOS40MTkgMzcuOTk1IDUyLjUxMiAxNS4wNzZ6bTUuODUxLS40MDYgMTMuMDUyIDUyLjkwMyAzOS4zMTEtMzcuODE0em0tNjMuMDctMTguMTc0IDEzLjEwOSA1My4wNzMgMzkuMzcyLTM3Ljk1em0xMDMuNzA0LTI2LjI3OC00MC4wNTEgMzguNjA2IDUzLjM3MyAxNS4zOHptNS42MTItMS4zNzMgMTMuMzIyIDUzLjk4NCA0MC4xNjEtMzguNjMxek03OS44NDcgODkuMjM5bC00MC4xMzcgMzguNjQgNTMuNDcxIDE1LjQwN3ptNS41OS0xLjQ1NyAxMy4wOTQgNTMuMDcgMzkuNDE5LTM3Ljk5NnpNMjIuMzg1IDY5Ljc1OSAzNS43MSAxMjMuNzFsNDAuMTA4LTM4LjYxMnptMTY2LjE5Mi03LjQ5LTM5LjQxOSAzNy45OTUgNTIuNTEyIDE1LjA3NnptNS42MzMtMS4yOSAxMy4yOCA1My44MjYgNDAuMDA4LTM4LjQ4NHptLTY3Ljg2LTE2LjUwNkw4Ny4xMDkgODIuMjVsNTIuMjY1IDE1LjAwM3ptNS42MDEtMS40MTkgMTMuMTEyIDUzLjEzNCAzOS40My0zOC4wMDd6TTY0LjMzOCAyNi40OCAyNC45MTkgNjQuNDc2IDc3LjQzMSA3OS41NXptNS42MzgtMS4yNjkgMTMuMDYxIDUyLjkzNyAzOS4zMjMtMzcuODU1ek02Ljg5NCA3LjA1bDEzLjMyMyA1My45MzUgNDAuMDIyLTM4LjU3N3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjM4IDBhLjI2OC4yNjggMCAwIDAtLjI1Ni4zMzJsMi44OTQgMTEuNzE2LjAxLjA0IDIuODkgMTEuNzA4YS4yNjguMjY4IDAgMCAwIC40NDcuMTI4TDIzLjgwMiA3LjE1YS4yNjguMjY4IDAgMCAwLS4xMTItLjQ1bC01Ljc4NC0xLjY2N2EuMy4zIDAgMCAwLS4xMjMtLjAzNUw2LjM4IDEuNzE1YS4yNy4yNyAwIDAgMC0uMTQ0LS4wNEwuNDU2LjAxQS4zLjMgMCAwIDAgLjM4IDBtLjM3NC42NTRMNS43MSAyLjA4IDEuOTkgNS42NjR6TTYuNjEgMi4zNGw0Ljg2NCAxLjQtMy42NSAzLjUxNXptLS41MjIuMTIgMS4yMTcgNC45MjYtNC44NzctMS40em02LjI4IDEuNTM4IDQuODc4IDEuNDA0LTMuNjYyIDMuNTN6bS0uNTIuMTMgMS4yMDggNC45LTQuODUzLTEuMzkyem02LjMgMS41MzQgNC45NDcgMS40MjQtMy43MTUgMy41NzR6bS0uNTI0LjEyIDEuMjE1IDQuOTI2LTQuODc2LTEuMzk4em0tMTUuNDMyLjY5NiA0Ljk2NCAxLjQyNC0zLjcyNiAzLjU4NnpNOC4wNDcgOC4xNWw0Ljg3NyAxLjQtMy42NiAzLjUyN3ptLS41MTguMTM3IDEuMjM2IDUuMDE3LTQuOTYzLTEuNDMyem02LjI3NCAxLjUzNSA0Ljk2NSAxLjQyNS0zLjczIDMuNTg2em0tLjUyLjEyNyAxLjIzNSA1LjAxMi00Ljk1OC0xLjQzem0tOS42MyAyLjQzOCA0Ljg3MyAxLjQwNi0zLjY1NiAzLjUyM3ptNS44NTQgMS42ODcgNC44NjMgMS40MDMtMy42NDggMy41MXptLS41NC4wNCAxLjIxNCA0LjkyNy00Ljg3NS0xLjR6bS0zLjg5NiA0LjAyIDUuMDM3IDEuNDQyLTMuNzgyIDMuNjM4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ThreejsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Three.js, brand colour #000000. */
export function ThreejsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Three.js", style, ...props }: ThreejsLogoProps) {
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

export default ThreejsLogo;
