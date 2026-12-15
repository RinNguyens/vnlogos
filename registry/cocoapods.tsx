// CocoaPods logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZhMmEwMCIgZD0iTTI1NS4zNSAyNTUuMzVIMFYwaDI1NS4zNXoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTYxIDEzNS45OGMtMy44NCAyMS4wNi0yMS45MiAzOC4yOC00OS44MSAzOC4yOC0zMy4zMiAwLTUzLjM4LTI0LjQ3LTUzLjM4LTUyLjM2IDAtMjcuMzMgMTkuMDctNTIuNCA1My4wOC01Mi40IDI5LjE4IDAgNDcuMjcgMTguMzcgNDkuOTYgNDEuMjhIMTM2LjhjLTIuMTMtMTEuNjctMTAuOTYtMjAuNDktMjUuNjEtMjAuNDktMTkuMDggMC0yOS45IDE1LjA5LTI5LjkgMzEuNiAwIDE3LjUgMTIuMSAzMS42IDMwLjE4IDMxLjYgMTMuMzggMCAyMi4yLTcuNjkgMjUuMDUtMTcuNXptMjcuOTMtNjQuMTQtMTQuNyA2LjMgMTguNDIgNDMuMDctMTguNDMgNDMuMDkgMTQuNyA2LjI4IDEyLjM3LTI5LjExLjA3LjEzIDguNTUtMjAuNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iY29jb2Fwb2RzLW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI1NS4zNSAyNTUuMzVIMFYwaDI1NS4zNXoiLz48cGF0aCBkPSJNMTYxIDEzNS45OGMtMy44NCAyMS4wNi0yMS45MiAzOC4yOC00OS44MSAzOC4yOC0zMy4zMiAwLTUzLjM4LTI0LjQ3LTUzLjM4LTUyLjM2IDAtMjcuMzMgMTkuMDctNTIuNCA1My4wOC01Mi40IDI5LjE4IDAgNDcuMjcgMTguMzcgNDkuOTYgNDEuMjhIMTM2LjhjLTIuMTMtMTEuNjctMTAuOTYtMjAuNDktMjUuNjEtMjAuNDktMTkuMDggMC0yOS45IDE1LjA5LTI5LjkgMzEuNiAwIDE3LjUgMTIuMSAzMS42IDMwLjE4IDMxLjYgMTMuMzggMCAyMi4yLTcuNjkgMjUuMDUtMTcuNXptMjcuOTMtNjQuMTQtMTQuNyA2LjMgMTguNDIgNDMuMDctMTguNDMgNDMuMDkgMTQuNyA2LjI4IDEyLjM3LTI5LjExLjA3LjEzIDguNTUtMjAuNHoiLz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2NvY29hcG9kcy1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type CocoapodsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CocoaPods, brand colour #FA2A00. */
export function CocoapodsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CocoaPods", style, ...props }: CocoapodsLogoProps) {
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

export default CocoapodsLogo;
