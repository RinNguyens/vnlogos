// Netlify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNiI+PHRpdGxlPm5ldGxpZnk8L3RpdGxlPjxwYXRoIGZpbGw9IiMwNWJkYmEiIGQ9Ik02OS4xOCAxODguMDloLTIuNDJMNTQuNyAxNzYuMDJ2LTIuNDJsMTguNDQtMTguNDRoMTIuNzhsMS43IDEuN3YxMi43OHpNNTQuNyA1MS42M1Y0OS4ybDEyLjA2LTEyLjA2aDIuNDJsMTguNDQgMTguNDR2MTIuNzhsLTEuNyAxLjdINzMuMTR6Ii8+PHBhdGggZmlsbD0iIzAxNDg0NyIgZD0iTTE2MC45IDE0OS4yaC0xNy41NWwtMS40Ni0xLjQ3di00MS4wOWMwLTcuMy0yLjg3LTEyLjk3LTExLjctMTMuMTctNC41My0uMTItOS43MiAwLTE1LjI2LjIybC0uODQuODV2NTMuMTdsLTEuNDYgMS40N0g5NS4wN2wtMS40Ni0xLjQ3Vjc3LjUybDEuNDYtMS40N2gzOS41YTI3LjggMjcuOCAwIDAgMSAyNy44IDI3Ljh2NDMuODh6Ii8+PHBhdGggZmlsbD0iIzA1YmRiYSIgZD0iTTcxLjY4IDEyMi44OUgxLjQ3TDAgMTIxLjQydi0xNy41OWwxLjQ3LTEuNDdoNzAuMmwxLjQ3IDEuNDd2MTcuNnptMTgyLjg1IDBoLTcwLjJsLTEuNDctMS40N3YtMTcuNTlsMS40Ni0xLjQ3aDcwLjIxbDEuNDcgMS40N3YxNy42ek0xMTcuODggNTQuMTJWMS40N0wxMTkuMzQgMGgxNy42bDEuNDYgMS40N3Y1Mi42NWwtMS40NiAxLjQ3aC0xNy42em0wIDE2OS42N3YtNTIuNjZsMS40Ni0xLjQ3aDE3LjZsMS40NiAxLjQ3djUyLjY2bC0xLjQ2IDEuNDZoLTE3LjZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNiI+PHRpdGxlPm5ldGxpZnk8L3RpdGxlPjxwYXRoIGZpbGw9IiMwNWJkYmEiIGQ9Ik02OS4xOCAxODguMDloLTIuNDJMNTQuNyAxNzYuMDJ2LTIuNDJsMTguNDQtMTguNDRoMTIuNzhsMS43IDEuN3YxMi43OHpNNTQuNyA1MS42M1Y0OS4ybDEyLjA2LTEyLjA2aDIuNDJsMTguNDQgMTguNDR2MTIuNzhsLTEuNyAxLjdINzMuMTR6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE2MC45IDE0OS4yaC0xNy41NWwtMS40Ni0xLjQ3di00MS4wOWMwLTcuMy0yLjg3LTEyLjk3LTExLjctMTMuMTctNC41My0uMTItOS43MiAwLTE1LjI2LjIybC0uODQuODV2NTMuMTdsLTEuNDYgMS40N0g5NS4wN2wtMS40Ni0xLjQ3Vjc3LjUybDEuNDYtMS40N2gzOS41YTI3LjggMjcuOCAwIDAgMSAyNy44IDI3Ljh2NDMuODh6Ii8+PHBhdGggZmlsbD0iIzA1YmRiYSIgZD0iTTcxLjY4IDEyMi44OUgxLjQ3TDAgMTIxLjQydi0xNy41OWwxLjQ3LTEuNDdoNzAuMmwxLjQ3IDEuNDd2MTcuNnptMTgyLjg1IDBoLTcwLjJsLTEuNDctMS40N3YtMTcuNTlsMS40Ni0xLjQ3aDcwLjIxbDEuNDcgMS40N3YxNy42ek0xMTcuODggNTQuMTJWMS40N0wxMTkuMzQgMGgxNy42bDEuNDYgMS40N3Y1Mi42NWwtMS40NiAxLjQ3aC0xNy42em0wIDE2OS42N3YtNTIuNjZsMS40Ni0xLjQ3aDE3LjZsMS40NiAxLjQ3djUyLjY2bC0xLjQ2IDEuNDZoLTE3LjZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi40OSAxOS4wNGgtLjIzTDUuMTMgMTcuOXYtLjIzbDEuNzMtMS43MWgxLjJsLjE1LjE1djEuMkw2LjUgMTkuMDRaTTUuMTMgNi4zMVY2LjFsMS4xMy0xLjEzaC4yM0w4LjIgNi42OHYxLjJsLS4xNS4xNWgtMS4yem05Ljk2IDkuMDloLTEuNjVsLS4xNC0uMTN2LTMuODNjMC0uNjgtLjI3LTEuMi0xLjEtMS4yMy0uNDIgMC0uOSAwLTEuNDMuMDJsLS4wNy4wOHY0Ljk2bC0uMTQuMTRIOC45bC0uMTMtLjE0VjguNzNsLjEzLS4xNGgzLjdhMi42IDIuNiAwIDAgMSAyLjYxIDIuNnY0LjA4bC0uMTMuMTRabS04LjM3LTIuNDRILjE0TDAgMTIuODJ2LTEuNjRsLjE0LS4xNGg2LjU4bC4xNC4xNHYxLjY0em0xNy4xNCAwaC02LjU4bC0uMTQtLjE0di0xLjY0bC4xNC0uMTRoNi41OGwuMTQuMTR2MS42NHpNMTEuMDUgNi41NVYxLjY0bC4xNC0uMTRoMS42NWwuMTQuMTR2NC45bC0uMTQuMTRoLTEuNjV6bTAgMTUuODF2LTQuOWwuMTQtLjE0aDEuNjVsLjE0LjEzdjQuOTFsLS4xNC4xNGgtMS42NXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type NetlifyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Netlify, brand colour #00C7B7. */
export function NetlifyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Netlify", style, ...props }: NetlifyLogoProps) {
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

export default NetlifyLogo;
