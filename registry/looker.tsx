// Looker logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxMyI+PHBhdGggZmlsbD0iIzM0YTg1MyIgZD0iTTEyNy4xMyAwYTM2LjA5IDM2LjA5IDAgMCAwLTI5Ljk0IDU2LjIybDE1LjQyLTE1LjRhMTUgMTUgMCAwIDEtLjc2LTQuNzUgMTUuMjIgMTUuMjIgMCAxIDEgMTAuNDcgMTQuNDVsLTE1LjM5IDE1LjRBMzYuMDcgMzYuMDcgMCAxIDAgMTI3LjEzIDAiLz48cGF0aCBmaWxsPSIjZmJiYzA0IiBkPSJNMTEyLjc4IDEwNS4xMWE1NiA1NiAwIDAgMC0xMS4yNC0zMy43OGwtMjAgMTkuOThhMjguNyAyOC43IDAgMCAxLTUuNDggMzQuNmwxMC44NyAyNi41N2E1Ni40IDU2LjQgMCAwIDAgMjUuODUtNDcuMzciLz48cGF0aCBmaWxsPSIjZWE0MzM1IiBkPSJNNTYuODkgMTMzLjc5aC0uNTNBMjguNyAyOC43IDAgMSAxIDcyLjE0IDgxLjFsMTkuOC0xOS44YTU2LjQgNTYuNCAwIDEgMC0zNS41NyAxMDAuMiA1OCA1OCAwIDAgMCAxMS40LTEuMTN6Ii8+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTEyNy44OSAxNTYuNzdhMTI4IDEyOCAwIDAgMC0zNi45NiA1LjRsMTUuODUgMzguNzNhODcgODcgMCAwIDEgMjEuMDktMi41NyA4Ni4zMyA4Ni4zMyAwIDEgMS02MS4wNyAyNS4yOSA4NyA4NyAwIDAgMSAyMC41OS0xNS4yMkw3MS43IDE2OS43OWExMjcuOTggMTI3Ljk4IDAgMSAwIDU2LjMtMTMuMDV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTQ4IDBBMi4xIDIuMSAwIDAgMCA5Ljg1IDIuMTA0YTIuMSAyLjEgMCAwIDAgLjM1NiAxLjE2NmwuODk1LS44OTZhLjg4NC44ODQgMCAxIDEgLjU2NS41NjRsLS44OTUuODk1QTIuMDk2IDIuMDk2IDAgMCAwIDEzLjExOS4zNTkgMi4xIDIuMSAwIDAgMCAxMS45NDkgMG0tLjgzNiA2LjExM2EzLjI2IDMuMjYgMCAwIDAtLjY1Mi0xLjk2NUw5LjI5NSA1LjMxYTEuNjcgMS42NyAwIDAgMS0uMzE3IDIuMDEybC42MzIgMS41NDVhMy4yOCAzLjI4IDAgMCAwIDEuNTAzLTIuNzU0bS0zLjI1IDEuNjY2aC0uMDNBMS42NyAxLjY3IDAgMCAxIDcuODMgNC40NGExLjY3IDEuNjcgMCAwIDEgLjkyLjI3NUw5LjkgMy41NjRhMy4yOCAzLjI4IDAgMCAwLTQuMTMzIDUuMDk0IDMuMjggMy4yOCAwIDAgMCAyLjcyOC42NjZ6bTQuMTI5IDEuMzM2Yy0uNzI4IDAtMS40NTIuMTA2LTIuMTUuMzE1bC45MjIgMi4yNTJhNS4wMiA1LjAyIDAgMSAxLTEuMTI3LjQzNWwtLjkxLTIuMjQ0YTcuNDQgNy40NCAwIDAgMC0zLjQxIDkuOTU2di4wMDFhNy40NCA3LjQ0IDAgMCAwIDkuOTU3IDMuNDFoLjAwMWE3LjQ0IDcuNDQgMCAwIDAgMy40MTItOS45NTdBNy40NCA3LjQ0IDAgMCAwIDEyIDkuMTEzaC0uMDA4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LookerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Looker, brand colour #4285F4. */
export function LookerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Looker", style, ...props }: LookerLogoProps) {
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

export default LookerLogo;
