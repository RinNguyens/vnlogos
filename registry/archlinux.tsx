// Arch Linux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzE3OTNkMSIgZD0iTTEyNy45NzYgMGMtMTEuMzk3IDI3LjkzNi0xOC4yNyA0Ni4yMS0zMC45NTkgNzMuMzE1IDcuNzggOC4yNDUgMTcuMzI5IDE3Ljg0NiAzMi44MzcgMjguNjktMTYuNjczLTYuODU5LTI4LjA0NS0xMy43NDYtMzYuNTQ0LTIwLjg5MkM3Ny4wNyAxMTQuOTkyIDUxLjYzIDE2My4yNSAwIDI1NmM0MC41NzktMjMuNDIyIDcyLjAzNS0zNy44NjMgMTAxLjM1LTQzLjM3M2E3NC4zIDc0LjMgMCAwIDEtMS45MjYtMTcuMzc4bC4wNDktMS4zYy42NDQtMjUuOTkyIDE0LjE2OC00NS45OCAzMC4xODgtNDQuNjI0IDE2LjAyIDEuMzU3IDI4LjQ3MyAyMy41NDIgMjcuODMgNDkuNTM1LS4xMjIgNC44OS0uNjc0IDkuNTk2LTEuNjM4IDEzLjk2QzE4NC44NTEgMjE4LjQ5IDIxNS45NyAyMzIuODk0IDI1NiAyNTZjLTcuODkzLTE0LjUyOS0xNC45MzgtMjcuNjI2LTIxLjY2Ni00MC4xLTEwLjU5OC04LjIxMi0yMS42NTItMTguOS00NC4yLTMwLjQ3IDE1LjQ5OCA0LjAyNSAyNi41OTUgOC42NyAzNS4yNDQgMTMuODYzQzE1Ni45NzMgNzEuOTU4IDE1MS40MzQgNTUuMDM4IDEyNy45NzYgMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMzkuNjA1QzEwLjM3NiAzLjA5MiA5Ljc2NCA0LjcyIDguNjM1IDcuMTMyYy42OTMuNzM0IDEuNTQzIDEuNTg5IDIuOTIzIDIuNTU0LTEuNDg0LS42MS0yLjQ5Ni0xLjIyNC0zLjI1Mi0xLjg2QzYuODYgMTAuODQyIDQuNTk2IDE1LjEzOCAwIDIzLjM5NWMzLjYxMi0yLjA4NSA2LjQxMi0zLjM3IDkuMDIxLTMuODYyYTYuNiA2LjYgMCAwIDEtLjE3MS0xLjU0N2wuMDAzLS4xMTVjLjA1OC0yLjMxNSAxLjI2MS00LjA5NSAyLjY4Ny0zLjk3MyAxLjQyNi4xMiAyLjUzNCAyLjA5NiAyLjQ3OCA0LjQwOWE2LjUgNi41IDAgMCAxLS4xNDYgMS4yNDNjMi41OC41MDUgNS4zNTIgMS43ODcgOC45MTQgMy44NDQtLjcwMi0xLjI5My0xLjMzLTIuNDU5LTEuOTI5LTMuNTctLjk0My0uNzMtMS45MjYtMS42ODItMy45MzMtMi43MTMgMS4zOC4zNTkgMi4zNjcuNzcyIDMuMTM3IDEuMjM0LTYuMDktMTEuMzM0LTYuNTgyLTEyLjg0LTguNjctMTcuNzR6TTIyLjg5OCAyMS4zNnYtLjYyM2gtLjIzNHYtLjA4NGguNTYydi4wODRoLS4yMzR2LjYyM2guMzMxdi0uNzA3aC4xNDJsLjE2Ny41LjAzNC4xMDcuMDM4LS4xMTQuMTctLjQ5M0gyNHYuNzA3aC0uMDkxdi0uNTkzbC0uMjA2LjU5M2gtLjA4NGwtLjIwNS0uNjAydi42MDJoLS4wOTEiLz48L3N2Zz4K\") center / contain no-repeat";

export type ArchlinuxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Arch Linux, brand colour #1793D1. */
export function ArchlinuxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Arch Linux", style, ...props }: ArchlinuxLogoProps) {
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

export default ArchlinuxLogo;
