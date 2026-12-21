// Ktor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHRpdGxlPkt0b3I8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ia3Rvci1hIiB4MT0iMSIgeDI9IjMxIiB5MT0iMTciIHkyPSI0NyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2YjU3ZmYiLz48c3RvcCBvZmZzZXQ9Ii41IiBzdG9wLWNvbG9yPSIjZmY0NWVkIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZGQxMjY1Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNrdG9yLWEpIiBkPSJNNDggMzIgMzIgNDggMCAxNiAxNiAweiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0zMiAxNkgxNnYxNmgxNnoiLz48L3N2Zz4K";

export type KtorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ktor. */
export function KtorLogo({ size = 48, alt = "Ktor", style, ...props }: KtorLogoProps) {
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

export default KtorLogo;
