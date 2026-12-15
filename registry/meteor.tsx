// Meteor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MSI+PHBhdGggZmlsbD0iI2RmNGY0ZiIgZD0iTS40NC40NCAyMTkuMyAyMzIuMjdzNy40NiA1LjI1IDEzLjE2LS44OCAxLjMxLTEyLjI3IDEuMzEtMTIuMjd6bTY5LjMgMjEuOTFMMjM2LjQgMjAyLjAzczcuNDUgNS4yNiAxMy4xNS0uODggMS4zMi0xMi4yNyAxLjMyLTEyLjI3em0tNDguNjkgNDYuOSAxNjYuNjcgMTc5LjY3czcuNDYgNS4yNiAxMy4xNi0uODggMS4zMS0xMi4yNyAxLjMxLTEyLjI3em0xMDcuMjctMjguMDYgMTE2LjQ0IDEyNS41M3M1LjIxIDMuNjggOS4yLS42YzMuOTgtNC4zLjkxLTguNTguOTEtOC41OHptLTkxLjIzIDgyLjRMMTUzLjUzIDI0OS4xczUuMjEgMy42OCA5LjItLjYxLjkyLTguNTcuOTItOC41N3ptMTUxLjA3LTU1LjIzIDUyLjc3IDU3LjA3czIuNTggMS43MiA0LjU1LS4yOS40Ni00LjAxLjQ2LTQuMDF6TTY2LjIzIDE4MS40NCAxMTkgMjM4LjVzMi41OCAxLjcyIDQuNTUtLjI5LjQ2LTQuMDIuNDYtNC4wMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMCAuMjMgMjEuOTEgMjAuNTRzLjQxLjU4LS4xMiAxLjE1Yy0uNTQuNTgtMS4yNC4wOC0xLjI0LjA4ek02LjUgMi4zbDE3LjAyIDE1LjY0cy40MS41OC0uMTIgMS4xNWMtLjU0LjU4LTEuMjQuMDktMS4yNC4wOXpNMS45NSA2LjdsMTcgMTUuNjRzLjQyLjU4LS4xMiAxLjE2LTEuMjMuMDgtMS4yMy4wOHpNMTIgNC4wNyAyMy45IDE1cy4yOC40LS4xLjgtLjg2LjA2LS44Ni4wNnpNMy40NCAxMS44bDExLjg5IDEwLjkycy4yOC40LS4wOS44LS44Ni4wNy0uODYuMDd6bTE0LjE5LTUuMiA1LjQyIDQuOTZzLjE1LjE5LS4wNC4zOGMtLjE4LjE4LS40My4wMi0uNDMuMDJ6TTYuMTggMTcuMjNsNS40MiA0Ljk2cy4xNS4xOC0uMDQuMzctLjQzLjAzLS40My4wM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type MeteorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Meteor, brand colour #DE4F4F. */
export function MeteorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Meteor", style, ...props }: MeteorLogoProps) {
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

export default MeteorLogo;
