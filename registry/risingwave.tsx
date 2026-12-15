// RisingWave logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNiI+PHRpdGxlPlJpc2luZ1dhdmU8L3RpdGxlPjxwYXRoIGZpbGw9IiM0YWNmZDIiIGQ9Ik04NC43NiAxMjIuMjRhMTI3IDEyNyAwIDAgMCAxMC45Mi01LjYgMTI4IDEyOCAwIDAgMCAyNi4yMi0xOS45OSAxMjcuNiAxMjcuNiAwIDAgMCAzNC44NC02Mi40M2MuMjgtMS4yMy40MS0yLjEzLjY2LTMuMzlhMzggMzggMCAwIDEgMTAuNzQtMTkuNDhjMTQuOTctMTQuOCAzOC41OC0xNS41NyA1My45LjMyIDMuODQgMy45OSA5Ljk4IDguNzUgMTAuNTggMjEuMThxLjAyIDcuODgtLjk0IDE1Ljc0YTEyNy42IDEyNy42IDAgMCAxLTM3LjE1IDc1LjU3IDEyOCAxMjggMCAwIDEtMTAxLjQ1IDM2LjUgMTI4IDEyOCAwIDAgMS0zNC40Ni03LjkzIDEyNyAxMjcgMCAwIDEtMzMuNzktMTkuMjcgMTI4LjQgMTI4LjQgMCAwIDAgNTkuOTMtMTEuMjIiLz48cGF0aCBmaWxsPSIjZjBiNDAwIiBkPSJNMTEwLjA0IDguNGEyNy42IDI3LjYgMCAwIDEgMzkuMDYuMjRjNi44NiA2Ljk1IDkuOTEgMTUuNDYgNy45MiAyNC4zM2wtLjI4IDEuMjVhMTI3LjYgMTI3LjYgMCAwIDEtMzQuODQgNjIuNDMgMTI4IDEyOCAwIDAgMS0yNi4yMiAxOS45OSAxMjcgMTI3IDAgMCAxLTEwLjkyIDUuNiAxMjcgMTI3IDAgMCAwIDktMTcuNTQgMTI4LjcgMTI4LjcgMCAwIDAgNy42NC03My43NWMtMS4wOC04LjI2IDIuMjUtMTYuMjMgOC42NC0yMi41NSIvPjxwYXRoIGZpbGw9IiNlMjNlMmIiIGQ9Ik05NS44NSAyMC4wM2EyMC42IDIwLjYgMCAwIDEgNS4wNSA4LjQ0cS40NSAyLjEzLjgzIDQuMjhhMTI4LjcgMTI4LjcgMCAwIDEtNy45OCA3MS45NSAxMjcuNCAxMjcuNCAwIDAgMC0yNi4yLTU0LjY4IDEyNyAxMjcgMCAwIDAtMy43Ny00LjQxYy02Ljc3LTcuMzQtNC4xNS0xOC44IDIuOS0yNS43NiA4LjEtOCAyMS4xNy03LjkyIDI5LjE3LjE4Ii8+PHBhdGggZmlsbD0iIzNhN2NlYiIgZD0iTTEzLjI1IDEyMy4wN2ExMjkgMTI5IDAgMCAwIDExLjU4IDEwLjQgMTI3IDEyNyAwIDAgMCAzMy44IDE5LjI2IDEyOCAxMjggMCAwIDAgMzQuNDUgNy45MyAxMjggMTI4IDAgMCAwIDEwMS40NS0zNi41YzI2LjA2LTI1Ljc0IDM4LjYtNTkuODEgMzcuOTEtOTMuNzUtMS41My04LjQzLTQuOTMtNy4zNC00LjgxLTExLjY5LjguNjYgNC40MiA0LjE1IDcuMDcgNy45NCAzMy4yMiA1MC4wNCAyNy41NCAxMTguMTgtMTYuOCAxNjEuOTktNDAuNjQgNDAuMTUtMTAxLjMzIDQ3LjU4LTE0OS40IDIyLjVhMTI4IDEyOCAwIDAgMS0zMS44OC0yMy42IDEyOSAxMjkgMCAwIDEtMTEuOTgtMTMuOThBMTI3IDEyNyAwIDAgMSAzLjk2IDEzMC42IDEyOCAxMjggMCAwIDEgMCAxMDcuMzNhMTI5IDEyOSAwIDAgMCAxMy4yNSAxNS43NCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNiI+PHRpdGxlPlJpc2luZ1dhdmU8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTg0LjggMTIyLjJhMTI3IDEyNyAwIDAgMCAxMC45LTUuNiAxMjggMTI4IDAgMCAwIDI2LjItMjBjMTgtMTcuNyAyOS42LTM5LjUgMzQuOC02Mi40bC43LTMuNHEyLjItMTEgMTAuNy0xOS41YTM3LjMgMzcuMyAwIDAgMSA1NCAuNGMzLjggNCAxMCA4LjcgMTAuNSAyMS4yYTEyOCAxMjggMCAwIDEtMzggOTEuM0ExMjggMTI4IDAgMCAxIDkzIDE2MC43YTEyOCAxMjggMCAwIDEtMzQuNS04IDEyNyAxMjcgMCAwIDEtMzMuOC0xOS4yYzIwLjQgMSA0MS0yLjcgNjAtMTEuMyIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTExMCA4LjRhMjcuNiAyNy42IDAgMCAxIDM5LjEuMmM2LjkgNyAxMCAxNS41IDggMjQuNGwtLjQgMS4yQzE1MS41IDU3LjIgMTQwIDc5IDEyMiA5Ni43YTEyOCAxMjggMCAwIDEtMjYuMiAyMCAxMjcgMTI3IDAgMCAxLTExIDUuNSAxMjcgMTI3IDAgMCAwIDktMTcuNSAxMjkgMTI5IDAgMCAwIDcuNy03My43Yy0xLTguMyAyLjMtMTYuMyA4LjYtMjIuNiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTk1LjkgMjBhMjEgMjEgMCAwIDEgNSA4LjVsLjggNC4zYzQuMyAyNCAxLjYgNDktOCA3MS45YTEyNyAxMjcgMCAwIDAtMjYtNTQuN2wtMy44LTQuNEM1NyAzOC4zIDU5LjYgMjYuOCA2Ni43IDIwYzgtOCAyMS4xLTggMjkuMi4xIi8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTMuMiAxMjNhMTI5IDEyOSAwIDAgMCAxMS42IDEwLjUgMTI3IDEyNyAwIDAgMCAzMy44IDE5LjIgMTI4IDEyOCAwIDAgMCAzNC41IDhBMTI4IDEyOCAwIDAgMCAyMzIuNCAzMC40Yy0xLjUtOC40LTQuOS03LjMtNC44LTExLjcuOC43IDQuNSA0LjIgNy4xIDhhMTI4LjIgMTI4LjIgMCAwIDEtMTk4IDE2MC45IDEyOSAxMjkgMCAwIDEtMTItMTQgMTI3IDEyNyAwIDAgMS0yMC43LTQzIDEyOCAxMjggMCAwIDEtNC0yMy4zIDEyOSAxMjkgMCAwIDAgMTMuMiAxNS44Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RisingwaveLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** RisingWave, brand colour #4ACFD2. */
export function RisingwaveLogo({ size = 48, variant = "icon", color = "currentColor", alt = "RisingWave", style, ...props }: RisingwaveLogoProps) {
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

export default RisingwaveLogo;
