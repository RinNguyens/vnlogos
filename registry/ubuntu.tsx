// Ubuntu logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2RkNDgxNCIgZD0iTTI1NS42NCAxMjcuNjhjMCA3MC41Mi01Ny4xNyAxMjcuNjgtMTI3LjY5IDEyNy42OFMuMjcgMTk4LjIuMjcgMTI3LjY4Qy4yNyA1Ny4xNyA1Ny40NCAwIDEyNy45NSAwczEyNy42OSA1Ny4xNyAxMjcuNjkgMTI3LjY4Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTQxLjEzIDExMC42M2ExNy4wNSAxNy4wNSAwIDEgMCAwIDM0LjEgMTcuMDUgMTcuMDUgMCAwIDAgMC0zNC4xbTEyMS43MiA3Ny40OGExNy4wNCAxNy4wNCAwIDEgMCAxNy4wMyAyOS41MiAxNy4wNCAxNy4wNCAwIDAgMC0xNy4wMy0yOS41Mm0tODQuNjktNjAuNDNhNDkuNyA0OS43IDAgMCAxIDIxLjE3LTQwLjc0TDg2Ljg3IDY2LjA3YTc0LjIgNzQuMiAwIDAgMC0zMC42MiA0My4wNCAyMy45IDIzLjkgMCAwIDEgOC44MiAxOC41NyAyMy45IDIzLjkgMCAwIDEtOC44MiAxOC41NyA3NC4yIDc0LjIgMCAwIDAgMzAuNjIgNDMuMDVsMTIuNDYtMjAuODhhNDkuNyA0OS43IDAgMCAxLTIxLjE3LTQwLjc0bTQ5LjgtNDkuOGE0OS44IDQ5LjggMCAwIDEgNDkuNTkgNDUuMzlsMjQuMjktLjM2YTczLjggNzMuOCAwIDAgMC0yMi00OC4wMyAyMy45IDIzLjkgMCAwIDEtMzIuMS0xOC41NiA3NCA3NCAwIDAgMC0xOS43OS0yLjcgNzQgNzQgMCAwIDAtMzIuODIgNy42N2wxMS44NSAyMS4yM2E1MCA1MCAwIDAgMSAyMC45Ny00LjYzbTAgOTkuNTlhNTAgNTAgMCAwIDEtMjAuOTctNC42NGwtMTEuODQgMjEuMjNhNzQgNzQgMCAwIDAgMzIuODIgNy42NyA3NCA3NCAwIDAgMCAxOS43OC0yLjcgMjMuOSAyMy45IDAgMCAxIDExLjY2LTE2LjkgMjMuOSAyMy45IDAgMCAxIDIwLjQ0LTEuNjYgNzMuOCA3My44IDAgMCAwIDIyLTQ4LjAzbC0yNC4zLS4zNmE0OS44IDQ5LjggMCAwIDEtNDkuNTkgNDUuMzhtMzQuOS0xMTAuMjNhMTcuMDMgMTcuMDMgMCAxIDAgMTcuMDQtMjkuNSAxNy4wMyAxNy4wMyAwIDAgMC0xNy4wNSAyOS41Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuNjEuNDZhMy40IDMuNCAwIDAgMC0zLjQxIDMuNCAzLjQgMy40IDAgMCAwIDMuNDEgMy40MiAzLjQgMy40IDAgMCAwIDMuNDEtMy40MUEzLjQgMy40IDAgMCAwIDE3LjYxLjQ2TTEyLjkyLjhjLTQtLjAyLTcuNzggMi4xNC05Ljc3IDUuNjVoLjI2YTUgNSAwIDAgMSAyLjU4LjczIDguMyA4LjMgMCAwIDEgNi43LTMuNThBNSA1IDAgMCAxIDEzLjcyLjgzem05LjIzIDVhNSA1IDAgMCAxLTEuOTIgMi4yNCA4LjQgOC40IDAgMCAxLS4yNyA4LjMgNSA1IDAgMCAxIDEuNjMgMi41NCAxMS4yIDExLjIgMCAwIDAgLjU2LTEzLjA5TTMuNCA3LjkzQTMuNCAzLjQgMCAwIDAgMCAxMS4zNGEzLjQgMy40IDAgMCAwIDMuNDEgMy40MSAzLjQgMy40IDAgMCAwIDMuNDEtMy40IDMuNCAzLjQgMCAwIDAtMy40MS0zLjQybTIuMDMgNy44N2E1IDUgMCAwIDEtMi45Mi4zNiAxMS4xIDExLjEgMCAwIDAgOCA2LjcgMTEgMTEgMCAwIDAgMi40Mi4yNCA1IDUgMCAwIDEtMS0yLjg1IDkgOSAwIDAgMS0uODQtLjEzIDguMyA4LjMgMCAwIDEtNS42Ni00LjMybTExLjQuOTNhMy40IDMuNCAwIDAgMC0zLjQgMy40IDMuNCAzLjQgMCAwIDAgMy40IDMuNDIgMy40IDMuNCAwIDAgMCAzLjQxLTMuNDEgMy40IDMuNCAwIDAgMC0zLjQtMy40MSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type UbuntuLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ubuntu, brand colour #E95420. */
export function UbuntuLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ubuntu", style, ...props }: UbuntuLogoProps) {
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

export default UbuntuLogo;
