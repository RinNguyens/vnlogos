// Backbone logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxOCI+PHBhdGggZmlsbD0iIzAwMmE0MSIgZD0iTTAgMHYxNzJsMTI4IDcyLjl2LTQ5LjZsLTg1LjYtNDguOFY2OS44bDg1LjYgNDguOFY3M3oiLz48cGF0aCBmaWxsPSIjMDA3MWI1IiBkPSJNMjU2IDB2MTcybC0xMjggNzIuOXYtNDkuNmw4NS42LTQ4LjhWNjkuOEwxMjggMTE4LjZWNzN6TTAgMzE4VjE0NmwxMjgtNzN2NDkuNmwtODUuNiA0OC44djcyLjhsODUuNi00OC44VjI0NXoiLz48cGF0aCBmaWxsPSIjMDAyYTQxIiBkPSJNMjU2IDMxOFYxNDZMMTI4IDczdjQ5LjZsODUuNiA0OC44djcyLjhMMTI4IDE5NS40VjI0NXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxOCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMHYxNzJsMTI4IDcyLjl2LTQ5LjZsLTg1LjYtNDguOFY2OS44bDg1LjYgNDguOFY3M3oiLz48cGF0aCBmaWxsPSIjMDA3MWI1IiBkPSJNMjU2IDB2MTcybC0xMjggNzIuOXYtNDkuNmw4NS42LTQ4LjhWNjkuOEwxMjggMTE4LjZWNzN6TTAgMzE4VjE0NmwxMjgtNzN2NDkuNmwtODUuNiA0OC44djcyLjhsODUuNi00OC44VjI0NXoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjU2IDMxOFYxNDZMMTI4IDczdjQ5LjZsODUuNiA0OC44djcyLjhMMTI4IDE5NS40VjI0NXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTguOGE1IDUgMCAwIDEtMiAxLjQ5IDUgNSAwIDAgMSAyIDEuNDkgNSA1IDAgMCAxIDItMS41IDUgNSAwIDAgMS0yLTEuNDhtMTAuNiAxNy4yNy0zLjEzIDEuMTV2LTYuODdjMC0uNDYuMzctLjgzLjgzLS44M2gxLjQ3Yy40NiAwIC44My4zNy44My44MnptLTQuNTUtNS43M3Y3LjRsLTMuODcgMS40MnYtMTRxMC0uMzQuMjUtLjU5YS44LjggMCAwIDEgLjU4LS4yNGwyLjIyLjAyYS44My44MyAwIDAgMSAuODEuODN2NS4wOHptMy43Mi0yLjI0aC0xLjQ4cS0uNDQgMC0uODIuMTVWNy4xOGMwLTEuMjMtMS0yLjI0LTIuMjMtMi4yNUwxNSA0LjkxaC0uMDJhMi4yIDIuMiAwIDAgMC0xLjU5LjY1IDIuMiAyLjIgMCAwIDAtLjY2IDEuNlYyMy4yTDI0IDE5LjA3di02LjczYTIuMjUgMi4yNSAwIDAgMC0yLjI1LTIuMjRNOS44NCAyMS4xNmwtMy44Ny0xLjQyVjcuMThjMC0uNDUuMzctLjgyLjgyLS44M2wyLjIyLS4wMmEuOC44IDAgMCAxIC41OC4yNC44LjggMCAwIDEgLjI1LjU5em0tNS4yOS0xLjk0LTMuMTMtMS4xNXYtNS43M2MwLS40NS4zNy0uODIuODMtLjgyaDEuNDhjLjQ1IDAgLjgyLjM3LjgyLjgyem00LjQ3LTE0LjNIOWwtMi4yMi4wMWEyLjI1IDIuMjUgMCAwIDAtMi4yMyAyLjI1djMuMDdhMiAyIDAgMCAwLS44Mi0uMTVIMi4yNUEyLjI1IDIuMjUgMCAwIDAgMCAxMi4zNXY2LjcybDExLjI2IDQuMTNWNy4xNmEyLjIgMi4yIDAgMCAwLS42Ni0xLjYgMi4yIDIuMiAwIDAgMC0xLjU4LS42NSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BackboneLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Backbone, brand colour #000000. */
export function BackboneLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Backbone", style, ...props }: BackboneLogoProps) {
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

export default BackboneLogo;
