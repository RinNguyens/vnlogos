// Cedar logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNTMgMjI3Ij48cGF0aCBmaWxsPSIjYTY1YzE5IiBkPSJNNTQuMzkgMTQ3LjQ1NWEzIDMgMCAwIDEgLjkxMi0yLjE1NGwxOC43MzItMTguMTY4YTMgMyAwIDAgMSA0LjE3NyAwbDE4LjczMiAxOC4xNjhhMyAzIDAgMCAxIC45MTEgMi4xNTR2NzYuMjYyYTMgMyAwIDAgMS0zIDNINTcuMzlhMyAzIDAgMCAxLTMtM3oiLz48cGF0aCBmaWxsPSIjNzFhNjIxIiBkPSJNNzMuMjE5LjkzMmEzIDMgMCAwIDEgNC4yNDIgMGwxOC4yMjEgMTguMjJhMyAzIDAgMCAxIDAgNC4yNDNMMjQuMTk3IDk0Ljg4YTMgMyAwIDAgMS00LjI0MiAwTDEuNzM0IDc2LjY2YTMgMyAwIDAgMSAwLTQuMjQzeiIvPjxwYXRoIGZpbGw9IiM1MTczMmYiIGQ9Ik03My4yMTkgNjIuNzFhMyAzIDAgMCAxIDQuMjQyIDBsMTguMjIxIDE4LjIyMWEzIDMgMCAwIDEgMCA0LjI0M2wtNzEuNDg1IDcxLjQ4NWEzIDMgMCAwIDEtNC4yNDIgMEwxLjczNCAxMzguNDM4YTMgMyAwIDAgMSAwLTQuMjQzeiIvPjxwYXRoIGZpbGw9IiM3MWE2MjEiIGQ9Ik0xMDkuOTAyIDMxLjI4NWEzIDMgMCAwIDAtNC4yNDIgMEw4Ny40MzkgNDkuNTA2YTMgMyAwIDAgMCAwIDQuMjQzTDEyOC43MiA5NS4wM2EzIDMgMCAwIDAgNC4yNDIgMGwxOC4yMjEtMTguMjIxYTMgMyAwIDAgMCAwLTQuMjQzeiIvPjxwYXRoIGZpbGw9IiM1MTczMmYiIGQ9Ik0xMDkuOTAyIDkyLjkxNGEzIDMgMCAwIDAtNC4yNDIgMGwtMTguMjIxIDE4LjIyMWEzIDMgMCAwIDAgMCA0LjI0Mmw0MS4yODIgNDEuMjgyYTMgMyAwIDAgMCA0LjI0MiAwbDE4LjIyMS0xOC4yMjFhMyAzIDAgMCAwIDAtNC4yNDJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNTMgMjI3Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik01NC4zOSAxNDcuNDU1YTMgMyAwIDAgMSAuOTEyLTIuMTU0bDE4LjczMi0xOC4xNjhhMyAzIDAgMCAxIDQuMTc3IDBsMTguNzMyIDE4LjE2OGEzIDMgMCAwIDEgLjkxMSAyLjE1NHY3Ni4yNjJhMyAzIDAgMCAxLTMgM0g1Ny4zOWEzIDMgMCAwIDEtMy0zek03My4yMTkuOTMyYTMgMyAwIDAgMSA0LjI0MiAwbDE4LjIyMSAxOC4yMmEzIDMgMCAwIDEgMCA0LjI0M0wyNC4xOTcgOTQuODhhMyAzIDAgMCAxLTQuMjQyIDBMMS43MzQgNzYuNjZhMyAzIDAgMCAxIDAtNC4yNDN6bTAgNjEuNzc4YTMgMyAwIDAgMSA0LjI0MiAwbDE4LjIyMSAxOC4yMjFhMyAzIDAgMCAxIDAgNC4yNDNsLTcxLjQ4NSA3MS40ODVhMyAzIDAgMCAxLTQuMjQyIDBMMS43MzQgMTM4LjQzOGEzIDMgMCAwIDEgMC00LjI0M3ptMzYuNjgzLTMxLjQyNWEzIDMgMCAwIDAtNC4yNDIgMEw4Ny40MzkgNDkuNTA2YTMgMyAwIDAgMCAwIDQuMjQzTDEyOC43MiA5NS4wM2EzIDMgMCAwIDAgNC4yNDIgMGwxOC4yMjEtMTguMjIxYTMgMyAwIDAgMCAwLTQuMjQzem0wIDYxLjYyOWEzIDMgMCAwIDAtNC4yNDIgMGwtMTguMjIxIDE4LjIyMWEzIDMgMCAwIDAgMCA0LjI0Mmw0MS4yODIgNDEuMjgyYTMgMyAwIDAgMCA0LjI0MiAwbDE4LjIyMS0xOC4yMjFhMyAzIDAgMCAwIDAtNC4yNDJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CedarLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cedar, brand colour #71A621. */
export function CedarLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cedar", style, ...props }: CedarLogoProps) {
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

export default CedarLogo;
