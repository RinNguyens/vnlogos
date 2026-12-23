// EVAA Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMzQwMGVjIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTYxLjkgODIuMyAxNDcgODZsLTE2LjcgNC4zLTguOSAyLjItNS40IDEuMy04IDEuOGMtNC4zIDEtMyAxLjEtMTAtLjctMTEuNi0zLTExLjEtMy0xMS41LTIuNi0uNi41LS41IDE5LjUuMSAyMCAuMi4yIDMuOCAxLjMgOCAyLjVsOC42IDIuM2MxLjIuNCAxLjQuMyAyMy41LTUuMmwzNS04LjdjMi0uNCAyIC40IDItMTAuNyAwLTkuNi0uMS0xMC42LS44LTEwLjV6TTE1MSAxMDkuOGwtNy41IDItMTQuNSAzLjctNy4yIDEuOS0xNC42IDMuOGMtMyAuOC0zIC44LTguNy0uOS0xMS0zLTExLjUtMy4xLTEyLTMtLjYuMy0uNSAxOS41LjEgMjAuMXMxNi41IDUuOCAxNy43IDUuOHEuNiAwIDEzLjctMy4zbDI3LTYuOSA2LjMtMS43cTIuNi0uNSAyLjktMS4yYy4zLS40LjItMjAuMi0uMi0yMC41LS4zLS40LS43LS40LTIuOC4ybTExLjIgMjMuNy02LjYgMS42LTI1IDYuMkwxMTkgMTQ0bC0xMC4zIDIuNWMtNC40IDEuMS0zLjggMS4xLTguNiAwbC02LjgtMS43LTQuNy0xLjJxLTEuNy0uNC0yLS4xYy0uNi40LS41IDE5LjcuMSAyMC4ybDE1LjQgNC4zIDIuMi43IDcuNS0xLjkgMTcuNy00LjQgMzQtOC42Yy40LS4zLjQtMTkuOSAwLTIwLjNzLS40LS40LTEuMi0uMSIvPjwvc3ZnPgo=";

export type EvaaProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** EVAA Protocol, brand colour #3400EC. */
export function EvaaProtocolLogo({ size = 48, alt = "EVAA Protocol", style, ...props }: EvaaProtocolLogoProps) {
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

export default EvaaProtocolLogo;
