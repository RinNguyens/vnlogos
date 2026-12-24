// CrewAI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIuODcgLTAuMTkgNDIuNzkgNDguMzQiPjx0aXRsZT5DcmV3QUk8L3RpdGxlPjxwYXRoIGQ9Ik0yNS4yIDEuMUMxNC45IDMuMyAzLjkgMTguMyAzLjggMzAuNWMtLjEgMTAuNyA2IDE2LjggMTYuOCAxNi43IDEzLS4xIDI3LjYtMTMuMyAyMy40LTIxLjEtMS4zLTIuNS0yLjctMi42LTUuMi0uNC0zLjEgMi43LTMuMi42LS40LTUuNiAzLjQtNy43IDMuMy0xMC4zLS42LTE0LjZDMzQgMS41IDMwIDAgMjUuMiAxLjFtMTAuMyA0YzQuNCAzLjkgNC42IDguMi45IDE2LjMtMi43IDYtNC4yIDYuOC03LjQgMy42LTIuNC0yLjQtMi42LTYuNy0uNS0xMS43IDIuMi01LjEgMS45LTYtMS4xLTMuMi03LjIgNi41LTEyLjUgMTguOS0xMC41IDI0LjIuOSAyLjMgMS42IDIuNyA1LjMgMi43IDUuNCAwIDEyLjItMy4zIDE1LjQtNy42QzQxIDI1IDQzIDI1IDQzIDI5LjMgNDMgMzYuOCAzMC41IDQ2IDIwLjUgNDYgOC40IDQ2IDIuNCAzNi44IDYgMjMuOCA3LjcgMTggMTQuNiA4LjUgMTkuNyA1LjFjNi4zLTQuMiAxMS00LjIgMTUuOCAwIi8+PC9zdmc+Cg==";

export type CrewaiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** CrewAI, brand colour #000000. */
export function CrewaiLogo({ size = 48, alt = "CrewAI", style, ...props }: CrewaiLogoProps) {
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

export default CrewaiLogo;
