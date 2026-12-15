// Zulip logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ6dWxpcC1hIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjRhZGZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjN2I3MWZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCN6dWxpcC1hKSIgZD0iTTEyOCAwYTEyOCAxMjggMCAxIDEgMCAyNTYgMTI4IDEyOCAwIDAgMSAwLTI1Nm0tNi4zIDExOC4yLTQ2IDQxQTIxIDIxIDAgMCAwIDY4IDE3NmMwIDExLjIgOC4yIDIwLjUgMTguMyAyMC41aDg2LjNjMTAuMSAwIDE4LjQtOS4zIDE4LjQtMjAuNSAwLTExLjMtOC4zLTIwLjUtMTguNC0yMC41aC02NS4zYy0xIDAtMS42LTEuMi0xLjEtMi4xbDE2LjgtMzMuN2MuNi0xLS41LTIuMi0xLjMtMS41bTUwLjktNTguOEg4Ni4zYy0xMCAwLTE4LjMgOS4yLTE4LjMgMjAuNSAwIDExLjIgOC4yIDIwLjUgMTguMyAyMC41aDY1LjNjMSAwIDEuNiAxLjEgMS4xIDJMMTM2IDEzNi4zYy0uNiAxIC41IDIuMSAxLjQgMS40bDQ1LjgtNDFBMjEgMjEgMCAwIDAgMTkxIDgwYzAtMTEuMy04LjMtMjAuNS0xOC40LTIwLjUiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNzcgMy41OWMwIDEuMi0uNTUgMi4yOC0xLjM3IDIuOTNsLTguMDQgNy4xOGMtLjE1LjEyLS4zNC0uMDgtLjIzLS4yNWwyLjk0LTUuOWMuMDktLjE3LS4wMi0uMzctLjE5LS4zN0g0LjQ1Yy0xLjc3IDAtMy4yMi0xLjYyLTMuMjItMy42QzEuMjMgMS42MyAyLjY4IDAgNC40NSAwaDE1LjFjMS43NyAwIDMuMjIgMS42MSAzLjIyIDMuNTlNNC40NSAyNGgxNS4xYzEuNzcgMCAzLjIyLTEuNjIgMy4yMi0zLjU5cy0xLjQ1LTMuNTktMy4yMi0zLjU5SDguMTJjLS4xNyAwLS4yOC0uMi0uMi0uMzdsMi45NS01LjljLjExLS4xNy0uMDgtLjM4LS4yMy0uMjVMMi42IDE3LjQ4YTMuNyAzLjcgMCAwIDAtMS4zNyAyLjkzYzAgMS45NyAxLjQ1IDMuNTkgMy4yMiAzLjU5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ZulipLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zulip, brand colour #6492FE. */
export function ZulipLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zulip", style, ...props }: ZulipLogoProps) {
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

export default ZulipLogo;
