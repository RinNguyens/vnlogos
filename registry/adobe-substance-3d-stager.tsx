// Adobe Substance 3D Stager logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHRpdGxlPkFkb2JlIFN1YnN0YW5jZSAzRCBTdGFnZXI8L3RpdGxlPjxwYXRoIGZpbGw9IiMxZTMxMDEiIGQ9Ik0zNC40NyAwSDcuNTNBNy41MyA3LjUzIDAgMCAwIDAgNy41M3YyNi45NEE3LjUzIDcuNTMgMCAwIDAgNy41MyA0MmgyNi45NEE3LjUzIDcuNTMgMCAwIDAgNDIgMzQuNDdWNy41M0E3LjUzIDcuNTMgMCAwIDAgMzQuNDcgMCIvPjxwYXRoIGZpbGw9IiM5OWU4M2YiIGQ9Im0xOS42NiAxMS45OS0uMDMgNS4wNWExMC40IDEwLjQgMCAwIDAtNS45OC0xLjc2Yy0xLjU5IDAtMi4yMi41Mi0yLjIyIDEuMjQgMCAuNzMuNDkgMS4wMSAyLjYgMS42MiA1LjU1IDEuNjIgNi45NiAzLjUzIDYuOTYgNi40NSAwIDMuODQtMy4xOCA2LjItOC4xNSA2LjJhMTMuNSAxMy41IDAgMCAxLTYuOTYtMS43M2wuMDMtNS4yNWExMiAxMiAwIDAgMCA2LjkgMi40YzEuNiAwIDIuMzItLjQ0IDIuMzItMS4yOHMtLjc1LTEuMjQtMi44LTEuNzljLTMuOTQtMS4xLTYuNzEtMi40Ni02LjcxLTYuMjQgMC0zLjY3IDIuOTgtNi4yMSA4LjAzLTYuMjEgMi4zNCAwIDQuNjYuNDMgNi4wMSAxLjNtMy44OSAyMi40NXYtNC4yNWMxLjIxLjU4IDIuNjkuODQgNC4xMy44NCAxLjggMCAyLjk1LS41IDMuNDEtMS43M3EtLjYuMS0xLjQ3LjExYy00LjAyIDAtNy42LTIuMDgtNy42LTYuOSAwLTUuMDYgNC4wNC03LjQzIDguMzItNy40MyAyLjQ2IDAgNC41LjQgNi4wNCAxLjA3djEwLjMxYzAgNi4yMi0zLjQ3IDguNy04LjM4IDguNy0xLjg4IDAtMy4yNC0uMjMtNC40NS0uNzJtNi40NC05LjAyYy40NCAwIC45My0uMDUgMS4zMy0uMTRWMTkuM2MtLjI5LS4wOS0uODYtLjItMS4zOC0uMi0xLjQyIDAtMi44Ni43Mi0yLjg2IDMuMTQgMCAyLjMyIDEuNDEgMy4xNSAyLjkxIDMuMTgiLz48L3N2Zz4K";

export type AdobeSubstance3dStagerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Substance 3D Stager, brand colour #99E83F. */
export function AdobeSubstance3dStagerLogo({ size = 48, alt = "Adobe Substance 3D Stager", style, ...props }: AdobeSubstance3dStagerLogoProps) {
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

export default AdobeSubstance3dStagerLogo;
