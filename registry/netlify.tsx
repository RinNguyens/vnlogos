// Netlify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNiI+PHRpdGxlPm5ldGxpZnk8L3RpdGxlPjxwYXRoIGZpbGw9IiMwNWJkYmEiIGQ9Ik02OS4xOCAxODguMDg3aC0yLjQxNmwtMTIuMDY1LTEyLjA2NXYtMi40MTdsMTguNDQ0LTE4LjQ0NEg4NS45MmwxLjcwNCAxLjcwNHYxMi43Nzh6TTU0LjY5OSA1MS42Mjh2LTIuNDE3bDEyLjA2NS0xMi4wNjVoMi40MTdMODcuNjI1IDU1LjU5djEyLjc3OGwtMS43MDQgMS43MDRINzMuMTQzeiIvPjxwYXRoIGZpbGw9IiMwMTQ4NDciIGQ9Ik0xNjAuOTA2IDE0OS4xOThoLTE3LjU1MmwtMS40NjYtMS40NjZ2LTQxLjA4OWMwLTcuMzEtMi44NzMtMTIuOTc2LTExLjY4OS0xMy4xNzQtNC41MzctLjExOS05LjcyNyAwLTE1LjI3NC4yMThsLS44MzMuODUydjUzLjE3M2wtMS40NjYgMS40NjZIOTUuMDc0bC0xLjQ2Ni0xLjQ2NnYtNzAuMTlsMS40NjYtMS40NjdoMzkuNTAzYzE1LjM1NCAwIDI3Ljc5NSAxMi40NDEgMjcuNzk1IDI3Ljc5NXY0My44ODJ6Ii8+PHBhdGggZmlsbD0iIzA1YmRiYSIgZD0iTTcxLjY3NyAxMjIuODg5SDEuNDY2TDAgMTIxLjQyM1YxMDMuODNsMS40NjYtMS40NjZoNzAuMjFsMS40NjcgMS40NjZ2MTcuNTkzem0xODIuODU3IDBoLTcwLjIxMWwtMS40NjYtMS40NjZWMTAzLjgzbDEuNDY2LTEuNDY2aDcwLjIxMUwyNTYgMTAzLjgzdjE3LjU5M3pNMTE3Ljg3NiA1NC4xMjRWMS40NjZMMTE5LjM0MiAwaDE3LjU5M2wxLjQ2NiAxLjQ2NnY1Mi42NThsLTEuNDY2IDEuNDY2aC0xNy41OTN6bTAgMTY5LjY2M3YtNTIuNjU4bDEuNDY2LTEuNDY2aDE3LjU5M2wxLjQ2NiAxLjQ2NnY1Mi42NThsLTEuNDY2IDEuNDY1aC0xNy41OTN6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNiI+PHRpdGxlPm5ldGxpZnk8L3RpdGxlPjxwYXRoIGZpbGw9IiMwNWJkYmEiIGQ9Ik02OS4xOCAxODguMDg3aC0yLjQxNmwtMTIuMDY1LTEyLjA2NXYtMi40MTdsMTguNDQ0LTE4LjQ0NEg4NS45MmwxLjcwNCAxLjcwNHYxMi43Nzh6TTU0LjY5OSA1MS42Mjh2LTIuNDE3bDEyLjA2NS0xMi4wNjVoMi40MTdMODcuNjI1IDU1LjU5djEyLjc3OGwtMS43MDQgMS43MDRINzMuMTQzeiIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0xNjAuOTA2IDE0OS4xOThoLTE3LjU1MmwtMS40NjYtMS40NjZ2LTQxLjA4OWMwLTcuMzEtMi44NzMtMTIuOTc2LTExLjY4OS0xMy4xNzQtNC41MzctLjExOS05LjcyNyAwLTE1LjI3NC4yMThsLS44MzMuODUydjUzLjE3M2wtMS40NjYgMS40NjZIOTUuMDc0bC0xLjQ2Ni0xLjQ2NnYtNzAuMTlsMS40NjYtMS40NjdoMzkuNTAzYzE1LjM1NCAwIDI3Ljc5NSAxMi40NDEgMjcuNzk1IDI3Ljc5NXY0My44ODJ6Ii8+PHBhdGggZmlsbD0iIzA1YmRiYSIgZD0iTTcxLjY3NyAxMjIuODg5SDEuNDY2TDAgMTIxLjQyM1YxMDMuODNsMS40NjYtMS40NjZoNzAuMjFsMS40NjcgMS40NjZ2MTcuNTkzem0xODIuODU3IDBoLTcwLjIxMWwtMS40NjYtMS40NjZWMTAzLjgzbDEuNDY2LTEuNDY2aDcwLjIxMUwyNTYgMTAzLjgzdjE3LjU5M3pNMTE3Ljg3NiA1NC4xMjRWMS40NjZMMTE5LjM0MiAwaDE3LjU5M2wxLjQ2NiAxLjQ2NnY1Mi42NThsLTEuNDY2IDEuNDY2aC0xNy41OTN6bTAgMTY5LjY2M3YtNTIuNjU4bDEuNDY2LTEuNDY2aDE3LjU5M2wxLjQ2NiAxLjQ2NnY1Mi42NThsLTEuNDY2IDEuNDY1aC0xNy41OTN6Ii8+PC9zdmc+Cg==";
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
