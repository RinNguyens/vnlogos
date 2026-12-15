// Airtable logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxNSI+PHBhdGggZmlsbD0iI2ZmYmYwMCIgZD0ibTExNC4yNiAyLjctOTUuNCAzOS40OGE2LjQgNi40IDAgMCAwIC4wOSAxMS44NGw5NS44IDM4YTM1LjUgMzUuNSAwIDAgMCAyNi4yIDBsOTUuOC0zOGE2LjM5IDYuMzkgMCAwIDAgLjA5LTExLjg0TDE0MS40NCAyLjdhMzUuNiAzNS42IDAgMCAwLTI3LjE4IDAiLz48cGF0aCBmaWxsPSIjMjZiNWY4IiBkPSJNMTM2LjM1IDExMi43NnY5NC45YTYuNCA2LjQgMCAwIDAgOC43NSA1Ljk0bDEwNi43NC00MS40M2E2LjQgNi40IDAgMCAwIDQuMDQtNS45NHYtOTQuOWE2LjQgNi40IDAgMCAwLTguNzUtNS45NWwtMTA2Ljc1IDQxLjQ0YTYuNCA2LjQgMCAwIDAtNC4wMyA1Ljk0Ii8+PHBhdGggZmlsbD0iI2VkMzA0OSIgZD0ibTExMS40MiAxMTcuNjUtMzEuNjggMTUuMy0zLjIxIDEuNTYtNjYuODggMzIuMDRDNS40MSAxNjguNTkgMCAxNjUuNSAwIDE2MC43OVY3MS43MmMwLTEuNy44Ny0zLjE3IDIuMDUtNC4yOGE3IDcgMCAwIDEgMS42MS0xLjIyIDYuOCA2LjggMCAwIDEgNS44Mi0uNDRsMTAxLjQxIDQwLjE4YzUuMTYgMi4wNCA1LjU2IDkuMjYuNTMgMTEuNyIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjI1IiBkPSJtMTExLjQyIDExNy42NS0zMS42OCAxNS4zLTc3LjctNjUuNTFhNyA3IDAgMCAxIDEuNjItMS4yMSA2LjggNi44IDAgMCAxIDUuODItLjQ1bDEwMS40IDQwLjE4YzUuMTYgMi4wNCA1LjU3IDkuMjcuNTQgMTEuNyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxNSI+PHBhdGggZmlsbD0iI2ZmYmYwMCIgZD0ibTExNC4yNiAyLjctOTUuNCAzOS40OGE2LjQgNi40IDAgMCAwIC4wOSAxMS44NGw5NS44IDM4YTM1LjUgMzUuNSAwIDAgMCAyNi4yIDBsOTUuOC0zOGE2LjM5IDYuMzkgMCAwIDAgLjA5LTExLjg0TDE0MS40NCAyLjdhMzUuNiAzNS42IDAgMCAwLTI3LjE4IDAiLz48cGF0aCBmaWxsPSIjMjZiNWY4IiBkPSJNMTM2LjM1IDExMi43NnY5NC45YTYuNCA2LjQgMCAwIDAgOC43NSA1Ljk0bDEwNi43NC00MS40M2E2LjQgNi40IDAgMCAwIDQuMDQtNS45NHYtOTQuOWE2LjQgNi40IDAgMCAwLTguNzUtNS45NWwtMTA2Ljc1IDQxLjQ0YTYuNCA2LjQgMCAwIDAtNC4wMyA1Ljk0Ii8+PHBhdGggZmlsbD0iI2VkMzA0OSIgZD0ibTExMS40MiAxMTcuNjUtMzEuNjggMTUuMy0zLjIxIDEuNTYtNjYuODggMzIuMDRDNS40MSAxNjguNTkgMCAxNjUuNSAwIDE2MC43OVY3MS43MmMwLTEuNy44Ny0zLjE3IDIuMDUtNC4yOGE3IDcgMCAwIDEgMS42MS0xLjIyIDYuOCA2LjggMCAwIDEgNS44Mi0uNDRsMTAxLjQxIDQwLjE4YzUuMTYgMi4wNCA1LjU2IDkuMjYuNTMgMTEuNyIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjI1IiBkPSJtMTExLjQyIDExNy42NS0zMS42OCAxNS4zLTc3LjctNjUuNTFhNyA3IDAgMCAxIDEuNjItMS4yMSA2LjggNi44IDAgMCAxIDUuODItLjQ1bDEwMS40IDQwLjE4YzUuMTYgMi4wNCA1LjU3IDkuMjcuNTQgMTEuNyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMS45N3EtLjY3IDAtMS4yOS4yNWwtOC45MyAzLjdjLS41LjItLjUuOS4wMSAxLjExbDguOTggMy41NmEzLjMgMy4zIDAgMCAwIDIuNDYgMGw4Ljk4LTMuNTZjLjUtLjIuNS0uOS4wMS0xLjExbC04Ljk2LTMuN0EzIDMgMCAwIDAgMTIgMS45N20xMS40IDYuMDktLjIyLjA0LTEwLjAxIDMuODhhLjYuNiAwIDAgMC0uMzguNTZ2OC45YS42LjYgMCAwIDAgLjgyLjU1bDEwLjAxLTMuODlhLjYuNiAwIDAgMCAuMzgtLjU1di04LjlhLjYuNiAwIDAgMC0uNi0uNnpNLjY4IDguMWEuNi42IDAgMCAwLS40OC4xOXEtLjE4LjE2LS4yLjR2OC4zNmMwIC40NC41Mi43My45LjU0bDYuMjgtMy4wMS4zLS4xNUwxMC40NiAxM2MuNDctLjIyLjQzLS45MS0uMDYtMS4xTC45IDguMTR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AirtableLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Airtable, brand colour #18BFFF. */
export function AirtableLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Airtable", style, ...props }: AirtableLogoProps) {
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

export default AirtableLogo;
