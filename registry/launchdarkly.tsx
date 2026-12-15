// LaunchDarkly logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxhdW5jaERhcmtseTwvdGl0bGU+PHBhdGggZD0iTTEyOS45IDI1NS4zYTYgNiAwIDAgMS01LjEtMy4yIDUgNSAwIDAgMSAuNS01LjZsNjAtODIuNi0xMDUgNDNhNiA2IDAgMCAxLTIuMy40IDYgNiAwIDAgMS01LjQtNEE1LjQgNS40IDAgMCAxIDc1IDE5N2w5Mi40LTU0LjYtMTYyLjYtOS4zYTUuNiA1LjYgMCAwIDEgMC0xMS4xbDE2Mi43LTkuNEw3NSA1OC4yYTUuNCA1LjQgMCAwIDEtMi4zLTYuMiA2IDYgMCAwIDEgNS4zLTQgNSA1IDAgMCAxIDIuMy41bDEwNSA0My02MC04Mi42YTUgNSAwIDAgMS0uNS01LjcgNiA2IDAgMCAxIDUtMy4ycTIuNCAwIDQgMS43bDExOS41IDExOS41YTkgOSAwIDAgMSAwIDEyLjhMMTMzLjggMjUzLjdhNSA1IDAgMCAxLTQgMS42Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxhdW5jaERhcmtseTwvdGl0bGU+PHBhdGggZD0iTTEyOS44NyAyNTUuM2E1LjYgNS42IDAgMCAxLTUuMDgtMy4xNSA1LjQgNS40IDAgMCAxIC41LTUuNjRsNTkuOTktODIuNTgtMTA1LjAyIDQyLjlhNiA2IDAgMCAxLTIuMjYuNDggNS42IDUuNiAwIDAgMS01LjM4LTQuMDYgNS40IDUuNCAwIDAgMSAyLjMxLTYuMTdsOTIuMzctNTQuNTQtMTYyLjY0LTkuMzZhNS42NCA1LjY0IDAgMCAxIDAtMTEuMWwxNjIuNzItOS4zNC05Mi40LTU0LjU0YTUuNCA1LjQgMCAwIDEtMi4zLTYuMTcgNS42IDUuNiAwIDAgMSA1LjM1LTQuMDYgNSA1IDAgMCAxIDIuMjYuNWwxMDUuMDQgNDIuOTYtNTkuOTgtODIuNTVhNS40IDUuNCAwIDAgMS0uNS01LjY0QTUuNiA1LjYgMCAwIDEgMTI5Ljg5IDBjMS40OC4wMSAyLjkuNjIgMy45MiAxLjdsMTE5LjU0IDExOS41YTkuMSA5LjEgMCAwIDEgMCAxMi44MmwtMTE5LjYgMTE5LjY1YTUuNCA1LjQgMCAwIDEtMy44OSAxLjY0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48dGl0bGU+TGF1bmNoRGFya2x5PC90aXRsZT48cGF0aCBkPSJNMTI5LjkgMjU1LjNhNiA2IDAgMCAxLTUuMS0zLjIgNSA1IDAgMCAxIC41LTUuNmw2MC04Mi42LTEwNSA0M2E2IDYgMCAwIDEtMi4zLjQgNiA2IDAgMCAxLTUuNC00QTUuNCA1LjQgMCAwIDEgNzUgMTk3bDkyLjQtNTQuNi0xNjIuNi05LjNhNS42IDUuNiAwIDAgMSAwLTExLjFsMTYyLjctOS40TDc1IDU4LjJhNS40IDUuNCAwIDAgMS0yLjMtNi4yIDYgNiAwIDAgMSA1LjMtNCA1IDUgMCAwIDEgMi4zLjVsMTA1IDQzLTYwLTgyLjZhNSA1IDAgMCAxLS41LTUuNyA2IDYgMCAwIDEgNS0zLjJxMi40IDAgNCAxLjdsMTE5LjUgMTE5LjVhOSA5IDAgMCAxIDAgMTIuOEwxMzMuOCAyNTMuN2E1IDUgMCAwIDEtNCAxLjYiLz48L3N2Zz4K\") center / contain no-repeat";

export type LaunchdarklyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LaunchDarkly. */
export function LaunchdarklyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LaunchDarkly", style, ...props }: LaunchdarklyLogoProps) {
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

export default LaunchdarklyLogo;
