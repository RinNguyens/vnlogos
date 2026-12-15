// Effect logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPmVmZmVjdDwvdGl0bGU+PHBhdGggZD0iTTIzOS4yIDE5NC41YTcuNiA3LjYgMCAwIDAgMy0xMC41IDggOCAwIDAgMC0xMC45LTIuOWwtMTAzLjUgNTguNC0xMDMuMS01OC4yYTggOCAwIDAgMC0xMC44IDIuOSA3LjYgNy42IDAgMCAwIDIuOSAxMC42TDEyMy41IDI1NWE4IDggMCAwIDAgNi4yLjcgOCA4IDAgMCAwIDIuOC0xeiIvPjxwYXRoIGQ9Ik0xMjMuNSA2MC44YTkgOSAwIDAgMSA2LjUtLjcgOSA5IDAgMCAxIDIuOSAxbDExMi45IDYzLjNhOCA4IDAgMCAxIDQgOC40Yy41IDIuOS0uNiA1LjgtNCA3LjdMMTMzIDIwNC4yYTkgOSAwIDAgMS0zIDEgOSA5IDAgMCAxLTYuNS0uOEwxMC43IDE0MC43YTcgNyAwIDAgMS00LTcuNiA4IDggMCAwIDEgNC05Wm00LjUgMTYuNC05OC41IDU1LjJMMTI4IDE4OGw5OC41LTU1LjV6Ii8+PHBhdGggZD0iTTEyOS45LjNhOSA5IDAgMCAxIDMgMUwyNTEuNSA2OGMzIDEuNyA0LjYgNC45IDQuNCA4IC42IDMuNS0xIDcuMS00LjMgOUwxMzMgMTUxLjdhOSA5IDAgMCAxLTMgMS4xIDkgOSAwIDAgMS02LjktLjhMNC41IDg1YTkgOSAwIDAgMS00LjMtOC4zYy0uNy0zLjUuOS03LjIgNC4yLTkuMUwxMjMgMS4yYTkgOSAwIDAgMSA2LjktLjkiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPmVmZmVjdDwvdGl0bGU+PHBhdGggZD0iTTIzOS4yIDE5NC41YTcuNiA3LjYgMCAwIDAgMy0xMC41IDggOCAwIDAgMC0xMC45LTIuOWwtMTAzLjUgNTguNC0xMDMuMS01OC4yYTggOCAwIDAgMC0xMC44IDIuOSA3LjYgNy42IDAgMCAwIDIuOSAxMC42TDEyMy41IDI1NWE4IDggMCAwIDAgNi4yLjcgOCA4IDAgMCAwIDIuOC0xeiIvPjxwYXRoIGQ9Ik0xMjMuNSA2MC44YTkgOSAwIDAgMSA2LjUtLjcgOSA5IDAgMCAxIDIuOSAxbDExMi45IDYzLjNhOCA4IDAgMCAxIDQgOC40Yy41IDIuOS0uNiA1LjgtNCA3LjdMMTMzIDIwNC4yYTkgOSAwIDAgMS0zIDEgOSA5IDAgMCAxLTYuNS0uOEwxMC43IDE0MC43YTcgNyAwIDAgMS00LTcuNiA4IDggMCAwIDEgNC05Wm00LjUgMTYuNC05OC41IDU1LjJMMTI4IDE4OGw5OC41LTU1LjV6Ii8+PHBhdGggZD0iTTEyOS45LjNhOSA5IDAgMCAxIDMgMUwyNTEuNSA2OGMzIDEuNyA0LjYgNC45IDQuNCA4IC42IDMuNS0xIDcuMS00LjMgOUwxMzMgMTUxLjdhOSA5IDAgMCAxLTMgMS4xIDkgOSAwIDAgMS02LjktLjhMNC41IDg1YTkgOSAwIDAgMS00LjMtOC4zYy0uNy0zLjUuOS03LjIgNC4yLTkuMUwxMjMgMS4yYTkgOSAwIDAgMSA2LjktLjkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48dGl0bGU+ZWZmZWN0PC90aXRsZT48cGF0aCBkPSJNMjM5LjIgMTk0LjVhNy42IDcuNiAwIDAgMCAzLTEwLjUgOCA4IDAgMCAwLTEwLjktMi45bC0xMDMuNSA1OC40LTEwMy4xLTU4LjJhOCA4IDAgMCAwLTEwLjggMi45IDcuNiA3LjYgMCAwIDAgMi45IDEwLjZMMTIzLjUgMjU1YTggOCAwIDAgMCA2LjIuNyA4IDggMCAwIDAgMi44LTF6Ii8+PHBhdGggZD0iTTEyMy41IDYwLjhhOSA5IDAgMCAxIDYuNS0uNyA5IDkgMCAwIDEgMi45IDFsMTEyLjkgNjMuM2E4IDggMCAwIDEgNCA4LjRjLjUgMi45LS42IDUuOC00IDcuN0wxMzMgMjA0LjJhOSA5IDAgMCAxLTMgMSA5IDkgMCAwIDEtNi41LS44TDEwLjcgMTQwLjdhNyA3IDAgMCAxLTQtNy42IDggOCAwIDAgMSA0LTlabTQuNSAxNi40LTk4LjUgNTUuMkwxMjggMTg4bDk4LjUtNTUuNXoiLz48cGF0aCBkPSJNMTI5LjkuM2E5IDkgMCAwIDEgMyAxTDI1MS41IDY4YzMgMS43IDQuNiA0LjkgNC40IDggLjYgMy41LTEgNy4xLTQuMyA5TDEzMyAxNTEuN2E5IDkgMCAwIDEtMyAxLjEgOSA5IDAgMCAxLTYuOS0uOEw0LjUgODVhOSA5IDAgMCAxLTQuMy04LjNjLS43LTMuNS45LTcuMiA0LjItOS4xTDEyMyAxLjJhOSA5IDAgMCAxIDYuOS0uOSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type EffectLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Effect. */
export function EffectLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Effect", style, ...props }: EffectLogoProps) {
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

export default EffectLogo;
