// Adobe Illustrator logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIElsbHVzdHJhdG9yPC90aXRsZT48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI0OS42IiBmaWxsPSIjMzAwIiByeD0iNDIuNSIvPjxwYXRoIGZpbGw9IiNmZjlhMDAiIGQ9Ik0xMjQgMTQ5LjhIODQuNWwtOCAyNWEyIDIgMCAwIDEtMi4xIDEuNkg1NC4ycS0xLjggMC0xLjItMS45bDM0LjMtOTguOSAxLTMuNXEuNy0zLjQuNy03YTEgMSAwIDAgMSAxLjItMS4yaDI3LjNxMS4yIDAgMS40LjlsMzkgMTA5LjlxLjUgMS43LTEgMS43aC0yMi40YTIgMiAwIDAgMS0xLjctMS4yem0tMzMuNC0yMS42aDI3LjFsLS40LTEuMy0uNi0yLS41LTEuNS0uNy0yLjItMS41LTQuNy0xLjMtNC4yLTMuNC0xMC45LTIuNS04LS42LTIuMy0uNy0yLjYtMS4yLTQtLjItLjhoLS4xYTEzOSAxMzkgMCAwIDEtMy4yIDEyLjJsLTIuNSA4LjItMS40IDQuNS0xLjQgNC42LS44IDIuNS0uOCAyLjQtLjcgMi4zLS44IDIuMy0uNyAyLjItLjggMi4yem05MC41LTQ2YTEzIDEzIDAgMCAxLTkuNS0zLjkgMTQgMTQgMCAwIDEtMy42LTkuNyAxMyAxMyAwIDAgMSA0LTkuNiAxMyAxMyAwIDAgMSA5LjEtMy43aC40cTYuMiAwIDkuNyAzLjdhMTMgMTMgMCAwIDEgMy41IDkuNiAxMyAxMyAwIDAgMS0zLjcgOS43IDEzIDEzIDAgMCAxLTkuNSAzLjh6bS0xMS45IDkyLjVWOTIuNnEwLTEuNSAxLjQtMS41aDIxLjFxMS40IDAgMS40IDEuNXY4MnEwIDEuOC0xLjQgMS44aC0yMXEtMS40IDAtMS41LTEuNXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIElsbHVzdHJhdG9yPC90aXRsZT48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI0OS42IiBmaWxsPSIjZmZmIiByeD0iNDIuNSIvPjxwYXRoIGZpbGw9IiNmZjlhMDAiIGQ9Ik0xMjQgMTQ5LjhIODQuNWwtOCAyNWEyIDIgMCAwIDEtMi4xIDEuNkg1NC4ycS0xLjggMC0xLjItMS45bDM0LjMtOTguOSAxLTMuNXEuNy0zLjQuNy03YTEgMSAwIDAgMSAxLjItMS4yaDI3LjNxMS4yIDAgMS40LjlsMzkgMTA5LjlxLjUgMS43LTEgMS43aC0yMi40YTIgMiAwIDAgMS0xLjctMS4yem0tMzMuNC0yMS42aDI3LjFsLS40LTEuMy0uNi0yLS41LTEuNS0uNy0yLjItMS41LTQuNy0xLjMtNC4yLTMuNC0xMC45LTIuNS04LS42LTIuMy0uNy0yLjYtMS4yLTQtLjItLjhoLS4xYTEzOSAxMzkgMCAwIDEtMy4yIDEyLjJsLTIuNSA4LjItMS40IDQuNS0xLjQgNC42LS44IDIuNS0uOCAyLjQtLjcgMi4zLS44IDIuMy0uNyAyLjItLjggMi4yem05MC41LTQ2YTEzIDEzIDAgMCAxLTkuNS0zLjkgMTQgMTQgMCAwIDEtMy42LTkuNyAxMyAxMyAwIDAgMSA0LTkuNiAxMyAxMyAwIDAgMSA5LjEtMy43aC40cTYuMiAwIDkuNyAzLjdhMTMgMTMgMCAwIDEgMy41IDkuNiAxMyAxMyAwIDAgMS0zLjcgOS43IDEzIDEzIDAgMCAxLTkuNSAzLjh6bS0xMS45IDkyLjVWOTIuNnEwLTEuNSAxLjQtMS41aDIxLjFxMS40IDAgMS40IDEuNXY4MnEwIDEuOC0xLjQgMS44aC0yMXEtMS40IDAtMS41LTEuNXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUwIj48ZGVmcz48bWFzayBpZD0iYWRvYmUtaWxsdXN0cmF0b3ItbW9uby1jdXQiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjUwIiB4PSIwIiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZyBmaWxsPSIjZmZmIj48dGl0bGU+QWRvYmUgSWxsdXN0cmF0b3I8L3RpdGxlPjxyZWN0IHdpZHRoPSIyNTYiIGhlaWdodD0iMjQ5LjYiIGZpbGw9IiNmZmYiIHJ4PSI0Mi41Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTEyNCAxNDkuOEg4NC41bC04IDI1YTIgMiAwIDAgMS0yLjEgMS42SDU0LjJxLTEuOCAwLTEuMi0xLjlsMzQuMy05OC45IDEtMy41cS43LTMuNC43LTdhMSAxIDAgMCAxIDEuMi0xLjJoMjcuM3ExLjIgMCAxLjQuOWwzOSAxMDkuOXEuNSAxLjctMSAxLjdoLTIyLjRhMiAyIDAgMCAxLTEuNy0xLjJ6bS0zMy40LTIxLjZoMjcuMWwtLjQtMS4zLS42LTItLjUtMS41LS43LTIuMi0xLjUtNC43LTEuMy00LjItMy40LTEwLjktMi41LTgtLjYtMi4zLS43LTIuNi0xLjItNC0uMi0uOGgtLjFhMTM5IDEzOSAwIDAgMS0zLjIgMTIuMmwtMi41IDguMi0xLjQgNC41LTEuNCA0LjYtLjggMi41LS44IDIuNC0uNyAyLjMtLjggMi4zLS43IDIuMi0uOCAyLjJ6bTkwLjUtNDZhMTMgMTMgMCAwIDEtOS41LTMuOSAxNCAxNCAwIDAgMS0zLjYtOS43IDEzIDEzIDAgMCAxIDQtOS42IDEzIDEzIDAgMCAxIDkuMS0zLjdoLjRxNi4yIDAgOS43IDMuN2ExMyAxMyAwIDAgMSAzLjUgOS42IDEzIDEzIDAgMCAxLTMuNyA5LjcgMTMgMTMgMCAwIDEtOS41IDMuOHptLTExLjkgOTIuNVY5Mi42cTAtMS41IDEuNC0xLjVoMjEuMXExLjQgMCAxLjQgMS41djgycTAgMS44LTEuNCAxLjhoLTIxcS0xLjQgMC0xLjUtMS41eiIvPjwvZz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjUwSDB6IiBtYXNrPSJ1cmwoI2Fkb2JlLWlsbHVzdHJhdG9yLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AdobeIllustratorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Adobe Illustrator, brand colour #FF9A00. */
export function AdobeIllustratorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Adobe Illustrator", style, ...props }: AdobeIllustratorLogoProps) {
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

export default AdobeIllustratorLogo;
