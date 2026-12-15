// WebSocket logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHBhdGggZmlsbD0iIzIzMWYyMCIgZD0iTTE5Mi40NCAxNDQuNjVoMzEuNzhWNjguMzRsLTM1LjgtMzUuOEwxNjUuOTQgNTVsMjYuNSAyNi41em0zMS44NiAxNS45M0gxMTMuNDVsLTI2LjUtMjYuNSAxMS4yNC0xMS4yNCAyMS44OSAyMS44OWg0NS4wMmwtNDQuMzUtNDQuNDQgMTEuMzItMTEuMzIgNDQuMzUgNDQuMzZWODguM2wtMjEuOC0yMS44IDExLjE1LTExLjE2TDExMC42OCAwSDBsMzEuNyAzMS43di4wOGg2NS43NGwyMy4yMiAyMy4yM0w4Ni43IDg4Ljk3IDYzLjQ4IDY1Ljc0VjQ3LjcxSDMxLjd2MzEuMmw1NSA1NS0yMi4zOSAyMi4zOSAzNS44IDM1LjhIMjU2eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE5Mi40NCAxNDQuNjVoMzEuNzhWNjguMzRsLTM1LjgtMzUuOEwxNjUuOTQgNTVsMjYuNSAyNi41em0zMS44NiAxNS45M0gxMTMuNDVsLTI2LjUtMjYuNSAxMS4yNC0xMS4yNCAyMS44OSAyMS44OWg0NS4wMmwtNDQuMzUtNDQuNDQgMTEuMzItMTEuMzIgNDQuMzUgNDQuMzZWODguM2wtMjEuOC0yMS44IDExLjE1LTExLjE2TDExMC42OCAwSDBsMzEuNyAzMS43di4wOGg2NS43NGwyMy4yMiAyMy4yM0w4Ni43IDg4Ljk3IDYzLjQ4IDY1Ljc0VjQ3LjcxSDMxLjd2MzEuMmw1NSA1NS0yMi4zOSAyMi4zOSAzNS44IDM1LjhIMjU2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTkyLjQ0IDE0NC42NWgzMS43OFY2OC4zNGwtMzUuOC0zNS44TDE2NS45NCA1NWwyNi41IDI2LjV6bTMxLjg2IDE1LjkzSDExMy40NWwtMjYuNS0yNi41IDExLjI0LTExLjI0IDIxLjg5IDIxLjg5aDQ1LjAybC00NC4zNS00NC40NCAxMS4zMi0xMS4zMiA0NC4zNSA0NC4zNlY4OC4zbC0yMS44LTIxLjggMTEuMTUtMTEuMTZMMTEwLjY4IDBIMGwzMS43IDMxLjd2LjA4aDY1Ljc0bDIzLjIyIDIzLjIzTDg2LjcgODguOTcgNjMuNDggNjUuNzRWNDcuNzFIMzEuN3YzMS4ybDU1IDU1LTIyLjM5IDIyLjM5IDM1LjggMzUuOEgyNTZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WebsocketLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WebSocket. */
export function WebsocketLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WebSocket", style, ...props }: WebsocketLogoProps) {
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

export default WebsocketLogo;
