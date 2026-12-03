// Karma logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5OCI+PHBhdGggZmlsbD0iIzQyOWY4NyIgZD0ibTE1NC41NjUgMTM4LjYwMiAzOS4yNDYgNTguNTQ3aDYyLjA0M2wtNzAuMzEtMTAzLjg4M3pNMjkuNDkyIDE2OS45OTRsMjguNzM2LTI3LjA3IDQ1Ljk0MiA1NC4yMjVMNzQuNjc4IDg4LjM3NWwtMjQuOSA0MC45NjJ6Ii8+PHBhdGggZmlsbD0iIzU2YzVhOCIgZD0ibTI5LjQ5MiAxNjkuOTk0IDQ1LjE4Ni04MS42Mi0yOC43MjggMjcuMDg0TDAgNjEuMjN6TTI0OS45MzguNjAzaC02Mi4wNDNsLTM3Ljk5OSA1Ni4xNDRWLjYwM0g5Mi45ODV2NTguMjI5bDMwLjM0NCAxMTEuODM0IDcuMDcxIDI2LjQ4M2gxOS40OTZ2LTQ5LjEzOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTU0LjU2NSAxMzguNjAyIDM5LjI0NiA1OC41NDdoNjIuMDQzbC03MC4zMS0xMDMuODgzek0yOS40OTIgMTY5Ljk5NGwyOC43MzYtMjcuMDcgNDUuOTQyIDU0LjIyNUw3NC42NzggODguMzc1bC0yNC45IDQwLjk2MnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0yOS40OTIgMTY5Ljk5NCA0NS4xODYtODEuNjItMjguNzI4IDI3LjA4NEwwIDYxLjIzek0yNDkuOTM4LjYwM2gtNjIuMDQzbC0zNy45OTkgNTYuMTQ0Vi42MDNIOTIuOTg1djU4LjIyOWwzMC4zNDQgMTExLjgzNCA3LjA3MSAyNi40ODNoMTkuNDk2di00OS4xMzh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type KarmaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Karma, brand colour #429F87. */
export function KarmaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Karma", style, ...props }: KarmaLogoProps) {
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

export default KarmaLogo;
