// Penpot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzOSI+PHRpdGxlPnBlbnBvdDwvdGl0bGU+PHBhdGggZD0iTTE1My43MSA1MC4wNzggMTg5LjI2OCAwbDM1LjU1OCA1MC4wNzh2MjguMjc5bDMwLjk0OCAxNC43MjEuMjI3LS4xMDd2MTg0LjY4MWwtMTIwLjYyOCA1Ni45OUwxMjggMzM4LjEybC03LjM3MS0zLjQ4TDAgMjc3LjY1M1Y5Mi45NzJsLjI3OS4xMyAzMC45NC0xNC43MTZWNTAuMDc4TDY2Ljc3NCAwbDM1LjM5MyA0OS44NDggMjUuNjctMzYuMTYgMjUuODc0IDM2LjQ0ek0xNC43NDIgMTE2LjI0djE1Mi4wNzNsMTA1Ljg4OCA1MC4wMjFWMTY2LjI2MnptMjI2LjUxNiAwLTEwNS44ODUgNTAuMDIxdjE1Mi4wNzNsMTA1Ljg4NS01MC4wMnptLTg5LjU3NS00NC4zMzRoLTE4LjkxNHY3OS4yODNsMTguOTE0LTguOTM3em0tMjguNjc1IDBoLTE5LjAxMnY3MC4xOTFsMTkuMDEyIDguOTgzek05MC42MiA1OC4yMThINzEuNzAzdjY4LjYyNmwxOC45MTcgOC45MzV6bTkzLjgxNiAwaC0xOS4wMXY3Ny41NGwxOS4wMS04Ljk4em0tMTIyLjQ5NCAwSDQyLjkzdjU1LjAzNGwxOS4wMSA4Ljk4MnptMTUxLjE2OCAwaC0xOC45MTV2NjMuOTQ4bDE4LjkxNS04LjkzNnpNMzEuMjE5IDkyLjk3bC0xNi43MzUgNi44NDIgMTYuNzM1IDcuOTA3em0xOTMuNjAyLS4wMjV2MTQuNzVsMTYuNzM5LTcuOTA2ek0xMzQuMTI4IDQyLjc4bC0xMi43NC4yMjYtMTMuNTkgMTkuMTRoNDAuMDgyek03My4wNjQgMjkuMDlsLTEyLjc0LjIyNy0xMy41OTIgMTkuMTRoNDAuMDg1em0xMjIuNDkxIDAtMTIuNzQxLjIyNy0xMy41OSAxOS4xNGg0MC4wODd6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzOSI+PHRpdGxlPnBlbnBvdDwvdGl0bGU+PHBhdGggZD0iTTE1My43MSA1MC4wNzggMTg5LjI2OCAwbDM1LjU1OCA1MC4wNzh2MjguMjc5bDMwLjk0OCAxNC43MjEuMjI3LS4xMDd2MTg0LjY4MWwtMTIwLjYyOCA1Ni45OUwxMjggMzM4LjEybC03LjM3MS0zLjQ4TDAgMjc3LjY1M1Y5Mi45NzJsLjI3OS4xMyAzMC45NC0xNC43MTZWNTAuMDc4TDY2Ljc3NCAwbDM1LjM5MyA0OS44NDggMjUuNjctMzYuMTYgMjUuODc0IDM2LjQ0ek0xNC43NDIgMTE2LjI0djE1Mi4wNzNsMTA1Ljg4OCA1MC4wMjFWMTY2LjI2MnptMjI2LjUxNiAwLTEwNS44ODUgNTAuMDIxdjE1Mi4wNzNsMTA1Ljg4NS01MC4wMnptLTg5LjU3NS00NC4zMzRoLTE4LjkxNHY3OS4yODNsMTguOTE0LTguOTM3em0tMjguNjc1IDBoLTE5LjAxMnY3MC4xOTFsMTkuMDEyIDguOTgzek05MC42MiA1OC4yMThINzEuNzAzdjY4LjYyNmwxOC45MTcgOC45MzV6bTkzLjgxNiAwaC0xOS4wMXY3Ny41NGwxOS4wMS04Ljk4em0tMTIyLjQ5NCAwSDQyLjkzdjU1LjAzNGwxOS4wMSA4Ljk4MnptMTUxLjE2OCAwaC0xOC45MTV2NjMuOTQ4bDE4LjkxNS04LjkzNnpNMzEuMjE5IDkyLjk3bC0xNi43MzUgNi44NDIgMTYuNzM1IDcuOTA3em0xOTMuNjAyLS4wMjV2MTQuNzVsMTYuNzM5LTcuOTA2ek0xMzQuMTI4IDQyLjc4bC0xMi43NC4yMjYtMTMuNTkgMTkuMTRoNDAuMDgyek03My4wNjQgMjkuMDlsLTEyLjc0LjIyNy0xMy41OTIgMTkuMTRoNDAuMDg1em0xMjIuNDkxIDAtMTIuNzQxLjIyNy0xMy41OSAxOS4xNGg0MC4wODd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy42NTQgMCA1LjEzIDMuNTU0djIuMDFMMi45MzQgNi42MDhsLS4wMi0uMDA5djEzLjEwOWw4LjU2MyA0LjA0NUwxMiAyNGwuNTIzLS4yNDcgOC41NjMtNC4wNDVWNi42bC0uMDE3LjAwOC0yLjE5Ni0xLjA0NVYzLjU1NWwtLjA3Ny0uMTA4TDE2LjM0OS4wMDFsLTIuNTI0IDMuNTU0di4wMDRMMTEuOTg5Ljk3M2wtMS44MjMgMi41NjYtLjA2NS0uMDkxem0uNDQ3IDIuMDY1Ljk3NiAxLjM3NEg2LjIzMmwuOTY0LTEuMzU4em04LjY5NCAwIC45NzYgMS4zNzRoLTIuODQ1bC45NjUtMS4zNTh6bS00LjM2Ljk3MS45NzYgMS4zNzVoLTIuODQ1bC45NjUtMS4zNTl6TTUuOTYyIDQuMTMyaDEuMzV2NC41NDRsLTEuMzUtLjYzOFptMi4wNDIgMGgxLjM0M3Y1LjUwNmwtMS4zNDMtLjYzNXptNi42NTIgMGgxLjM1VjlsLTEuMzUuNjM3em0yLjA0MiAwaDEuMzQzdjMuOTA1bC0xLjM0My42MzR6bS02LjQwMi45NzJoMS4zNXY1LjYybC0xLjM1LS42Mzh6bTIuMDQyIDBoMS4zNDN2NC45OTNsLTEuMzQzLjYzNHptNi41MzQgMS40OTMgMS4xODguNDg2LTEuMTg4LjU2MXpNNS4xMyA2LjZ2MS4wNDdsLTEuMTg3LS41NjFaTTMuOTYgOC4yNTFsNy41MTcgMy41NXYxMC43OTVsLTcuNTE2LTMuNTV6bTE2LjA4IDB2MTAuNzk0bC03LjUxNyAzLjU1VjExLjgwMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PenpotLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Penpot, brand colour #000000. */
export function PenpotLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Penpot", style, ...props }: PenpotLogoProps) {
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

export default PenpotLogo;
