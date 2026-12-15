// Purescript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1OCI+PHBhdGggZmlsbD0iIzFkMjIyZCIgZD0iTTUxLjcgNDYuOCA2NC45IDYwbC00Mi40IDQyLjNMNjUgMTQ0LjdsLTEzLjIgMTMuMi00OS00OWE5IDkgMCAwIDEtMi43LTYuNiA5IDkgMCAwIDEgMi43LTYuNnptMTEwLjIgNjkuNiAyMCAxOC42SDk0bC0yMC0xOC42ek0yMDQuMyAwbDQ5IDQ5YTkgOSAwIDAgMSAyLjcgNi41IDkgOSAwIDAgMS0yLjcgNi43bC00OSA0OS0xMy4yLTEzLjMgNDIuNC00Mi4zTDE5MSAxMy4yek0xODIgNjkuNmwtMjAgMTguN0g3NGwyMC0xOC43em0tMjAtNDYuOCAyMCAxOC43SDk0TDc0IDIyLjh6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1OCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTUxLjcgNDYuOCA2NC45IDYwbC00Mi40IDQyLjNMNjUgMTQ0LjdsLTEzLjIgMTMuMi00OS00OWE5IDkgMCAwIDEtMi43LTYuNiA5IDkgMCAwIDEgMi43LTYuNnptMTEwLjIgNjkuNiAyMCAxOC42SDk0bC0yMC0xOC42ek0yMDQuMyAwbDQ5IDQ5YTkgOSAwIDAgMSAyLjcgNi41IDkgOSAwIDAgMS0yLjcgNi43bC00OSA0OS0xMy4yLTEzLjMgNDIuNC00Mi4zTDE5MSAxMy4yek0xODIgNjkuNmwtMjAgMTguN0g3NGwyMC0xOC43em0tMjAtNDYuOCAyMCAxOC43SDk0TDc0IDIyLjh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTEuNyA0Ni44IDY0LjkgNjBsLTQyLjQgNDIuM0w2NSAxNDQuN2wtMTMuMiAxMy4yLTQ5LTQ5YTkgOSAwIDAgMS0yLjctNi42IDkgOSAwIDAgMSAyLjctNi42em0xMTAuMiA2OS42IDIwIDE4LjZIOTRsLTIwLTE4LjZ6TTIwNC4zIDBsNDkgNDlhOSA5IDAgMCAxIDIuNyA2LjUgOSA5IDAgMCAxLTIuNyA2LjdsLTQ5IDQ5LTEzLjItMTMuMyA0Mi40LTQyLjNMMTkxIDEzLjJ6TTE4MiA2OS42bC0yMCAxOC43SDc0bDIwLTE4Ljd6bS0yMC00Ni44IDIwIDE4LjdIOTRMNzQgMjIuOHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PurescriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Purescript. */
export function PurescriptLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Purescript", style, ...props }: PurescriptLogoProps) {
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

export default PurescriptLogo;
