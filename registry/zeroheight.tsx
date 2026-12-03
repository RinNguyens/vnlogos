// zeroheight logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MyI+PHRpdGxlPnplcm9oZWlnaHQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZjQ4NTIiIGQ9Ik0xNzQuMTg4IDE0OC44NmMzMS42OTkgMCA1Ny4zOTYgMjUuNTI1IDU3LjM5NiA1Ny4wMTMgMCAzMS40ODctMjUuNjk3IDU3LjAxMi01Ny4zOTYgNTcuMDEyLTMxLjY5NyAwLTU3LjM5NS0yNS41MjUtNTcuMzk1LTU3LjAxMnMyNS42OTgtNTcuMDEzIDU3LjM5NS01Ny4wMTNNMTUuODM4IDAgMTMwLjM5IDcuNTE4bC03LjU3IDExMy43MjctOC4zMjcgMTEzLjc0TDAgMjI2LjY5NWM0LjUwOS02MS40MzYgNTcuMjM0LTEwNy45NDkgMTE4LjcxMS0xMDUuNjY0TDguMjcgMTEzLjc4OHptMTI3Ljg1MyA0OS45MUwyNTYgNzMuNTQ2IDExOS44OTUgMTYxLjQ3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MyI+PHRpdGxlPnplcm9oZWlnaHQ8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE3NC4xODggMTQ4Ljg2YzMxLjY5OSAwIDU3LjM5NiAyNS41MjUgNTcuMzk2IDU3LjAxMyAwIDMxLjQ4Ny0yNS42OTcgNTcuMDEyLTU3LjM5NiA1Ny4wMTItMzEuNjk3IDAtNTcuMzk1LTI1LjUyNS01Ny4zOTUtNTcuMDEyczI1LjY5OC01Ny4wMTMgNTcuMzk1LTU3LjAxM00xNS44MzggMCAxMzAuMzkgNy41MThsLTcuNTcgMTEzLjcyNy04LjMyNyAxMTMuNzRMMCAyMjYuNjk1YzQuNTA5LTYxLjQzNiA1Ny4yMzQtMTA3Ljk0OSAxMTguNzExLTEwNS42NjRMOC4yNyAxMTMuNzg4em0xMjcuODUzIDQ5LjkxTDI1NiA3My41NDYgMTE5Ljg5NSAxNjEuNDd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ZeroheightLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** zeroheight, brand colour #FF4852. */
export function ZeroheightLogo({ size = 48, variant = "icon", color = "currentColor", alt = "zeroheight", style, ...props }: ZeroheightLogoProps) {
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

export default ZeroheightLogo;
