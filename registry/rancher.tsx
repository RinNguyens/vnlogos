// Rancher logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEyMSI+PHRpdGxlPlJhbmNoZXI8L3RpdGxlPjxwYXRoIGZpbGw9IiMyNDUzZmYiIGQ9Im0yNTUuODcgMjYuMzctMi44Mi0xNi42NGEzMSAzMSAwIDAgMC0xLjA0LTQuMzhsLS4yMi0uNjRDMjUwLjggMS45IDI0OS41NCAwIDI0OC40NCAwYy0xLjA0IDAtMS45OCAxLjc3LTIuNTQgNC40MWwtLjEyLjYtLjA1LjMxLS4xLjY1LS4wNC4zMy0uMDguNjctLjA2LjctLjA0LjcxcS0uMDQuNzItLjA0IDEuNDd2NC4zNmE5Ljk0IDkuOTQgMCAwIDEtOS44NSA5Ljg1aC01LjI1VjM2LjFoMTcuMjhjNS41IDAgOS4yMS00LjM1IDguMzItOS43Mm0tMzkuMy0xNC4wOGgtNTQuNTJjLS4zOCAwLS42NCAwLS45LjEzVjkuNDhsLS4wMi0uNzQtLjAxLS4zNi0uMDQtLjcxcS0uMDYtLjctLjE0LTEuMzhsLS4wOS0uNjUtLjEtLjYzLS4xMi0uNmMtLjU2LTIuNjQtMS41LTQuNDEtMi41NS00LjQxLTEuNDYgMC0zLjIxIDMuMzYtNC4yMyA3LjgxbC0uMTYuNzYtLjE1Ljc2LTIuODggMTcuMDRjLS45IDUuMzcgMi44MiA5LjcyIDguMiA5LjcyaDE2LjM3YzEuNjcgMCAzLjMzLS4yNSA0LjYxLS43NmE1LjkgNS45IDAgMCAxLTUuODkgNC44NmgtMjMuMDNhNS45OCA1Ljk4IDAgMCAxLTUuOS03LjA0bDIuMzEtMTMuOTVhNS45OCA1Ljk4IDAgMCAwLTUuODktNy4wNEgyNy4yOGE2IDYgMCAwIDAtNS41IDMuNThMLjI4IDQ4LjY0YTEuNCAxLjQgMCAwIDAgLjEyIDEuNzlsNC4yMyA0Ljk5Yy41LjY0IDEuNC43NyAyLjA0LjI1bDE0LjYtMTEuNTF2NzAuMTNhNiA2IDAgMCAwIDYgNi4wMkg1OS44YTYgNiAwIDAgMCA2LjAxLTYuMDJWODkuOThhNiA2IDAgMCAxIDYuMDItNi4wMmg4MS4wMmE2IDYgMCAwIDEgNi4wMSA2LjAydjI0LjMxYTYgNiAwIDAgMCA2LjAyIDYuMDJoMzIuNWE2IDYgMCAwIDAgNi4wMi02LjAyVjg3LjhoLTE3LjI4YTkuOTQgOS45NCAwIDAgMS05Ljg1LTkuODVWNjEuMThhOS42IDkuNiAwIDAgMSAzLjk2LTcuOHYyMC4wOGE5Ljk0IDkuOTQgMCAwIDAgOS44NiA5Ljg2aDI2LjVhOS45NCA5Ljk0IDAgMCAwIDkuODUtOS44NXYtNTEuMmMwLTUuNS00LjQ4LTkuOTgtOS44Ni05Ljk4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNzMgOWEuNy43IDAgMCAxLS43My44NmgtMS41NFY4LjhoLjQ3YS45LjkgMCAwIDAgLjg3LS44OHYtLjM4YzAtLjQ4LjEyLS44OC4yNy0uODguMTQgMCAuMzMuMzkuNC44N3ptLTMuNS0xLjI1YS45LjkgMCAwIDEgLjkuODl2NC41NWEuOS45IDAgMCAxLS44Ny44OEgxNi45YS45LjkgMCAwIDEtLjg4LS44OFYxMS40YTEgMSAwIDAgMC0uMzQuN3YxLjVjMCAuNDguNC44OC44Ny44OGgxLjUzdjIuMzJhLjU0LjU0IDAgMCAxLS41My41NGgtMi44OWEuNTQuNTQgMCAwIDEtLjU0LS41NHYtMi4xNmEuNTQuNTQgMCAwIDAtLjUzLS41NGgtNy4yYS41NC41NCAwIDAgMC0uNTQuNTR2Mi4xNmEuNTQuNTQgMCAwIDEtLjU0LjU0SDIuNDNhLjU0LjU0IDAgMCAxLS41NC0uNTR2LTYuMjJMLjYgMTEuNnEtLjEuMDYtLjItLjAybC0uMzYtLjQzYS4xNC4xNCAwIDAgMSAwLS4xNmwxLjktMi45MmEuNS41IDAgMCAxIC40OS0uMzJoMTAuMTZhLjU0LjU0IDAgMCAxIC41My42M2wtLjIxIDEuMjRhLjU0LjU0IDAgMCAwIC41My42M2gyLjA0YS41NC41NCAwIDAgMCAuNTItLjQ0cS0uMi4wNi0uNDEuMDZoLTEuNDZhLjcyLjcyIDAgMCAxLS43My0uODZsLjI1LTEuNDhjLjA4LS40OC4yNS0uODcuNC0uODdzLjI3LjQuMjcuODh2LjIyaDQuOTN6bTMuNjYtLjUzYzAtLjQuMjgtLjU2LjU1LS41NnMuNTYuMTcuNTYuNTZjMCAuMzctLjI5LjU0LS41Ni41NC0uMjYgMC0uNTUtLjE3LS41NS0uNTRtLjk4IDBjMC0uMzEtLjItLjQ0LS40Mi0uNDRzLS40Mi4xMy0uNDIuNDRjMCAuMy4yLjQzLjQyLjQzcy40Mi0uMTQuNDItLjQzbS0uNi0uMjhoLjJjLjEgMCAuMi4wMy4yLjE3cS0uMDIuMTItLjE0LjE1bC4xMy4yMmgtLjEybC0uMTItLjIxaC0uMDV2LjIxaC0uMXptLjIuMjVxLjA3IDAgLjA4LS4wOC0uMDItLjA4LS4wOS0uMDdoLS4xdi4xNXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type RancherLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Rancher, brand colour #0075A8. */
export function RancherLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Rancher", style, ...props }: RancherLogoProps) {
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

export default RancherLogo;
