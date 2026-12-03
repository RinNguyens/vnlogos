// Drupal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAwOWRkZSIgZD0iTTEyOC4wNDggMEMxOTguNzIyLjAyNCAyNTYgNTcuMzI2IDI1NiAxMjh2LjA0OGMtLjAyNCA3MC42ODYtNTcuMzUgMTI3Ljk3Ni0xMjguMDQ3IDEyNy45NTJDNTcuMjY2IDI1NS45NzYtLjAyNCAxOTguNjM5IDAgMTI3Ljk1M1M1Ny4zNS0uMDI0IDEyOC4wNDggMG0tLjY1NCAzMi45MmMtMy41MTUgMTMuMzAyLTE1LjM2NyAyNS4xMTgtMjcuNzc4IDM3LjUyOS0xOC41NjIgMTguNjEtMzkuNjY2IDM5LjY2Ni0zOS42NjYgNzEuMjkyLjA0OCAzNy4xOTUgMzAuMTY1IDY3LjM0OSA2Ny4zNjEgNjcuNDQ0IDM3LjI2NyAwIDY3LjQ5Mi0zMC4xOSA2Ny41MjctNjcuNDQ0IDAtMzEuNjI2LTIxLjA0NC01Mi42Ny0zOS42NjYtNzEuMjkybC0xLjY2My0xLjY2NGMtMTEuNzkzLTExLjgwNy0yMi43NjgtMjMuMTQ4LTI2LjExNS0zNS44NjVtLjkxNSAxMDAuOTk0YzcuNzQzIDguMjU0IDEyLjY2IDEzLjk0MyAxNy43NTQgMjAuMTU0cS41Ny42OTUgMS4wMzQgMS40OTZjNi4yMzUgOC45OSA1LjM5MSAyMS4xMDQtMi4wMzEgMjkuMTMyLTguNzQgOS40NjUtMjMuNDkgMTAuMDQ3LTMyLjk1NiAxLjMwNy05LjQ2NS04Ljc0MS0xMC4wNDctMjMuNDkxLTEuMzA3LTMyLjk1NiA0Ljk2NS01Ljg2NyAxMC45NjItMTEuNjM5IDE3LjUwNi0xOS4xMzNNOTcuNDkgMTAyLjk2NWwzLjI1NCAzLjA3NiAxNS4xMDcgMTUuNDVhMS43MiAxLjcyIDAgMCAxIDAgMi4yN2wtMTUuNzk1IDE3LjQ1Ny01LjUyMyA2LjcyMmE0MSA0MSAwIDAgMC01LjMwOCA4LjM0OWMtLjIwMi40OTktLjYzLjg2Ny0xLjE1Mi45ODVoLS41NThjLTEuNTMyLS4xMy0zLjI5LTIuOTU3LTMuMjktMi45NTdsLS4yOC0uNDIzYTE5IDE5IDAgMCAxLTEuMDAzLTEuNzYybC0uMjk3LS42NDFhNDAuMDMgNDAuMDMgMCAwIDEtLjUxLTIxLjY1bC4yMDQtLjc0MWE1NS44IDU1LjggMCAwIDEgNy44MzYtMTYuNTg2IDEwNiAxMDYgMCAwIDEgNy4zMTUtOS41NDltMzAtMzEuMjM0YzQuMDI1IDQuNTczIDguNTYyIDkuMTU3IDEyLjgzNyAxMy40MzJsLjA5NS4yOTdhMTgzIDE4MyAwIDAgMSAyNC4xMzIgMjcuNDcgNTEuMDQgNTEuMDQgMCAwIDEgOS40NTQgMjkuMDEyQTQ0LjkgNDQuOSAwIDAgMSAxNzIgMTU1LjIwOGwtLjA2Ni4xNzdhMi43MyAyLjczIDAgMCAxLTIuMDcyIDEuNjY0aC0uNDI3YTMuODcgMy44NyAwIDAgMS0yLjE4Ni0xLjc1OGwtLjcxNi0xLjA3NWExMTguNyAxMTguNyAwIDAgMC0xMi45NzctMTYuMDM4bC02LjE2My02LjUwOC0yMC41NDYtMjEuNGMtMy40NjgtMy4zMzgtOS42NjctOS4zMjQtMTIuMjgtMTIuNTc4YTMgMyAwIDAgMC0uMjk3LS41MSAxMS4yIDExLjIgMCAwIDEtMS42MjctMy4yMDd2LS42NDFhMTAuNTcgMTAuNTcgMCAwIDEgLjgwOC02LjE2NCAxMS40IDExLjQgMCAwIDEgMi4zMTYtMy4yOWMzLjk3OC0zLjk3OCA3Ljk1Ny03Ljg3MyAxMS43MjEtMTIuMTQ5Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNzggNS4xMTNDMTQuMDkgMy40MjUgMTIuNDggMS44MTUgMTEuOTk4IDBjLS40OCAxLjgxNS0yLjA5IDMuNDI1LTMuNzc4IDUuMTEzLTIuNTM0IDIuNTMtNS40MDUgNS40LTUuNDA1IDkuNzAyYTkuMTg0IDkuMTg1IDAgMSAwIDE4LjM2OCAwYzAtNC4zMDMtMi44NzEtNy4xNzEtNS40MDUtOS43MDJNNi43MiAxNi45NTRjLS41NjMtLjAxOS0yLjY0LTMuNiAxLjIxNS03LjQxNmwyLjU1IDIuNzg4YS4yMi4yMiAwIDAgMS0uMDE2LjMyNWMtLjYxLjYyNS0zLjIwNCAzLjIyNy0zLjUyNyA0LjEyNi0uMDY2LjE4Ni0uMTY0LjE4LS4yMjIuMTc3TTEyIDIxLjY3N2EzLjE2IDMuMTYgMCAwIDEtMy4xNTgtMy4xNTkgMy4zIDMuMyAwIDAgMSAuNzg3LTIuMDg3Yy41Ny0uNjk2IDIuMzctMi42NTUgMi4zNy0yLjY1NXMxLjc3NCAxLjk4OCAyLjM2NyAyLjY0OWEzLjEgMy4xIDAgMCAxIC43OTIgMi4wOTNBMy4xNiAzLjE2IDAgMCAxIDEyIDIxLjY3N202LjA0Ni01LjEyM2MtLjA2OC4xNS0uMjIzLjM5OC0uNDMxLjQwNS0uMzcxLjAxNC0uNDExLS4xNzctLjY4Ni0uNTgzLS42MDQtLjg5Mi01Ljg2NC02LjM5LTYuODQ4LTcuNDU1LS44NjYtLjkzNS0uMTIyLTEuNTk1LjIyMy0xLjk0QzEwLjczNiA2LjU0NyAxMiA1LjI4NSAxMiA1LjI4NXMzLjc2NiAzLjU3NCA1LjMzNiA2LjAxNiAxLjAyOSA0LjU1Ni43MSA1LjI1MyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DrupalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Drupal, brand colour #0678BE. */
export function DrupalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Drupal", style, ...props }: DrupalLogoProps) {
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

export default DrupalLogo;
