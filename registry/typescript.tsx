// TypeScript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlR5cGVTY3JpcHQ8L3RpdGxlPjxwYXRoIGZpbGw9IiMzMTc4YzYiIGQ9Ik0yMCAwaDIxNmMxMSAwIDIwIDkgMjAgMjB2MjE2YzAgMTEtOSAyMC0yMCAyMEgyMGMtMTEgMC0yMC05LTIwLTIwVjIwQzAgOSA5IDAgMjAgMCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNTAuNSAyMDAuNVYyMjhxNi44IDMuNCAxNiA1LjJ0MTkuMyAxLjdxMTAgMCAxOS0xLjl0MTUuNi02LjMgMTAuNy0xMS40cTMuOS03IDMuOS0xNy4zIDAtNy42LTIuMi0xMy4yYTMxIDMxIDAgMCAwLTYuNS0xMHEtNC4zLTQuNS0xMC4yLTh0LTEzLjMtNi42cS01LjUtMi4yLTkuOC00LjN0LTcuMy00LjMtNC43LTQuNy0xLjYtNS42cTAtMi44IDEuNC01LjEgMS41LTIuMyA0LjItNHQ2LjUtMi41IDguNy0uOXEzLjQgMCA3LjMuNSAzLjguNiA3LjcgMS42YTU0IDU0IDAgMCAxIDcuNiAyLjggNDIgNDIgMCAwIDEgNi44IDMuOHYtMjUuOXEtNi4zLTIuNC0xMy44LTMuNXQtMTcuMi0xLjJxLTkuOCAwLTE4LjYgMi4xdC0xNS41IDYuNi0xMC42IDExLjUtMy45IDE2LjZxMCAxMi4zIDcuMSAyMXQyMS43IDE0LjhsMTAuNiA0LjZxNSAyLjIgOC41IDQuNnQ1LjcgNS4zIDIgNi41YTEwIDEwIDAgMCAxLTEuMyA1cS0xLjMgMi4yLTMuOSAzLjl0LTYuNiAyLjYtOS4yIDFxLTkgMC0xNy44LTMuMnQtMTYuMy05LjRtLTQ2LTY4LjhIMTQwVjEwOUg0MXYyMi43aDM1LjNWMjMzaDI4LjJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS4xMyAwQy41IDAgMCAuNSAwIDEuMTN2MjEuNzVDMCAyMy41LjUgMjQgMS4xMyAyNGgyMS43NWMuNjIgMCAxLjEyLS41IDEuMTItMS4xMlYxLjEzQzI0IC41IDIzLjUgMCAyMi44OCAwem0xNy4zNiA5Ljc1cS45MiAwIDEuNjMuMTFhNiA2IDAgMCAxIDEuMy4zNHYyLjQ2YTQgNCAwIDAgMC0uNjQtLjM2IDUgNSAwIDAgMC0uNzItLjI2IDYgNiAwIDAgMC0xLjQyLS4ycS0uNDUgMC0uODIuMDhhMiAyIDAgMCAwLS42My4yNXEtLjI1LjE1LS4zOS4zN2ExIDEgMCAwIDAtLjE0LjQ5cTAgLjMuMTYuNTMuMTUuMjMuNDQuNDRjLjI5LjIxLjQyLjI4LjcuNDFxLjQuMi45Mi40Mi43LjMgMS4yNy42My41Ni4zMy45Ni43NXQuNjEuOTYuMjIgMS4yNXEwIC45OS0uMzggMS42NmEzIDMgMCAwIDEtMSAxLjA4IDQgNCAwIDAgMS0xLjUuNnEtLjg0LjE4LTEuNzguMThhMTAgMTAgMCAwIDEtMS44NC0uMTcgNiA2IDAgMCAxLTEuNTItLjQ5di0yLjYzYTUgNSAwIDAgMCAzLjI0IDEuMnEuNSAwIC44Ny0uMDkuMzgtLjA5LjYzLS4yNS4yNC0uMTYuMzctLjM4YTEgMSAwIDAgMC0uMDgtMS4wOSAyIDIgMCAwIDAtLjUzLS41IDYgNiAwIDAgMC0uOC0uNDRsLTEuMDItLjQ0cS0xLjM3LS41Ny0yLjA1LTEuNHQtLjY4LTJxMC0uOTMuMzctMS42LjM3LS42NSAxLTEuMDhhNSA1IDAgMCAxIDEuNDgtLjYzIDggOCAwIDAgMSAxLjc3LS4ybS0xNS4xMi4xOWg5LjU3djIuMTZIOS41djkuNjVINi43OVYxMi4xSDMuMzh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TypescriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TypeScript, brand colour #3178C6. */
export function TypescriptLogo({ size = 48, variant = "icon", color = "currentColor", alt = "TypeScript", style, ...props }: TypescriptLogoProps) {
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

export default TypescriptLogo;
