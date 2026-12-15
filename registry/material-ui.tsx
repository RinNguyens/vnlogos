// Material UI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPk1hdGVyaWFsIFVJPC90aXRsZT48cGF0aCBmaWxsPSIjMDA3ZmZmIiBkPSJNMjE1Ljc3IDE1MS4xYTcuMSA3LjEgMCAwIDAgMy41Ny02LjE0bC4xMy00MS4xNWE3LjEgNy4xIDAgMCAxIDMuNTctNi4xNGwyMi4zLTEyLjgyQTcuMTEgNy4xMSAwIDAgMSAyNTYgOTEuMDJ2NzQuODFhNy4xIDcuMSAwIDAgMS0zLjU3IDYuMTdsLTg0LjE5IDQ4LjM2YTcuMSA3LjEgMCAwIDEtNy4wNyAwTDk1LjEgMTgyLjU3YTcuMSA3LjEgMCAwIDEtMy41OC02LjE3di0zNy43MnEuMDEtLjA4LjA5LS4wNS4wNi4wMy4wOC0uMDV2LS4wNXEwLS4wNC4wNS0uMDdsNTQuNDEtMzEuMjZjLjA1LS4wMy4wMy0uMS0uMDMtLjFsLS4wNS0uMDYuMS0zNi45OWE3LjExIDcuMTEgMCAwIDAtMTAuNjYtNi4xOUw5NS4wNiA4Ny4xOGE3LjEgNy4xIDAgMCAxLTcuMSAwTDQ3LjQgNjMuODFhNy4xMSA3LjExIDAgMCAwLTEwLjY2IDYuMTZ2NjYuODRBNy4xIDcuMSAwIDAgMSAyNi4xIDE0M0wzLjU4IDEzMC4xMkE3LjEgNy4xIDAgMCAxIDAgMTIzLjkzTC4yIDcuMUE3LjEgNy4xIDAgMCAxIDEwLjg1Ljk0bDc3LjEyIDQ0LjI5YTcuMSA3LjEgMCAwIDAgNy4wOSAwbDc3LjEtNDQuM2E3LjExIDcuMTEgMCAwIDEgMTAuNjUgNi4xOHYxMTYuODZhNy4xIDcuMSAwIDAgMS0zLjU2IDYuMTdsLTQwLjM4IDIzLjI1YTcuMTEgNy4xMSAwIDAgMCAuMDMgMTIuMzRsMjIuMjcgMTIuNjhhNy4xIDcuMSAwIDAgMCA3LjA2LS4wMXptNC42Ny0xMDQuODNhNy4xMSA3LjExIDAgMCAwIDEwLjc3IDYuMWwyMS4zMy0xMi44YTcuMSA3LjEgMCAwIDAgMy40Ni02LjFWNy40YTcuMTEgNy4xMSAwIDAgMC0xMC43Ny02LjA5TDIyMy45IDE0LjFhNy4xIDcuMSAwIDAgMC0zLjQ2IDYuMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMjMgMTUuOGExIDEgMCAwIDAgLjI0LS4yNSAxIDEgMCAwIDAgLjEtLjMzdi0zLjg2YTEgMSAwIDAgMSAuMS0uMzMgMSAxIDAgMCAxIC4yNC0uMjVMMjMgOS41OGExIDEgMCAwIDEgLjMzLS4wOSAxIDEgMCAwIDEgLjM0LjEgMSAxIDAgMCAxIC4yNC4yNCAxIDEgMCAwIDEgLjA5LjMzdjcuMDFhLjcuNyAwIDAgMS0uMzQuNThsLTcuODkgNC41M2EuNy43IDAgMCAxLS42NiAwbC02LjItMy41NGExIDEgMCAwIDEtLjI0LS4yNCAxIDEgMCAwIDEtLjEtLjM0di0zLjUzaC4wMnYtLjAybDUuMTEtMi45M1Y4LjE5YS43LjcgMCAwIDAtLjMzLS41OC43LjcgMCAwIDAtLjY3IDBMOC45MSA5LjhhLjcuNyAwIDAgMS0uNjYgMGwtMy44LTIuMmEuNjcuNjcgMCAwIDAtMSAuNTl2Ni4yNmEuNy43IDAgMCAxLS4zNC41OCAxIDEgMCAwIDEtLjMzLjA5IDEgMSAwIDAgMS0uMzMtLjA5bC0yLjExLTEuMmExIDEgMCAwIDEtLjI1LS4yNSAxIDEgMCAwIDEtLjA5LS4zNEwuMDIgMi4zYS42Ny42NyAwIDAgMSAxLS41OGw3LjIzIDQuMTZhLjcuNyAwIDAgMCAuNjYgMGw3LjIzLTQuMTVhMSAxIDAgMCAxIC4zMy0uMSAxIDEgMCAwIDEgLjM0LjEgMSAxIDAgMCAxIC4yNC4yNCAxIDEgMCAwIDEgLjA5LjMzdjEwLjk2cTAgLjE4LS4xLjMzYTEgMSAwIDAgMS0uMjQuMjVMMTMuMDIgMTZhMSAxIDAgMCAwLS4yNS4yNCAxIDEgMCAwIDAtLjA5LjM0IDEgMSAwIDAgMCAuMS4zMyAxIDEgMCAwIDAgLjI0LjI0bDIuMDkgMS4yYTEgMSAwIDAgMCAuMzMuMDggMSAxIDAgMCAwIC4zMy0uMDl6bS40NC05Ljg0YTEgMSAwIDAgMCAuMDkuMzQgMSAxIDAgMCAwIC4yNC4yNC43LjcgMCAwIDAgLjY3IDBsMi0xLjJhMSAxIDAgMCAwIC4yNC0uMjUgMSAxIDAgMCAwIC4wOS0uMzNWMi4zMmExIDEgMCAwIDAtLjEtLjMzLjcuNyAwIDAgMC0uNTctLjM0IDEgMSAwIDAgMC0uMzQuMWwtMiAxLjJhMSAxIDAgMCAwLS4yNC4yNCAxIDEgMCAwIDAtLjA4LjMzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MaterialUiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Material UI, brand colour #007FFF. */
export function MaterialUiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Material UI", style, ...props }: MaterialUiLogoProps) {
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
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default MaterialUiLogo;
