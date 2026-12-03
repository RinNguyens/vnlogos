// Alipay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNjc3ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE5LjY5NSAxNS4wN2MzLjQyNiAxLjE1OCA0LjIwMyAxLjIyIDQuMjAzIDEuMjJWMy44NDZjMC0yLjEyNC0xLjcwNS0zLjg0NS0zLjgxLTMuODQ1SDMuOTE0QzEuODA4LjAwMS4xMDIgMS43MjIuMTAyIDMuODQ2djE2LjMxYzAgMi4xMjMgMS43MDYgMy44NDUgMy44MTMgMy44NDVoMTYuMTczYzIuMTA1IDAgMy44MS0xLjcyMiAzLjgxLTMuODQ1di0uMTU3cy02LjE5LTIuNjAyLTkuMzE1LTQuMTE5Yy0yLjA5NiAyLjYwMi00LjggNC4xODEtNy42MDcgNC4xODEtNC43NSAwLTYuMzYxLTQuMTktNC4xMTItNi45NDkuNDktLjYwMiAxLjMyNC0xLjE3NSAyLjYxNy0xLjQ5NyAyLjAyNS0uNTAyIDUuMjQ3LjMxMyA4LjI2NiAxLjMxN2ExNi44IDE2LjggMCAwIDAgMS4zNDEtMy4zMDJINS43ODF2LS45NTJoNC43OTlWNi45NzVINC43N3YtLjk1M2g1LjgxVjMuNTkxczAtLjQwOS40MTEtLjQwOWgyLjM0N3YyLjg0aDUuNzQ0di45NTFoLTUuNzQ0djEuNzA0aDQuNjlhMTkuNSAxOS41IDAgMCAxLTEuOTg2IDUuMDZjMS40MjQuNTIgMi43MDIgMS4wMTEgMy42NTQgMS4zMzNtLTEzLjgxLTIuMDMyYy0uNTk2LjA2LTEuNzEuMzI1LTIuMzIxLjg2OS0xLjgzIDEuNjA4LS43MzUgNC41NSAyLjk2OCA0LjU1IDIuMTUxIDAgNC4zMDEtMS4zODggNS45OS0zLjYxLTIuNDAzLTEuMTgyLTQuNDM4LTIuMDI4LTYuNjM3LTEuODA5Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNjk1IDE1LjA3YzMuNDI2IDEuMTU4IDQuMjAzIDEuMjIgNC4yMDMgMS4yMlYzLjg0NmMwLTIuMTI0LTEuNzA1LTMuODQ1LTMuODEtMy44NDVIMy45MTRDMS44MDguMDAxLjEwMiAxLjcyMi4xMDIgMy44NDZ2MTYuMzFjMCAyLjEyMyAxLjcwNiAzLjg0NSAzLjgxMyAzLjg0NWgxNi4xNzNjMi4xMDUgMCAzLjgxLTEuNzIyIDMuODEtMy44NDV2LS4xNTdzLTYuMTktMi42MDItOS4zMTUtNC4xMTljLTIuMDk2IDIuNjAyLTQuOCA0LjE4MS03LjYwNyA0LjE4MS00Ljc1IDAtNi4zNjEtNC4xOS00LjExMi02Ljk0OS40OS0uNjAyIDEuMzI0LTEuMTc1IDIuNjE3LTEuNDk3IDIuMDI1LS41MDIgNS4yNDcuMzEzIDguMjY2IDEuMzE3YTE2LjggMTYuOCAwIDAgMCAxLjM0MS0zLjMwMkg1Ljc4MXYtLjk1Mmg0Ljc5OVY2Ljk3NUg0Ljc3di0uOTUzaDUuODFWMy41OTFzMC0uNDA5LjQxMS0uNDA5aDIuMzQ3djIuODRoNS43NDR2Ljk1MWgtNS43NDR2MS43MDRoNC42OWExOS41IDE5LjUgMCAwIDEtMS45ODYgNS4wNmMxLjQyNC41MiAyLjcwMiAxLjAxMSAzLjY1NCAxLjMzM20tMTMuODEtMi4wMzJjLS41OTYuMDYtMS43MS4zMjUtMi4zMjEuODY5LTEuODMgMS42MDgtLjczNSA0LjU1IDIuOTY4IDQuNTUgMi4xNTEgMCA0LjMwMS0xLjM4OCA1Ljk5LTMuNjEtMi40MDMtMS4xODItNC40MzgtMi4wMjgtNi42MzctMS44MDkiLz48L3N2Zz4K\") center / contain no-repeat";

export type AlipayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Alipay, brand colour #1677FF. */
export function AlipayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Alipay", style, ...props }: AlipayLogoProps) {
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

export default AlipayLogo;
