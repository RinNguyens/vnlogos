// Adobe Xd logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIFhEPC90aXRsZT48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI0OS42IiBmaWxsPSIjNDcwMTM3IiByeD0iNDIuNSIvPjxwYXRoIGZpbGw9IiNmZjYxZjYiIGQ9Im0xMzQuNiA2NS42LTMyIDUyLjggMzQuMiA1NnEuMy41LjIgMS4yIDAgLjMtLjQuM2gtMjUuOXEtMiAuMS0zLTEuMmwtNi44LTEzLjMtNi4zLTExLjgtMS0xLjctNy42LTE0aC0uMmwtNy4xIDEzLjgtNy4zIDEzLjctNy40IDEzLjVxLS41IDEuMi0yIDFsLS40LjFoLTI0cS0uMyAwLS4zLS4zbC4yLTEuMiAzMy4yLTU0LjQtMzIuMy01NC42cS0uNS0uNy0uMi0xLjFhMSAxIDAgMCAxIDEtLjVoMjQuM2wxLjUuM3EuNy4zIDEgMSAzLjEgNi44IDcgMTMuN2w3LjYgMTMuNWExOTIgMTkyIDAgMCAxIDcuMSAxMy42aC4ybDctMTMuN3EzLjQtNi43IDcuMS0xMy41bDcuMi0xMy41cTAtLjYuNi0xLjFsMS40LS4zaDIyLjVhMSAxIDAgMCAxIDEgMS43ek0xODUgMTc4LjFoLTFhNTMgNTMgMCAwIDEtMjMtNC44IDM3IDM3IDAgMCAxLTE2LTE0LjVxLTUuNy05LjQtNS45LTIzLjV2LS44QTQ1IDQ1IDAgMCAxIDE0NSAxMTJhNDMgNDMgMCAwIDEgMTYuNC0xNi4ybC42LS4zcTExLjEtNi4yIDI3LTYuMmgxLjVsLjcuMSAxIC4xIDEuMy4xaDFWNTZxMC0xLjIgMS0xLjNIMjE3YTEgMSAwIDAgMSAxIDF2MTAxLjZsLjIgNS41LjQgNC40LjEgMi42YTIgMiAwIDAgMS0xIDEuNyA4NSA4NSAwIDAgMS0xNy4zIDUuMkE5MyA5MyAwIDAgMSAxODUgMTc4bTkuMy0yMS4zVjExMGwtMi44LS41LTMuNS0uMWEyNyAyNyAwIDAgMC0xMiAyLjcgMjQgMjQgMCAwIDAtOSA4cS0zLjUgNC45LTMuNiAxMi45di42YTMwIDMwIDAgMCAwIDEuOCAxMSAyMSAyMSAwIDAgMCA0LjggNy41IDE4IDE4IDAgMCAwIDcuMyA0LjMgMjggMjggMCAwIDAgOC44IDEuNHEyLjQgMCA0LjUtLjJsMy4yLS41eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIFhEPC90aXRsZT48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI0OS42IiBmaWxsPSIjZmZmIiByeD0iNDIuNSIvPjxwYXRoIGZpbGw9IiNmZjYxZjYiIGQ9Im0xMzQuNiA2NS42LTMyIDUyLjggMzQuMiA1NnEuMy41LjIgMS4yIDAgLjMtLjQuM2gtMjUuOXEtMiAuMS0zLTEuMmwtNi44LTEzLjMtNi4zLTExLjgtMS0xLjctNy42LTE0aC0uMmwtNy4xIDEzLjgtNy4zIDEzLjctNy40IDEzLjVxLS41IDEuMi0yIDFsLS40LjFoLTI0cS0uMyAwLS4zLS4zbC4yLTEuMiAzMy4yLTU0LjQtMzIuMy01NC42cS0uNS0uNy0uMi0xLjFhMSAxIDAgMCAxIDEtLjVoMjQuM2wxLjUuM3EuNy4zIDEgMSAzLjEgNi44IDcgMTMuN2w3LjYgMTMuNWExOTIgMTkyIDAgMCAxIDcuMSAxMy42aC4ybDctMTMuN3EzLjQtNi43IDcuMS0xMy41bDcuMi0xMy41cTAtLjYuNi0xLjFsMS40LS4zaDIyLjVhMSAxIDAgMCAxIDEgMS43ek0xODUgMTc4LjFoLTFhNTMgNTMgMCAwIDEtMjMtNC44IDM3IDM3IDAgMCAxLTE2LTE0LjVxLTUuNy05LjQtNS45LTIzLjV2LS44QTQ1IDQ1IDAgMCAxIDE0NSAxMTJhNDMgNDMgMCAwIDEgMTYuNC0xNi4ybC42LS4zcTExLjEtNi4yIDI3LTYuMmgxLjVsLjcuMSAxIC4xIDEuMy4xaDFWNTZxMC0xLjIgMS0xLjNIMjE3YTEgMSAwIDAgMSAxIDF2MTAxLjZsLjIgNS41LjQgNC40LjEgMi42YTIgMiAwIDAgMS0xIDEuNyA4NSA4NSAwIDAgMS0xNy4zIDUuMkE5MyA5MyAwIDAgMSAxODUgMTc4bTkuMy0yMS4zVjExMGwtMi44LS41LTMuNS0uMWEyNyAyNyAwIDAgMC0xMiAyLjcgMjQgMjQgMCAwIDAtOSA4cS0zLjUgNC45LTMuNiAxMi45di42YTMwIDMwIDAgMCAwIDEuOCAxMSAyMSAyMSAwIDAgMCA0LjggNy41IDE4IDE4IDAgMCAwIDcuMyA0LjMgMjggMjggMCAwIDAgOC44IDEuNHEyLjQgMCA0LjUtLjJsMy4yLS41eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUwIj48ZGVmcz48bWFzayBpZD0iYWRvYmUteGQtbW9uby1jdXQiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjUwIiB4PSIwIiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZyBmaWxsPSIjZmZmIj48dGl0bGU+QWRvYmUgWEQ8L3RpdGxlPjxyZWN0IHdpZHRoPSIyNTYiIGhlaWdodD0iMjQ5LjYiIGZpbGw9IiNmZmYiIHJ4PSI0Mi41Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0ibTEzNC42IDY1LjYtMzIgNTIuOCAzNC4yIDU2cS4zLjUuMiAxLjIgMCAuMy0uNC4zaC0yNS45cS0yIC4xLTMtMS4ybC02LjgtMTMuMy02LjMtMTEuOC0xLTEuNy03LjYtMTRoLS4ybC03LjEgMTMuOC03LjMgMTMuNy03LjQgMTMuNXEtLjUgMS4yLTIgMWwtLjQuMWgtMjRxLS4zIDAtLjMtLjNsLjItMS4yIDMzLjItNTQuNC0zMi4zLTU0LjZxLS41LS43LS4yLTEuMWExIDEgMCAwIDEgMS0uNWgyNC4zbDEuNS4zcS43LjMgMSAxIDMuMSA2LjggNyAxMy43bDcuNiAxMy41YTE5MiAxOTIgMCAwIDEgNy4xIDEzLjZoLjJsNy0xMy43cTMuNC02LjcgNy4xLTEzLjVsNy4yLTEzLjVxMC0uNi42LTEuMWwxLjQtLjNoMjIuNWExIDEgMCAwIDEgMSAxLjd6TTE4NSAxNzguMWgtMWE1MyA1MyAwIDAgMS0yMy00LjggMzcgMzcgMCAwIDEtMTYtMTQuNXEtNS43LTkuNC01LjktMjMuNXYtLjhBNDUgNDUgMCAwIDEgMTQ1IDExMmE0MyA0MyAwIDAgMSAxNi40LTE2LjJsLjYtLjNxMTEuMS02LjIgMjctNi4yaDEuNWwuNy4xIDEgLjEgMS4zLjFoMVY1NnEwLTEuMiAxLTEuM0gyMTdhMSAxIDAgMCAxIDEgMXYxMDEuNmwuMiA1LjUuNCA0LjQuMSAyLjZhMiAyIDAgMCAxLTEgMS43IDg1IDg1IDAgMCAxLTE3LjMgNS4yQTkzIDkzIDAgMCAxIDE4NSAxNzhtOS4zLTIxLjNWMTEwbC0yLjgtLjUtMy41LS4xYTI3IDI3IDAgMCAwLTEyIDIuNyAyNCAyNCAwIDAgMC05IDhxLTMuNSA0LjktMy42IDEyLjl2LjZhMzAgMzAgMCAwIDAgMS44IDExIDIxIDIxIDAgMCAwIDQuOCA3LjUgMTggMTggMCAwIDAgNy4zIDQuMyAyOCAyOCAwIDAgMCA4LjggMS40cTIuNCAwIDQuNS0uMmwzLjItLjV6Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI1NnYyNTBIMHoiIG1hc2s9InVybCgjYWRvYmUteGQtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AdobeXdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Adobe Xd, brand colour #FF61F6. */
export function AdobeXdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Adobe Xd", style, ...props }: AdobeXdLogoProps) {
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

export default AdobeXdLogo;
