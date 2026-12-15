// MCP logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NSI+PHRpdGxlPk1DUCAtIE1vZGVsIENvbnRleHQgUHJvdG9jb2w8L3RpdGxlPjxwYXRoIGQ9Ik0xODQuOTEgMTQuNWE0OS40IDQ5LjQgMCAwIDEgMTQgNDIgNDkuNCA0OS40IDAgMCAxIDQyLjAxIDE0bC41OC41OWE0OS41IDQ5LjUgMCAwIDEgMCA3MEwxNDAuMiAyNDIuNGEzLjMgMy4zIDAgMCAwIDAgNC42N2wyMC44IDIwLjhhOS45IDkuOSAwIDAgMS0xNCAxNGwtMjAuOC0yMC44YTIzLjEgMjMuMSAwIDAgMSAwLTMyLjY3bDEwMS4zLTEwMS4zYTI5LjcgMjkuNyAwIDAgMCAwLTQybC0uNTgtLjU5YTI5LjcgMjkuNyAwIDAgMC00MS41Ny0uNDNsLS40NC40My04NC41OSA4NC42YTkuOSA5LjkgMCAxIDEtMTQtMTRsODQuNi04NC42YTI5LjcgMjkuNyAwIDEgMC00Mi4wMS00MmwtMTEyIDExMmE5LjkgOS45IDAgMCAxLTE0LjAxLTE0bDExMi0xMTJhNDkuNSA0OS41IDAgMCAxIDcwLjAxIDBtLTI4IDI4YTkuOSA5LjkgMCAwIDEgMCAxNGwtODIuODQgODIuODRhMjkuNyAyOS43IDAgMSAwIDQyIDQybDgyLjg1LTgyLjgzYTkuOSA5LjkgMCAxIDEgMTQgMTRsLTgyLjg0IDgyLjg0YTQ5LjUgNDkuNSAwIDAgMS03MC4wMS03MGw4Mi44NC04Mi44NWE5LjkgOS45IDAgMCAxIDE0IDAiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NSI+PHRpdGxlPk1DUCAtIE1vZGVsIENvbnRleHQgUHJvdG9jb2w8L3RpdGxlPjxwYXRoIGQ9Ik0xODQuOTEgMTQuNWE0OS40IDQ5LjQgMCAwIDEgMTQgNDIgNDkuNCA0OS40IDAgMCAxIDQyLjAxIDE0bC41OC41OWE0OS41IDQ5LjUgMCAwIDEgMCA3MEwxNDAuMiAyNDIuNGEzLjMgMy4zIDAgMCAwIDAgNC42N2wyMC44IDIwLjhhOS45IDkuOSAwIDAgMS0xNCAxNGwtMjAuOC0yMC44YTIzLjEgMjMuMSAwIDAgMSAwLTMyLjY3bDEwMS4zLTEwMS4zYTI5LjcgMjkuNyAwIDAgMCAwLTQybC0uNTgtLjU5YTI5LjcgMjkuNyAwIDAgMC00MS41Ny0uNDNsLS40NC40My04NC41OSA4NC42YTkuOSA5LjkgMCAxIDEtMTQtMTRsODQuNi04NC42YTI5LjcgMjkuNyAwIDEgMC00Mi4wMS00MmwtMTEyIDExMmE5LjkgOS45IDAgMCAxLTE0LjAxLTE0bDExMi0xMTJhNDkuNSA0OS41IDAgMCAxIDcwLjAxIDBtLTI4IDI4YTkuOSA5LjkgMCAwIDEgMCAxNGwtODIuODQgODIuODRhMjkuNyAyOS43IDAgMSAwIDQyIDQybDgyLjg1LTgyLjgzYTkuOSA5LjkgMCAxIDEgMTQgMTRsLTgyLjg0IDgyLjg0YTQ5LjUgNDkuNSAwIDAgMS03MC4wMS03MGw4Mi44NC04Mi44NWE5LjkgOS45IDAgMCAxIDE0IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjg1Ij48dGl0bGU+TUNQIC0gTW9kZWwgQ29udGV4dCBQcm90b2NvbDwvdGl0bGU+PHBhdGggZD0iTTE4NC45MSAxNC41YTQ5LjQgNDkuNCAwIDAgMSAxNCA0MiA0OS40IDQ5LjQgMCAwIDEgNDIuMDEgMTRsLjU4LjU5YTQ5LjUgNDkuNSAwIDAgMSAwIDcwTDE0MC4yIDI0Mi40YTMuMyAzLjMgMCAwIDAgMCA0LjY3bDIwLjggMjAuOGE5LjkgOS45IDAgMCAxLTE0IDE0bC0yMC44LTIwLjhhMjMuMSAyMy4xIDAgMCAxIDAtMzIuNjdsMTAxLjMtMTAxLjNhMjkuNyAyOS43IDAgMCAwIDAtNDJsLS41OC0uNTlhMjkuNyAyOS43IDAgMCAwLTQxLjU3LS40M2wtLjQ0LjQzLTg0LjU5IDg0LjZhOS45IDkuOSAwIDEgMS0xNC0xNGw4NC42LTg0LjZhMjkuNyAyOS43IDAgMSAwLTQyLjAxLTQybC0xMTIgMTEyYTkuOSA5LjkgMCAwIDEtMTQuMDEtMTRsMTEyLTExMmE0OS41IDQ5LjUgMCAwIDEgNzAuMDEgMG0tMjggMjhhOS45IDkuOSAwIDAgMSAwIDE0bC04Mi44NCA4Mi44NGEyOS43IDI5LjcgMCAxIDAgNDIgNDJsODIuODUtODIuODNhOS45IDkuOSAwIDEgMSAxNCAxNGwtODIuODQgODIuODRhNDkuNSA0OS41IDAgMCAxLTcwLjAxLTcwbDgyLjg0LTgyLjg1YTkuOSA5LjkgMCAwIDEgMTQgMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type McpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MCP. */
export function McpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MCP", style, ...props }: McpLogoProps) {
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

export default McpLogo;
