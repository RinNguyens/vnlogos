// Zulip logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ6dWxpcC1hIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjRhZGZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjN2I3MWZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCN6dWxpcC1hKSIgZD0iTTEyOCAwYzcwLjY5MiAwIDEyOCA1Ny4zMDggMTI4IDEyOHMtNTcuMzA4IDEyOC0xMjggMTI4UzAgMTk4LjY5MiAwIDEyOCA1Ny4zMDggMCAxMjggMG0tNi4zMiAxMTguMjIyLTQ1Ljg5MiA0MC45NzljLTQuNzI4IDMuNzItNy44MyA5Ljg2LTcuODMgMTYuNzY2IDAgMTEuMjc5IDguMjc0IDIwLjUwOCAxOC4zODYgMjAuNTA4aDg2LjI0N2MxMC4xMTIgMCAxOC4zODYtOS4yMyAxOC4zODYtMjAuNTA4IDAtMTEuMjgtOC4yNzQtMjAuNTA3LTE4LjM4Ni0yMC41MDdIMTA3LjNjLS45NjggMC0xLjU4LTEuMTYtMS4xMDgtMi4xMDRsMTYuODMzLTMzLjcwM2MuNjE1LS45ODMtLjQ5My0yLjE2MS0xLjM0NS0xLjQzbTUwLjkxLTU4Ljg2SDg2LjM0NWMtMTAuMTEyIDAtMTguMzg2IDkuMjI3LTE4LjM4NiAyMC41MDggMCAxMS4yNzkgOC4yNzQgMjAuNTA4IDE4LjM4NiAyMC41MDhoNjUuMjkyYy45NjggMCAxLjU4IDEuMTYgMS4xMDggMi4xMDNsLTE2LjgzNCAzMy43MDRjLS42MTUuOTgzLjQ5NCAyLjE2MSAxLjM0NiAxLjQzbDQ1Ljg5Mi00MC45ODRjNC43MjctMy43MjMgNy44MjktOS44NiA3LjgyOS0xNi43NjcgMC0xMS4yNzgtOC4yNzQtMjAuNTA3LTE4LjM4Ni0yMC41MDEiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNzY3IDMuNTg5YzAgMS4yMDktLjU0MyAyLjI4My0xLjM3IDIuOTM0bC04LjAzNCA3LjE3NGMtLjE0OS4xMjgtLjM0My0uMDc4LS4yMzUtLjI1bDIuOTQ2LTUuOWMuMDgzLS4xNjUtLjAyNC0uMzY4LS4xOTQtLjM2OEg0LjQ1MmMtMS43NyAwLTMuMjE5LTEuNjE1LTMuMjE5LTMuNTlDMS4yMzMgMS42MTYgMi42ODIgMCA0LjQ1MiAwaDE1LjA5NmMxLjc3LS4wMDEgMy4yMTkgMS42MTQgMy4yMTkgMy41ODlNNC40NTIgMjRoMTUuMDk2YzEuNzcgMCAzLjIxOS0xLjYxNiAzLjIxOS0zLjU5cy0xLjQ0OS0zLjU5LTMuMjE5LTMuNTlIOC4xMmMtLjE3IDAtLjI3Ny0uMjAyLS4xOTQtLjM2N2wyLjk0Ni01LjljLjEwOC0uMTcyLS4wODYtLjM3OC0uMjM1LS4yNWwtOC4wMzMgNy4xNzNjLS44MjguNjUtMS4zNyAxLjcyNS0xLjM3IDIuOTM0IDAgMS45NzQgMS40NDggMy41OSAzLjIxOCAzLjU5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
