// FreeBSD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MiI+PGcgZmlsbD0iI2I1MDEwZiI+PHBhdGggZD0iTTI1Mi43IDUuMWMxMy41IDEzLjUtMjQgNzIuOS0zMC4yIDc5LjItNi40IDYuMy0yMi41LjUtMzYtMTNzLTE5LjMtMjkuNi0xMy0zNiA2NS43LTQzLjcgNzkuMi0zMC4yTTYzLjMgMTkuNEM0Mi43IDcuNyAxMy4zLTUuMyA0IDRjLTkuNSA5LjUgNCAzOS41IDE2IDYwLjFhMTI3IDEyNyAwIDAgMSA0My40LTQ0LjciLz48cGF0aCBkPSJNMjMyLjEgNzkuNmMyIDYuNSAxLjYgMTEuOC0xLjUgMTQuOS03LjIgNy4yLTI2LjYtLjUtNDQuMS0xNy4ybC0zLjctMy40YTc4IDc4IDAgMCAxLTE0LjQtMTkuM2MtNi4xLTExLTcuNi0yMC43LTMtMjUuM3E0LTMuOCAxMS41LTIuNCA0LjgtMyAxMS4yLTYuNkExMjIuNiAxMjIuNiAwIDEgMCAyMzguNCA2OXEtMy40IDYtNi4zIDEwLjciLz48L2c+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MiI+PGcgZmlsbD0iI2M0MDExMCI+PHBhdGggZD0iTTI1Mi43IDUuMWMxMy41IDEzLjUtMjQgNzIuOS0zMC4yIDc5LjItNi40IDYuMy0yMi41LjUtMzYtMTNzLTE5LjMtMjkuNi0xMy0zNiA2NS43LTQzLjcgNzkuMi0zMC4yTTYzLjMgMTkuNEM0Mi43IDcuNyAxMy4zLTUuMyA0IDRjLTkuNSA5LjUgNCAzOS41IDE2IDYwLjFhMTI3IDEyNyAwIDAgMSA0My40LTQ0LjciLz48cGF0aCBkPSJNMjMyLjEgNzkuNmMyIDYuNSAxLjYgMTEuOC0xLjUgMTQuOS03LjIgNy4yLTI2LjYtLjUtNDQuMS0xNy4ybC0zLjctMy40YTc4IDc4IDAgMCAxLTE0LjQtMTkuM2MtNi4xLTExLTcuNi0yMC43LTMtMjUuM3E0LTMuOCAxMS41LTIuNCA0LjgtMyAxMS4yLTYuNkExMjIuNiAxMjIuNiAwIDEgMCAyMzguNCA2OXEtMy40IDYtNi4zIDEwLjciLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNjggMi40cS0uMDItLjItLjI0LS4xOGgtLjI1di42NmguMTF2LS4yOWguMWwuMTcuMjloLjEybC0uMTgtLjNxLjE3IDAgLjE3LS4xN20tLjM4LjF2LS4yaC4xM2MuMDYgMCAuMTQuMDEuMTQuMDlzLS4wOC4xLS4xNS4xem0tMS40NS0xLjAyYzEuMTcgMS4xNy0yLjA4IDYuMzItMi42MyA2Ljg3cy0xLjk0LjA0LTMuMTEtMS4xMy0xLjY4LTIuNTctMS4xMy0zLjExIDUuNy0zLjggNi44Ny0yLjYzTTEuNjUgNi42MUMuNjMgNC44MS0uNTUgMi4yMS4yOCAxLjRjLjgtLjgxIDMuMzUuMzEgNS4xNCAxLjMzQTExIDExIDAgMCAwIDEuNjUgNi42bTE4Ljk1LjQyYTEwLjYgMTAuNiAwIDAgMSAxLjM3IDUuMjIgMTAuNjQgMTAuNjQgMCAxIDEtNS43My05LjQ0bC0uOTcuNTdxLS42NC0uMTEtMSAuMmMtLjQuNC0uMjYgMS4yNS4yNyAyLjIuMjcuNTQuNyAxLjEzIDEuMjUgMS42OGwuMzEuM2MxLjUyIDEuNDQgMy4yIDIuMSAzLjgzIDEuNDguMjctLjI3LjMtLjczLjEzLTEuMjl6bTIuODItNS4wOWMtLjMzIDAtLjU5LjI3LS41OS42cy4yNi41OS41OS41OS41OC0uMjcuNTgtLjYtLjI2LS41OS0uNTgtLjU5bTAgMS4wOWMtLjI2IDAtLjQ2LS4yMi0uNDYtLjVzLjItLjQ5LjQ2LS40OWMuMjUgMCAuNDUuMjIuNDUuNXMtLjIuNDktLjQ1LjQ5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FreebsdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** FreeBSD, brand colour #AB2B28. */
export function FreebsdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "FreeBSD", style, ...props }: FreebsdLogoProps) {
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

export default FreebsdLogo;
