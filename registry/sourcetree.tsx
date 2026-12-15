// Sourcetree logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzb3VyY2V0cmVlLWEiIHgxPSI0OS45MyUiIHgyPSI0OS45MyUiIHkxPSI5MC43MiUiIHkyPSIzNi4yOSUiPjxzdG9wIG9mZnNldD0iMTglIiBzdG9wLWNvbG9yPSIjMDA1MmNjIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0iTTI1NS40NiAxMjcuNTJDMjU1LjQ2IDU3LjA5IDE5OC4zNiAwIDEyNy45NCAwYTEyNy40OCAxMjcuNDggMCAwIDAtMzkuNDEgMjQ4Ljc2djYzLjlhOC45NyA4Ljk3IDAgMCAwIDguOTcgOC45N2g2MC41M2E4Ljk3IDguOTcgMCAwIDAgOC45Ni04Ljk3VjI0OC44YTEyNy42IDEyNy42IDAgMCAwIDg4LjQ3LTEyMS4yOW0tMTI3LjUyIDQzLjFhNDMuMTEgNDMuMTEgMCAxIDEgMC04Ni4yMyA0My4xMSA0My4xMSAwIDAgMSAwIDg2LjIyIi8+PHBhdGggZmlsbD0idXJsKCNzb3VyY2V0cmVlLWEpIiBkPSJNMTI3Ljk0IDB2ODQuNDNhNDMuMTEgNDMuMTEgMCAwIDEgMCA4Ni4yMiAzOS40IDM5LjQgMCAwIDEgMzkuNDEgMzkuNDJ2MzguNzhBMTI3LjUyIDEyNy41MiAwIDAgMCAxMjcuOTUgMCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzb3VyY2V0cmVlLWEiIHgxPSI0OS45MyUiIHgyPSI0OS45MyUiIHkxPSI5MC43MiUiIHkyPSIzNi4yOSUiPjxzdG9wIG9mZnNldD0iMTglIiBzdG9wLWNvbG9yPSIjMDA1OGRiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0iTTI1NS40NiAxMjcuNTJDMjU1LjQ2IDU3LjA5IDE5OC4zNiAwIDEyNy45NCAwYTEyNy40OCAxMjcuNDggMCAwIDAtMzkuNDEgMjQ4Ljc2djYzLjlhOC45NyA4Ljk3IDAgMCAwIDguOTcgOC45N2g2MC41M2E4Ljk3IDguOTcgMCAwIDAgOC45Ni04Ljk3VjI0OC44YTEyNy42IDEyNy42IDAgMCAwIDg4LjQ3LTEyMS4yOW0tMTI3LjUyIDQzLjFhNDMuMTEgNDMuMTEgMCAxIDEgMC04Ni4yMyA0My4xMSA0My4xMSAwIDAgMSAwIDg2LjIyIi8+PHBhdGggZmlsbD0idXJsKCNzb3VyY2V0cmVlLWEpIiBkPSJNMTI3Ljk0IDB2ODQuNDNhNDMuMTEgNDMuMTEgMCAwIDEgMCA4Ni4yMiAzOS40IDM5LjQgMCAwIDEgMzkuNDEgMzkuNDJ2MzguNzhBMTI3LjUyIDEyNy41MiAwIDAgMCAxMjcuOTUgMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGE5LjUyIDkuNTIgMCAwIDAtMi45NSAxOC41N3Y0Ljc3YzAgLjM3LjMuNjYuNjYuNjZoNC41YS42Ni42NiAwIDAgMCAuNjctLjY2di00Ljc3bC4wNy0uMDJ2LjA2YTkuNiA5LjYgMCAwIDAgNi41Ny04LjY5di0uODVBOS41IDkuNSAwIDAgMCAxMiAwbTAgNi4zNWEzLjIxIDMuMjEgMCAwIDEgMi42NiA1QTMuMiAzLjIgMCAwIDEgMTIgMTIuNzlhMy4yMSAzLjIxIDAgMCAxIDAtNi40M3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type SourcetreeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sourcetree, brand colour #0052CC. */
export function SourcetreeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sourcetree", style, ...props }: SourcetreeLogoProps) {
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

export default SourcetreeLogo;
