// iOS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuMSA2LjA1Yy0uNjE0IDAtMS4xLjQ4LTEuMSAxLjA4YTEuMDggMS4wOCAwIDAgMCAxLjEgMS4wOGMuNjIgMCAxLjExLS40OCAxLjExLTEuMDhTMS43MiA2LjA1IDEuMSA2LjA1bTcuNjEuMDJjLTMuMzYgMC01LjQ2IDIuMjktNS40NiA1LjkzIDAgMy42NyAyLjEgNS45NSA1LjQ2IDUuOTUgMy4zNCAwIDUuNDUtMi4yOCA1LjQ1LTUuOTUgMC0zLjY0LTIuMTEtNS45My01LjQ1LTUuOTNtMTAuODQgMGMtMi41IDAtNC4yOCAxLjM4LTQuMjggMy40MyAwIDEuNjMgMS4wMSAyLjY1IDMuMTMgMy4xNGwxLjQ5LjM2YzEuNDUuMzMgMi4wNC44MSAyLjA0IDEuNjQgMCAuOTYtLjk3IDEuNjQtMi4zNSAxLjY0LTEuNDEgMC0yLjQ3LS42OS0yLjU4LTEuNzVoLTJjLjA4IDIuMTIgMS44MiAzLjQyIDQuNDYgMy40MiAyLjc5IDAgNC41NC0xLjM3IDQuNTQtMy41NSAwLTEuNzEtMS0yLjY4LTMuMzItMy4yMWwtMS4zMy0uM2MtMS40MS0uMzQtMS45OS0uNzktMS45OS0xLjU1IDAtLjk2Ljg4LTEuNiAyLjE4LTEuNiAxLjMxIDAgMi4yMS42NSAyLjMxIDEuNzJoMS45NmMtLjA1LTIuMDItMS43Mi0zLjM5LTQuMjYtMy4zOU04LjcxIDcuODJjMi4wNCAwIDMuMzUgMS42MyAzLjM1IDQuMTggMCAyLjU3LTEuMzEgNC4yLTMuMzUgNC4yLTIuMDYgMC0zLjM2LTEuNjMtMy4zNi00LjIgMC0yLjU1IDEuMy00LjE4IDMuMzYtNC4xOE0uMTExIDkuMzF2OC40NUgyLjFWOS4zMXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuMSA2LjA1Yy0uNjE0IDAtMS4xLjQ4LTEuMSAxLjA4YTEuMDggMS4wOCAwIDAgMCAxLjEgMS4wOGMuNjIgMCAxLjExLS40OCAxLjExLTEuMDhTMS43MiA2LjA1IDEuMSA2LjA1bTcuNjEuMDJjLTMuMzYgMC01LjQ2IDIuMjktNS40NiA1LjkzIDAgMy42NyAyLjEgNS45NSA1LjQ2IDUuOTUgMy4zNCAwIDUuNDUtMi4yOCA1LjQ1LTUuOTUgMC0zLjY0LTIuMTEtNS45My01LjQ1LTUuOTNtMTAuODQgMGMtMi41IDAtNC4yOCAxLjM4LTQuMjggMy40MyAwIDEuNjMgMS4wMSAyLjY1IDMuMTMgMy4xNGwxLjQ5LjM2YzEuNDUuMzMgMi4wNC44MSAyLjA0IDEuNjQgMCAuOTYtLjk3IDEuNjQtMi4zNSAxLjY0LTEuNDEgMC0yLjQ3LS42OS0yLjU4LTEuNzVoLTJjLjA4IDIuMTIgMS44MiAzLjQyIDQuNDYgMy40MiAyLjc5IDAgNC41NC0xLjM3IDQuNTQtMy41NSAwLTEuNzEtMS0yLjY4LTMuMzItMy4yMWwtMS4zMy0uM2MtMS40MS0uMzQtMS45OS0uNzktMS45OS0xLjU1IDAtLjk2Ljg4LTEuNiAyLjE4LTEuNiAxLjMxIDAgMi4yMS42NSAyLjMxIDEuNzJoMS45NmMtLjA1LTIuMDItMS43Mi0zLjM5LTQuMjYtMy4zOU04LjcxIDcuODJjMi4wNCAwIDMuMzUgMS42MyAzLjM1IDQuMTggMCAyLjU3LTEuMzEgNC4yLTMuMzUgNC4yLTIuMDYgMC0zLjM2LTEuNjMtMy4zNi00LjIgMC0yLjU1IDEuMy00LjE4IDMuMzYtNC4xOE0uMTExIDkuMzF2OC40NUgyLjFWOS4zMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS4xIDYuMDVjLS42MTQgMC0xLjEuNDgtMS4xIDEuMDhhMS4wOCAxLjA4IDAgMCAwIDEuMSAxLjA4Yy42MiAwIDEuMTEtLjQ4IDEuMTEtMS4wOFMxLjcyIDYuMDUgMS4xIDYuMDVtNy42MS4wMmMtMy4zNiAwLTUuNDYgMi4yOS01LjQ2IDUuOTMgMCAzLjY3IDIuMSA1Ljk1IDUuNDYgNS45NSAzLjM0IDAgNS40NS0yLjI4IDUuNDUtNS45NSAwLTMuNjQtMi4xMS01LjkzLTUuNDUtNS45M20xMC44NCAwYy0yLjUgMC00LjI4IDEuMzgtNC4yOCAzLjQzIDAgMS42MyAxLjAxIDIuNjUgMy4xMyAzLjE0bDEuNDkuMzZjMS40NS4zMyAyLjA0LjgxIDIuMDQgMS42NCAwIC45Ni0uOTcgMS42NC0yLjM1IDEuNjQtMS40MSAwLTIuNDctLjY5LTIuNTgtMS43NWgtMmMuMDggMi4xMiAxLjgyIDMuNDIgNC40NiAzLjQyIDIuNzkgMCA0LjU0LTEuMzcgNC41NC0zLjU1IDAtMS43MS0xLTIuNjgtMy4zMi0zLjIxbC0xLjMzLS4zYy0xLjQxLS4zNC0xLjk5LS43OS0xLjk5LTEuNTUgMC0uOTYuODgtMS42IDIuMTgtMS42IDEuMzEgMCAyLjIxLjY1IDIuMzEgMS43MmgxLjk2Yy0uMDUtMi4wMi0xLjcyLTMuMzktNC4yNi0zLjM5TTguNzEgNy44MmMyLjA0IDAgMy4zNSAxLjYzIDMuMzUgNC4xOCAwIDIuNTctMS4zMSA0LjItMy4zNSA0LjItMi4wNiAwLTMuMzYtMS42My0zLjM2LTQuMiAwLTIuNTUgMS4zLTQuMTggMy4zNi00LjE4TS4xMTEgOS4zMXY4LjQ1SDIuMVY5LjMxeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type IosLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** iOS, brand colour #000000. */
export function IosLogo({ size = 48, variant = "icon", color = "currentColor", alt = "iOS", style, ...props }: IosLogoProps) {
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

export default IosLogo;
