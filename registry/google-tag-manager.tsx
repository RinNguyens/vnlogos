// Google Tag Manager logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzhhYjRmOCIgZD0ibTE1MC4yNjIgMjQ1LjUxNi00NC40MzctNDMuMzMgOTUuNDMzLTk3LjQ1NSA0Ni4wMDcgNDUuMDl6Ii8+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTE1MC40NSA1My45MzggMTA2LjE3NiA4LjczMSA5LjM2IDEwNC42MjljLTEyLjQ4IDEyLjQ4LTEyLjQ4IDMyLjcxMyAwIDQ1LjIwN2w5NS4zNiA5NS45ODYgNDUuMDktNDIuMTgyLTcyLjY1NC03Ni40MDd6Ii8+PHBhdGggZmlsbD0iIzhhYjRmOCIgZD0ibTI0Ni42MjUgMTA1LjM3LTk2LTk2Yy0xMi40OTQtMTIuNDk0LTMyLjc1Ni0xMi40OTQtNDUuMjUgMHMtMTIuNDk1IDMyLjc1NyAwIDQ1LjI1Mmw5NiA5NmMxMi40OTQgMTIuNDk0IDMyLjc1NiAxMi40OTQgNDUuMjUgMHMxMi40OTUtMzIuNzU3IDAtNDUuMjUxIi8+PGNpcmNsZSBjeD0iMTI3LjI2NSIgY3k9IjIyNC43MzEiIHI9IjMxLjI3MyIgZmlsbD0iIzI0NmZkYiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGEzIDMgMCAwIDAtMi4xMiA1LjEyTDE2Ljc1IDEybC00LjQ1IDQuNTQgMS43NSAxLjgzYTMgMyAwIDAgMSAuNy43NHYuMDFhMy40IDMuNCAwIDAgMSAuNjIgMS45NiAzIDMgMCAwIDEtLjEuNzhsNy43Ni03LjY1LjEtLjA4LjA1LS4wOGEzIDMgMCAwIDAtLjA2LTQuMTZsLTktOUEzIDMgMCAwIDAgMTIgME04LjYzIDIuMTMuODggOS44MWEzIDMgMCAwIDAgMCA0LjI0bDcuNyA3Ljc1YTMgMyAwIDAgMS0uMDgtLjczIDMuNDMgMy40MyAwIDAgMSAzLjQzLTMuNDMgMyAzIDAgMCAxIC44My4xbC01LjUyLTUuODEgNC4zNy00LjM3LTIuMDgtMi4wOGEzLjUgMy41IDAgMCAxLS45LTMuMzVtMy4zIDE2QTIuOTMgMi45MyAwIDAgMCA5IDIxLjA4IDIuOTMgMi45MyAwIDAgMCAxMS45MyAyNGEyLjkzIDIuOTMgMCAwIDAgMi45NC0yLjkzIDIuOTMgMi45MyAwIDAgMC0yLjk0LTIuOTMiLz48L3N2Zz4K\") center / contain no-repeat";

export type GoogleTagManagerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Tag Manager, brand colour #246FDB. */
export function GoogleTagManagerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Tag Manager", style, ...props }: GoogleTagManagerLogoProps) {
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

export default GoogleTagManagerLogo;
