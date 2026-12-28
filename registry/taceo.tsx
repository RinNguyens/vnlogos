// TACEO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNDQuNTUgMjkuODgiPjxwYXRoIGQ9Ik0wIDYuMDdoOS4wOHYyMy4zNmg2LjQ1VjYuMDdoOS4wOFYuNDVIMHpNMzkuMjIuNDVsLTExLjUgMjguOThoNi43TDQyLjA4IDguNmw3LjU0IDIwLjg0aDYuODFMNDUuMDcuNDV6bTQwLjg1IDIyLjg3cS0xLjY0LjctMy44Ni43YTkgOSAwIDAgMS0zLjQ2LS42NiA4IDggMCAwIDEtNC40OC00LjcgMTEgMTEgMCAwIDEtLjY0LTMuNzVxMC0yIC42NC0zLjdhOSA5IDAgMCAxIDEuNzctMi44NnExLjEzLTEuMiAyLjctMS44M2E5IDkgMCAwIDEgMy40Ny0uNjRxMi4xNCAwIDMuNzYuN2E4IDggMCAwIDEgMi43NyAxLjkzbDQuMy00LjM1QTE1IDE1IDAgMCAwIDc2LjIxIDBxLTMuMjMgMC02LjAyIDEuMTMtMi43NiAxLjEyLTQuODIgMy4xNWExNC42IDE0LjYgMCAwIDAtNC4zNSAxMC42MiAxNSAxNSAwIDAgMCA0LjM2IDEwLjY3cTIuMDggMi4wNSA0Ljg0IDMuMTggMi43NyAxLjEzIDYuMDIgMS4xMyAzLjUyIDAgNi4yMi0xLjF0NC43OS0zLjA0bC00LjM1LTQuMzVhOCA4IDAgMCAxLTIuODMgMS45M00xNDMuNCA5LjAxYTE0LjYgMTQuNiAwIDAgMC04LjAzLTcuODhBMTYgMTYgMCAwIDAgMTI5LjM1IDBxLTMuNDUgMC02LjEzIDEuMS0yLjcgMS4xMi00LjcgMy4wNGw0LjMgNC4zNWE4IDggMCAwIDEgMi43OC0xLjkyIDEwIDEwIDAgMCAxIDMuNzUtLjdxMS45IDAgMy40Ny42NGE3LjUgNy41IDAgMCAxIDIuNzEgMS44MnExLjEzIDEuMiAxLjc3IDIuODcuNjMgMS42OC42NCAzLjcgMCAyLjA0LS42NCAzLjc0YTggOCAwIDAgMS0xLjc3IDIuODcgOCA4IDAgMCAxLTIuNzEgMS44NCA5IDkgMCAwIDEtMy40Ny42NSAxMCAxMCAwIDAgMS0zLjg1LS43IDggOCAwIDAgMS0yLjgzLTEuOTJsLTQuMzUgNC4zNHEyLjEgMS45NCA0Ljc5IDMuMDUgMi43IDEuMSA2LjIxIDEuMSAzLjI1IDAgNi4wMi0xLjEzYTE0LjYgMTQuNiAwIDAgMCA4LjA2LTcuOTcgMTUgMTUgMCAwIDAgMS4xNS01Ljg5cS4wMS0zLjEzLTEuMTUtNS44N20tMzIuNjYgMTQuODVoLTE1Ljl2NS41N2gxNS45em0wLTEyLjAyaC0xNS45djUuNThoMTUuOXptMC0xMS4zOWgtMTUuOXY1LjU4aDE1Ljl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNDQuNTUgMjkuODgiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgNi4wN2g5LjA4djIzLjM2aDYuNDVWNi4wN2g5LjA4Vi40NUgwek0zOS4yMi40NWwtMTEuNSAyOC45OGg2LjdMNDIuMDggOC42bDcuNTQgMjAuODRoNi44MUw0NS4wNy40NXptNDAuODUgMjIuODdxLTEuNjQuNy0zLjg2LjdhOSA5IDAgMCAxLTMuNDYtLjY2IDggOCAwIDAgMS00LjQ4LTQuNyAxMSAxMSAwIDAgMS0uNjQtMy43NXEwLTIgLjY0LTMuN2E5IDkgMCAwIDEgMS43Ny0yLjg2cTEuMTMtMS4yIDIuNy0xLjgzYTkgOSAwIDAgMSAzLjQ3LS42NHEyLjE0IDAgMy43Ni43YTggOCAwIDAgMSAyLjc3IDEuOTNsNC4zLTQuMzVBMTUgMTUgMCAwIDAgNzYuMjEgMHEtMy4yMyAwLTYuMDIgMS4xMy0yLjc2IDEuMTItNC44MiAzLjE1YTE0LjYgMTQuNiAwIDAgMC00LjM1IDEwLjYyIDE1IDE1IDAgMCAwIDQuMzYgMTAuNjdxMi4wOCAyLjA1IDQuODQgMy4xOCAyLjc3IDEuMTMgNi4wMiAxLjEzIDMuNTIgMCA2LjIyLTEuMXQ0Ljc5LTMuMDRsLTQuMzUtNC4zNWE4IDggMCAwIDEtMi44MyAxLjkzTTE0My40IDkuMDFhMTQuNiAxNC42IDAgMCAwLTguMDMtNy44OEExNiAxNiAwIDAgMCAxMjkuMzUgMHEtMy40NSAwLTYuMTMgMS4xLTIuNyAxLjEyLTQuNyAzLjA0bDQuMyA0LjM1YTggOCAwIDAgMSAyLjc4LTEuOTIgMTAgMTAgMCAwIDEgMy43NS0uN3ExLjkgMCAzLjQ3LjY0YTcuNSA3LjUgMCAwIDEgMi43MSAxLjgycTEuMTMgMS4yIDEuNzcgMi44Ny42MyAxLjY4LjY0IDMuNyAwIDIuMDQtLjY0IDMuNzRhOCA4IDAgMCAxLTEuNzcgMi44NyA4IDggMCAwIDEtMi43MSAxLjg0IDkgOSAwIDAgMS0zLjQ3LjY1IDEwIDEwIDAgMCAxLTMuODUtLjcgOCA4IDAgMCAxLTIuODMtMS45MmwtNC4zNSA0LjM0cTIuMSAxLjk0IDQuNzkgMy4wNSAyLjcgMS4xIDYuMjEgMS4xIDMuMjUgMCA2LjAyLTEuMTNhMTQuNiAxNC42IDAgMCAwIDguMDYtNy45NyAxNSAxNSAwIDAgMCAxLjE1LTUuODlxLjAxLTMuMTMtMS4xNS01Ljg3bS0zMi42NiAxNC44NWgtMTUuOXY1LjU3aDE1Ljl6bTAtMTIuMDJoLTE1Ljl2NS41OGgxNS45em0wLTExLjM5aC0xNS45djUuNThoMTUuOXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type TaceoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TACEO, brand colour #000000. */
export function TaceoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "TACEO", style, ...props }: TaceoLogoProps) {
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

export default TaceoLogo;
