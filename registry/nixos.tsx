// NixOS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjN2ViYWU0IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Im01MC43MyA0My43Ny0zMC4yIDUyLjY2LTcuMDYtMTIuMDQgOC4xNC0xNC4xLTE2LjE2LS4wNEwyIDY0LjI0bDMuNTItNi4xNSAyMy4wMS4wNyA4LjI3LTE0LjM1em0yLjMyIDQyLjFoNjAuNGwtNi44MiAxMi4xNi0xNi4yLS4wNCA4LjA0IDE0LjExLTMuNDUgNi4wMS03LjA1LjAxLTExLjQ0LTIwLjFMNjAuMDUgOTh6bTM1LjE2LTIzLjA4LTMwLjItNTIuNjZMNzEuODkgMTBsOC4wNiAxNC4xNSA4LjEyLTE0LjA3aDYuOWwzLjUzIDYuMTQtMTEuNTcgMjAuMDMgOC4yMSAxNC4zOHoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiM1Mjc3YzMiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0ibTM5LjgzIDY1LjQ2IDMwLjIgNTIuNjYtMTMuODguMTMtOC4wNi0xNC4xNC04LjEyIDE0LjA3aC02LjlsLTMuNTMtNi4xNSAxMS41Ny0yMC4wMi04LjIxLTE0LjM5em0zNS4wOC0yMy4yaC02MC40bDYuODItMTIuMTcgMTYuMi4wNS04LjA0LTE0LjEyIDMuNDUtNi4wMSA3LjA1LS4wMSAxMS40NCAyMC4xIDE2LjQ5LjAzem0yLjM2IDQyLjIxIDMwLjItNTIuNjYgNy4wNiAxMi4wNC04LjE0IDE0LjEgMTYuMTYuMDQgMy40NSA2LjAyLTMuNTIgNi4xNS0yMy4wMS0uMDgtOC4yNyAxNC4zNnoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy4zNSAxLjZINmwtLjY3IDEuMTUgMS41NiAyLjcxSDMuNzRMMi40MiA3LjhoMTEuNjlsLTEuMzUtMi4zNGgtMy4yem02LjE4IDAtMi42OS4wMiA1Ljg1IDEwLjEyIDEuMzQtMi4zNC0xLjYtMi43NiAyLjI1LTMuODUtLjY5LTEuMThoLTEuMzNsLTEuNTcgMi43em02Ljg4IDQuMTlMMTQuNTcgMTUuOWgyLjdsMS42LTIuNzcgNC40NS4wMi42OC0xLjE4LS42Ny0xLjE2SDIwLjJsMS41OC0yLjcyek05LjQzIDguMDloLTIuN2wtMS42IDIuNzYtNC40NS0uMDFMMCAxMi4wMmwuNjcgMS4xNkgzLjhMMi4yMiAxNS45bDEuMzcgMi4zMnptLTIuMSA0LjE2TDUuOTcgMTQuNmwxLjU5IDIuNzYtMi4yNCAzLjg1LjY4IDEuMThoMS4zNGwxLjU3LTIuNyAxLjU2IDIuNzIgMi42OS0uMDN6bTIuNTUgMy45MyAxLjM1IDIuMzNoMy4ybDIuMjEgMy44N0gxOGwuNjctMS4xNS0xLjU2LTIuNzIgMy4xNC4wMSAxLjMyLTIuMzR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type NixosLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NixOS, brand colour #5277C3. */
export function NixosLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NixOS", style, ...props }: NixosLogoProps) {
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

export default NixosLogo;
