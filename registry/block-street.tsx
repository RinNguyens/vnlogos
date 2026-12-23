// Block Street logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZjRmMGVmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmU2YzQ1IiBkPSJNOTMgNTIuOWMtMy42LjgtNi41IDIuNy0xMy44IDkuM2E5MiA5MiAwIDAgMC0xNS43IDE4LjIgMjc1IDI3NSAwIDAgMC0xMiAxOC4zYy0yLjUgNC03LjYgMTUtOC41IDE4LjJhMTM2IDEzNiAwIDAgMC0uNSA0Mi43Yy44IDkuNyAxLjcgMTYuMyAzIDIwLjggMS4yIDMuOSAzLjcgNy43IDYgOS4yIDIuNCAxLjQgMi42IDEuNCAyMSAxLjNIODlsMS42LS44YzMtMS42IDMuOS0zIDUuNi04LjIgMy05IDYuMi0yMS4yIDkuMy0zNC4zbDEuMi00LjcgMS00LjMuNy0zLjJhNjA0IDYwNCAwIDAgMCA2LTMwIDYxIDYxIDAgMCAwLS40LTE5LjUgMTEzIDExMyAwIDAgMC04LjItMjcuMWMtMi45LTQuOC03LjctNy0xMi45LTUuOSIvPjxwYXRoIGZpbGw9IiNjMzk1ZGQiIGQ9Ik0xODQuMyA5Ni44Yy0xNS4yIDMuMS0zNiAxMS41LTQ2LjggMTguOS0xMi41IDguNS0xOC43IDIzLjEtMjIuNyA1My0uOSA3LS45IDExLjQgMCAxNC4yYTEzIDEzIDAgMCAwIDYuNCA3LjVjMy4yIDEuNCAxLjMgMS4zIDM4LjcgMS4zaDM0LjZsMi43LS44YzYuMy0yLjEgMTAuOC02LjcgMTEuNi0xMS45LjgtNS43IDEuNy0yMS44IDEuNy0zMSAwLTMwLjctNi4xLTQ4LTE4LjItNTEtMi0uNS02LS43LTgtLjIiLz48cGF0aCBkPSJNMTI4LjcgNDZjLTYuMyAyLjMtOC44IDguNC02LjggMTYuNkMxMjUuNSA3OCAxMzMgOTEuOCAxMzkuNyA5NWMzLjYgMS43IDEwLjEuOCAyMS4yLTIuOSA4LjgtMyAxMi4zLTQuNyAxNS4yLTcuOCA0LjctNC45IDQuNy0xMS4xLjItMTYuNGE4NiA4NiAwIDAgMC0yOC42LTE5LjJjLTcuNi0yLjctMTUuNS0zLjgtMTktMi42Ii8+PC9zdmc+Cg==";

export type BlockStreetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Block Street, brand colour #FE6C45. */
export function BlockStreetLogo({ size = 48, alt = "Block Street", style, ...props }: BlockStreetLogoProps) {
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

export default BlockStreetLogo;
