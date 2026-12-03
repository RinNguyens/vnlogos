// Puppet logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM5NSI+PHBhdGggZmlsbD0iI2ZmYWUxYSIgZD0iTTI1NiAyNTZWMTM4LjIwNGgtOTAuMTU1bC00OC4wNDktNDguMzA3VjBIMHYxMTcuNzk2aDkwLjE1NWw0OC4zMDcgNDguMzA3djYyLjI1NmwtNDguMzA3IDQ4LjMwN0gwdjExNy43OTZoMTE3Ljc5NnYtODkuODk3bDQ4LjMwNy00OC4zMDdIMjU2ek0zOS4yNjUgMzkuMjY1aDM5LjI2NnYzOS4yNjZIMzkuMjY1em0zOS4yNjYgMzE1LjY3M0gzOS4yNjV2LTM5LjI2NWgzOS4yNjZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC45ODQgMjEuNjExSDYuNTk1di0yLjM4OGgyLjM5ek02LjU5NSAyLjM5aDIuMzl2Mi4zODhoLTIuMzl6bTEzLjE5OCA2LjAyOGgtNS40OGwuMDAxLS4wMDItMi45NDEtMi45NDFWMEg0LjIwN3Y3LjE2Nmg1LjQ4bDIuOTM4IDIuOTM4LjAwMi0uMDAxdjMuNzk0bC0uMDAzLS4wMDMtMi45NCAyLjk0SDQuMjA3VjI0aDcuMTY2di01LjQ3N2wyLjk0LTIuOTRoNS40OHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PuppetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Puppet, brand colour #FFAE1A. */
export function PuppetLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Puppet", style, ...props }: PuppetLogoProps) {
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

export default PuppetLogo;
